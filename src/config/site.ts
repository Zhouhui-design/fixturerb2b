// Site configuration - easily replaceable from backend
export const siteConfig = {
  contact: {
    email: 'sardenesy@gmail.com',
    phone: '+86 18627407019',
    address: 'Workstation 5F001-8-18, Block D, No. 89 Yintai Road, Hongjia Subdistrict, Jiaojiang District, Taizhou, Zhejiang, China',
    whatsapp: '', // Not offered as an active contact channel by the owner.
    wechat: '18627407019',
    telegram: '@sardenesy',
    zangi: '18-7793-4838',
    lark: '',
    dingtalk: '',
    chatSystem: 'https://chat.fixr2026.com', // Link to your chat-system (independent SaaS service)
    // Lark AppLink for direct chat opening (Scheme 1 - Recommended)
    // Format: larksuite://open?user_id=[YOUR_USER_ID]&action=chat
    // Get your user_id from: Lark > Settings > Account & Security > API Access
    larkAppLink: '' // No verified public Lark ID; do not invent one.
  },
  social: {
    tiktok: 'https://www.tiktok.com/@huizhou56',
    youtube: 'https://www.youtube.com/channel/UC6ZzR9Ch5O_hHnJ9epPtTaw',
    twitter: 'https://x.com/HuiZhou426236', // X (formerly Twitter)
    instagram: 'https://www.instagram.com/sardenesy/',
    facebook: 'https://www.facebook.com/profile.php?id=61589470804425',
    linkedin: 'https://www.linkedin.com/in/hui-zhou-926371438'
  },
  images: {
    hero: [
      '/images/hero-boutique.jpg',
      '/images/factory-workshop.jpg',
      '/images/product-showcase.jpg'
    ],
    // These can be replaced from backend
    products: {
      default: '/images/masteel/steel-coils.jpg',
      scene: '/images/masteel/project-hzmb.jpg'
    },
    cases: [
      '/images/masteel/project-hzmb.jpg',
      '/images/masteel/project-metro.jpg',
      '/images/masteel/project-kunming.jpg'
    ]
  }
}
