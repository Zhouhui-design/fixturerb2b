// Site configuration - easily replaceable from backend
export const siteConfig = {
  contact: {
    email: 'sardenesy@gmail.com',
    phone: '+86 18627407019',
    address: 'addressPlaceholder', // Will be replaced by translation
    whatsapp: '+86XXXXXXXXXXX',
    wechat: 'YourWeChatID', // TODO: Replace with your actual WeChat ID
    lark: 'YourLarkID', // TODO: Replace with your actual Lark user_id or open_id
    dingtalk: 'YourDingTalkID', // TODO: Replace with your actual DingTalk ID
    chatSystem: 'https://chat.fixr2026.com', // Link to your chat-system (independent SaaS service)
    // Lark AppLink for direct chat opening (Scheme 1 - Recommended)
    // Format: larksuite://open?user_id=[YOUR_USER_ID]&action=chat
    // Get your user_id from: Lark > Settings > Account & Security > API Access
    larkAppLink: 'larksuite://open?user_id=YourLarkUserID&action=chat' // TODO: Replace YourLarkUserID with actual ID
  },
  social: {
    tiktok: 'https://www.tiktok.com/@huizhou56',
    youtube: 'https://www.youtube.com/channel/UC6ZzR9Ch5O_hHnJ9epPtTaw',
    twitter: 'https://x.com/HuiZhou426236', // X (formerly Twitter)
    instagram: 'https://www.instagram.com/sardenesy/',
    facebook: 'https://www.facebook.com/profile.php?id=61589470804425',
    linkedin: '#'
  },
  images: {
    hero: [
      '/images/hero-boutique.jpg',
      '/images/factory-workshop.jpg',
      '/images/product-showcase.jpg'
    ],
    // These can be replaced from backend
    products: {
      default: '/images/product-showcase.jpg',
      scene: '/images/hero-boutique.jpg'
    },
    cases: [
      '/images/hero-boutique.jpg',
      '/images/factory-workshop.jpg',
      '/images/product-showcase.jpg'
    ]
  }
}
