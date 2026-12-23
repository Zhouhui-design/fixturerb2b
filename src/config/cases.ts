/**
 * Application references published in the Ma Steel 2026 catalogue.
 * These are not represented as projects supplied by Huihuan.
 */

export interface CaseImageConfig {
  id: number
  name: string
  result: string
  coverImage: string
  galleryImages: string[]
  material: string
}

export const caseStudies: CaseImageConfig[] = [
  {
    id: 1,
    name: 'Hong Kong-Zhuhai-Macao Bridge Port Inspection Building',
    result: 'PVDF / Porcelain Blue / TS350GD / Z275',
    coverImage: '/images/masteel/project-hzmb.jpg',
    galleryImages: ['/images/masteel/project-hzmb.jpg'],
    material: 'PVDF / Porcelain Blue / TS350GD / Z275'
  },
  {
    id: 2,
    name: 'Shenzhen Metro Line 6 Noise Barrier',
    result: 'PVDF / Self-Cleaning Grey / TS350GD / AZ150',
    coverImage: '/images/masteel/project-metro.jpg',
    galleryImages: ['/images/masteel/project-metro.jpg'],
    material: 'PVDF / Self-Cleaning Grey / TS350GD / AZ150'
  },
  {
    id: 3,
    name: 'Kunming Convention & Exhibition Center',
    result: 'PE / Silver / TDX51D / Z180',
    coverImage: '/images/masteel/project-kunming.jpg',
    galleryImages: ['/images/masteel/project-kunming.jpg'],
    material: 'PE / Silver / TDX51D / Z180'
  },
  {
    id: 4,
    name: 'Shun’an Yuanda Prefabricated Building Industrial Park',
    result: 'PE / Porcelain Blue / TDX51D / Z120',
    coverImage: '/images/masteel/project-shunan.jpg',
    galleryImages: ['/images/masteel/project-shunan.jpg'],
    material: 'PE / Porcelain Blue / TDX51D / Z120'
  },
  {
    id: 5,
    name: 'Yibin Chery New Energy Vehicle Production Base',
    result: 'PE / Traffic White / TS350GD / Z275',
    coverImage: '/images/masteel/project-chery.jpg',
    galleryImages: ['/images/masteel/project-chery.jpg'],
    material: 'PE / Traffic White / TS350GD / Z275'
  }
]

export const getCaseStudy = (id: number): CaseImageConfig | undefined =>
  caseStudies.find(caseStudy => caseStudy.id === id)

export const getAllCases = (): CaseImageConfig[] => caseStudies
