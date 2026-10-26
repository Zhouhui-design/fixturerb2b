import HeroSection from '../components/sections/HeroSection'
import CapabilitiesSection from '../components/sections/CapabilitiesSection'
import SolutionsSection from '../components/sections/SolutionsSection'
import ProductsSection from '../components/sections/ProductsSection'
import BrandStory from '../components/sections/BrandStory'
import TrustIndicators from '../components/TrustIndicators'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import CTASection from '../components/sections/CTASection'
import SchemaMarkup from '../components/SchemaMarkup'
import { LocalBusinessSchema, EnhancedOrganizationSchema, HreflangTags } from '../components/seo/EnhancedSchema'
import PageMeta from '../components/seo/PageMeta'

const HomePage = () => {
  return (
    <>
      <PageMeta page="home" />
      {/* Schema Markup for SEO */}
      <HreflangTags />
      <SchemaMarkup type="organization" />
      <SchemaMarkup type="website" />
      <LocalBusinessSchema />
      <EnhancedOrganizationSchema />
      
      <HeroSection />
      <CapabilitiesSection />
      <SolutionsSection />
      <ProductsSection />
      <TrustIndicators />
      <TestimonialsSection />
      <BrandStory />
      <CTASection />
    </>
  )
}

export default HomePage
