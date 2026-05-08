/**
 * 公司业务信息配置
 * 用于 SEO 结构化数据、联系方式等
 * 
 * 注意：请根据实际情况更新以下信息
 */

export const businessInfo = {
  // 基本信息
  name: 'FixtureRB2B',
  legalName: 'Guangzhou Fixture RB2B Manufacturing Co., Ltd.',
  description: 'Professional B2B store fixtures and display solutions for apparel retail. Specializing in clothing racks, display cases, and custom retail fixtures.',
  
  // 联系信息
  contact: {
    email: 'info@fixr2026.com',
    phone: '+86-20-8888-8888', // 请更新为真实电话号码
    fax: '+86-20-8888-8889',
    whatsapp: '+86-138-0000-0000', // 请更新为真实 WhatsApp 号码
  },
  
  // 地址信息
  address: {
    streetAddress: 'No. 123, Industrial Park Road', // 请更新为真实街道地址
    addressLocality: 'Guangzhou',
    addressRegion: 'Guangdong',
    postalCode: '510000', // 请更新为真实邮编
    addressCountry: 'CN',
  },
  
  // 地理坐标（广州）
  geo: {
    latitude: '23.1291',
    longitude: '113.2644',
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
  
  // 社交媒体链接
  socialMedia: {
    facebook: 'https://facebook.com/fixturerb2b',
    instagram: 'https://instagram.com/fixturerb2b',
    linkedin: 'https://linkedin.com/company/fixturerb2b',
    twitter: 'https://twitter.com/fixturerb2b',
    youtube: 'https://youtube.com/@fixturerb2b',
  },
  
  // 业务类型
  businessType: [
    'StoreFixtureManufacturer',
    'RetailEquipmentSupplier',
    'DisplaySolutionProvider',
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
    'ISO 9001:2015',
    'FSC Certified',
    'SGS Verified',
  ],
  
  // 成立年份
  foundingDate: '2015',
  
  // 员工数量范围
  numberOfEmployees: '50-100',
  
  // 年营业额范围
  annualRevenue: '$5M - $10M USD',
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
