import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { Send, Paperclip, Mic, Image as ImageIcon, FileText, Trash2, Reply } from 'lucide-react'

interface Comment {
  id: string
  user_id: string
  content: string
  media_urls: Array<{ type: string; url: string }>
  parent_id: string | null
  is_pinned: boolean
  created_at: string
  profiles?: { username: string; avatar_url: string }
}

export default function CommentSection() {
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [uploading, setUploading] = useState(false)
  const [replyTo, setReplyTo] = useState<string | null>(null)

  useEffect(() => {
    loadComments()
    checkUser()
    
    // Subscribe to real-time changes
    const subscription = supabase
      .channel('public_comments')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'comments' },
        () => {
          loadComments()
        }
      )
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    setUser(user)
  }

  const loadComments = async () => {
    try {
      const { data, error } = await supabase
        .from('comments')
        .select(`
          *,
          profiles (username, avatar_url)
        `)
        .order('created_at', { ascending: false })
        .limit(50)

      if (error) throw error
      setComments(data || [])
    } catch (error) {
      console.error('Error loading comments:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: string) => {
    const file = e.target.files?.[0]
    if (!file || !user) return

    setUploading(true)
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random()}.${fileExt}`
    const filePath = `${user.id}/${fileName}`

    try {
      const { error: uploadError } = await supabase.storage
        .from('comments-media')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('comments-media')
        .getPublicUrl(filePath)

      setNewComment(prev => prev + ` [${type}:${publicUrl}]`)
    } catch (error) {
      console.error('Error uploading file:', error)
      alert('上传失败，请重试')
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim() || !user) return

    try {
      const { error } = await supabase.from('comments').insert([
        {
          user_id: user.id,
          content: newComment,
          parent_id: replyTo,
          media_urls: [] // In a real app, parse the [type:url] syntax here
        }
      ])

      if (error) throw error
      setNewComment('')
      setReplyTo(null)
      loadComments()
    } catch (error) {
      console.error('Error posting comment:', error)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-slate-900">商业圈讨论区</h2>
      
      {/* Comment List */}
      <div className="space-y-6 mb-8 max-h-[600px] overflow-y-auto">
        {loading ? (
          <p className="text-center text-gray-500">加载中...</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className={`p-4 border rounded-lg ${comment.parent_id ? 'ml-8 border-l-4 border-primary' : ''}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-sm">
                  {comment.profiles?.username || '匿名用户'}
                </span>
                <span className="text-xs text-gray-400">
                  {new Date(comment.created_at).toLocaleDateString()}
                </span>
              </div>
              <p className="text-gray-700 whitespace-pre-wrap">{comment.content}</p>
              {comment.media_urls && comment.media_urls.length > 0 && (
                <div className="mt-2 flex gap-2">
                  {comment.media_urls.map((media, idx) => (
                    <a key={idx} href={media.url} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline text-sm">
                      查看附件 {idx + 1}
                    </a>
                  ))}
                </div>
              )}
              {user && (
                <button 
                  onClick={() => setReplyTo(comment.id)}
                  className="mt-2 text-xs text-primary hover:underline flex items-center gap-1"
                >
                  <Reply size={12} /> 回复
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {/* Input Area */}
      {user ? (
        <form onSubmit={handleSubmit} className="border-t pt-4">
          {replyTo && (
            <div className="mb-2 text-sm text-primary flex items-center justify-between">
              <span>正在回复评论...</span>
              <button type="button" onClick={() => setReplyTo(null)} className="hover:text-red-500">取消</button>
            </div>
          )}
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="分享您的想法..."
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            rows={3}
          />
          <div className="flex items-center justify-between mt-2">
            <div className="flex gap-2">
              <label className="cursor-pointer p-2 hover:bg-gray-100 rounded-full transition-colors">
                <ImageIcon size={20} className="text-gray-500" />
                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, 'image')} disabled={uploading} />
              </label>
              <label className="cursor-pointer p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Paperclip size={20} className="text-gray-500" />
                <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, 'file')} disabled={uploading} />
              </label>
              <button type="button" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Mic size={20} className="text-gray-500" />
              </button>
            </div>
            <button 
              type="submit" 
              disabled={!newComment.trim() || uploading}
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-all disabled:opacity-50 flex items-center gap-2"
            >
              <Send size={18} /> 发布
            </button>
          </div>
        </form>
      ) : (
        <div className="text-center py-8 bg-gray-50 rounded-lg">
          <p className="text-gray-600 mb-4">登录后即可参与商业圈讨论</p>
          <button 
            onClick={() => window.location.href = '/login'} // Adjust path as needed
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-all"
          >
            立即登录 / 注册
          </button>
        </div>
      )}
    </div>
  )
}
