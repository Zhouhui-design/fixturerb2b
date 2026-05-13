-- Create comments table for the public interaction system
CREATE TABLE IF NOT EXISTS comments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  media_urls JSONB DEFAULT '[]'::jsonb, -- Stores array of {type: 'image'|'video'|'audio'|'file', url: string}
  parent_id UUID REFERENCES comments(id) ON DELETE CASCADE, -- For nested replies
  is_pinned BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_comments_user_id ON comments(user_id);
CREATE INDEX IF NOT EXISTS idx_comments_parent_id ON comments(parent_id);
CREATE INDEX IF NOT EXISTS idx_comments_created_at ON comments(created_at DESC);

-- Enable Row Level Security
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can view comments
CREATE POLICY "Anyone can view comments"
  ON comments
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Policy: Authenticated users can insert their own comments
CREATE POLICY "Authenticated users can insert comments"
  ON comments
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own comments
CREATE POLICY "Users can update their own comments"
  ON comments
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- Policy: Users can delete their own comments
CREATE POLICY "Users can delete their own comments"
  ON comments
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Policy: Admins can manage all comments (assuming admin role or specific email)
-- Note: You might need to adjust this based on your actual admin identification logic
CREATE POLICY "Admins can manage all comments"
  ON comments
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE auth.users.id = auth.uid() 
      AND auth.users.email = 'aardenx@outlook.com' -- Replace with your admin email
    )
  );

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_comments_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to call the function before updates
CREATE TRIGGER update_comments_updated_at_trigger
  BEFORE UPDATE ON comments
  FOR EACH ROW
  EXECUTE FUNCTION update_comments_updated_at();

-- Function to clean up old comments (older than 1 year)
CREATE OR REPLACE FUNCTION cleanup_old_comments()
RETURNS void AS $$
BEGIN
  DELETE FROM comments 
  WHERE created_at < NOW() - INTERVAL '1 year';
  
  RAISE NOTICE 'Old comments cleaned up successfully';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Schedule the cleanup job (requires pg_cron extension in Supabase)
-- SELECT cron.schedule('cleanup-comments-daily', '0 2 * * *', 'SELECT cleanup_old_comments()');

COMMENT ON TABLE comments IS 'Public comments and interactions for the business community';
COMMENT ON COLUMN comments.media_urls IS 'JSON array containing multimedia attachments';
