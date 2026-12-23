/**
 * 公司业务信息配置
 * 用于 SEO 结构化数据、联系方式等
 * 
 * 注意：请根据实际情况更新以下信息
 */

export const businessInfo = {
  // 基本信息
  name: 'Huihuan International',
  legalName: 'Taizhou Huihuan International Trading Co., Ltd.',
  legalNameZh: '台州绘寰国际商贸有限公司',
  uscc: '91331002MAKHM19P30',
  description: 'Independent trading, sourcing and export partner presenting Ma Steel 2026 architectural prepainted steel products, including galvanized, galvalume and Zn-Al-Mg substrates, PE/SMP/HDP/PVDF topcoats and functional coating systems. Huihuan is not the manufacturer or an authorized Ma Steel agent.',

  // 联系信息
  contact: {
    email: 'sardenesy@gmail.com',
    phone: '+86-18627407019',
    fax: '',
    whatsapp: '',
    telegram: '@sardenesy',
    zangi: '18-7793-4838',
    wechat: '18627407019',
    linkedin: 'https://linkedin.com/in/hui-zhou-926371438',
    website: 'https://fixr2026.com',
  },

  // 地址信息
  address: {
    streetAddress: 'Workstation 5F001-8-18, Block D, No. 89 Yintai Road, Hongjia Subdistrict',
    addressLocality: 'Jiaojiang District, Taizhou',
    addressRegion: 'Zhejiang Province',
    postalCode: '318000',
    addressCountry: 'CN',
  },

  // 地理坐标（台州椒江）
  geo: {
    latitude: '28.6751',
    longitude: '121.4440',
  },
  
  // 营业时间
  openingHours: {
    monday: { open: '09:00', close: '18:00' },
    tuesday: { open: '09:00', close: '18:00' },
    wednesday: { open: '09:00', close: '18:00' },
    thursday: { open: '09:00', close: '18:00' },
    friday: { open: '09:00', close: '18:00' },
    saturday: { open: '10:00', close: '16:00' },
    sunday: 'closed',
  },
  
  // 社交媒体链接（仅真实链接）
  socialMedia: {
    linkedin: 'https://linkedin.com/in/hui-zhou-926371438',
    website: 'https://fixr2026.com',
  },

  // 业务类型
  businessType: [
    'Exporter',
    'TradingCompany',
    'SourcingService',
  ],
  
  // 服务区域
  serviceAreas: [
    'United States',
    'Canada',
    'United Kingdom',
    'France',
    'Germany',
    'Japan',
    'South Korea',
    'Australia',
    'Singapore',
    'United Arab Emirates',
    'Brazil',
    'Russia',
  ],
  
  // 支付方式
  paymentAccepted: [
    'T/T (Bank Transfer)',
    'L/C (Letter of Credit)',
    'PayPal',
    'Western Union',
    'Alibaba Trade Assurance',
  ],
  
  // 认证和资质
  certifications: [
    'China Customs Registration — China International Trade Single Window',
    'Business License (Unified Social Credit Code 91331002MAKHM19P30)',
  ],

  // 成立年份
  foundingDate: '2026',

  // 员工数量范围
  numberOfEmployees: '1-10',

  // 年营业额范围
  annualRevenue: 'Not disclosed',
}

/**
 * 生成营业时间字符串（Schema.org 格式）
 */
export const getOpeningHoursString = (): string[] => {
  const hours: string[] = []
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  
  days.forEach(day => {
    const dayKey = day.toLowerCase() as keyof typeof businessInfo.openingHours
    const schedule = businessInfo.openingHours[dayKey]
    
    if (schedule && typeof schedule === 'object' && 'open' in schedule) {
      hours.push(`${day.slice(0, 2)} ${schedule.open}-${schedule.close}`)
    }
  })
  
  return hours
}

/**
 * 生成完整的地址字符串
 */
export const getFullAddress = (): string => {
  return `${businessInfo.address.streetAddress}, ${businessInfo.address.addressLocality}, ${businessInfo.address.addressRegion} ${businessInfo.address.postalCode}, ${businessInfo.address.addressCountry}`
}

/**
 * 生成 Google Maps 链接
 */
export const getGoogleMapsLink = (): string => {
  const encodedAddress = encodeURIComponent(getFullAddress())
  return `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`
}
