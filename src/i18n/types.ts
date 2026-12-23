// Multi-language translation types (shared contract for all locales)
export type Language = 'en' | 'zh' | 'es' | 'fr' | 'de' | 'ja' | 'ko' | 'ar' | 'pt' | 'ru'

export interface Translations {
  nav: {
    solutions: string
    products: string
    cases: string
    resources: string
    about: string
    contact: string
    consultation: string
  }
  hero: {
    title: string
    subtitle: string
    trustStatement: string
    exploreSolutions: string
    contactExpert: string
  }
  capabilities: {
    title: string
    reqToDrawings: string
    reqToDrawingsDesc: string
    drawingsToReality: string
    drawingsToRealityDesc: string
    oemOdm: string
    oemOdmDesc: string
  }
  solutions: {
    title: string
    womenswear: string
    boutique: string
    sports: string
    kids: string
    tags: {
      elegant: string
      textured: string
      lightingAtmosphere: string
      trendy: string
      unique: string
      curatedDisplay: string
      dynamic: string
      functional: string
      activeLifestyle: string
      playful: string
      flexible: string
      quickTurnover: string
    }
  }
  blueprint: {
    title: string
    subtitle: string
    customerProvided: string
    finishedProduct: string
    reproduction: string
    originalDrawing: string
    actualProduct: string
    comparisons: Array<{description: string}>
  }
  products: {
    title: string
    subtitle: string
    viewAll: string
    viewDetails: string
    getQuote: string
    learnMore: string
    items: Array<{
      name: string
      description: string
      specs: string
    }>
  }
  productsPage: {
    title: string
    subtitle: string
    customSolutionTitle: string
    customSolutionSubtitle: string
    getInTouch: string
  }
  productDetail: {
    backToProducts: string
    specifications: string
    requestQuote: string
    downloadSpecs: string
    description: string
  }
  aboutPage?: {
    heroBadge: string
    heroTitle: string
    heroSubtitle: string
    heroDescription: string
    startProject: string
    viewProcess: string
    storyTitle: string
    storyP1: string
    storyP2: string
    storyP3: string
    storyP4: string
    statsTitle: string
    stat1Value: string
    stat1Label: string
    stat2Value: string
    stat2Label: string
    stat3Value: string
    stat3Label: string
    stat4Value: string
    stat4Label: string
    processTitle: string
    processSubtitle: string
    step1Title: string
    step1Desc: string
    step2Title: string
    step2Desc: string
    step3Title: string
    step3Desc: string
    step4Title: string
    step4Desc: string
    step5Title: string
    step5Desc: string
    founderTitle: string
    founderName: string
    founderRole: string
    founderBioP1: string
    founderBioP2: string
    founderPhotoAlt: string
    exportIdPhotoAlt: string
    exportIdCaption: string
    founderLinkedin: string
    credentialsTitle: string
    credentialsSubtitle: string
    businessLicenseCardTitle: string
    businessLicenseAlt: string
    businessLicenseCaption: string
    customsCardTitle: string
    customsAlt: string
    customsCaption: string
    companyInfoTitle: string
    companyNameLabel: string
    companyNameValue: string
    usccLabel: string
    usccValue: string
    foundedLabel: string
    foundedValue: string
    legalRepLabel: string
    legalRepValue: string
    companyTypeLabel?: string
    companyTypeValue?: string
    registeredCapitalLabel?: string
    registeredCapitalValue?: string
    registrationStatusLabel?: string
    registrationStatusValue?: string
    registrationAuthorityLabel?: string
    registrationAuthorityValue?: string
    businessScopeLabel?: string
    businessScopeValue?: string
    addressLabel: string
    addressValue: string
    viewerHint: string
    tradeTitle: string
    tradeSubtitle: string
    buyingTitle: string
    buyingDesc: string
    buyingItems: string
    sellingTitle: string
    sellingDesc: string
    sellingItems: string
    ctaTitle: string
    ctaDescription: string
    getInTouch: string
    contactNote: string
  }
  contact: {
    title: string
    subtitle: string
    sendMessageTitle: string
    nameLabel: string
    companyLabel: string
    emailLabel: string
    phoneLabel: string
    storeAreaLabel: string
    requirementTypeLabel: string
    requirementTypePlaceholder: string
    requirementTypes?: {
      materialSampling: string
      productSampling: string
      formalOrder: string
      quoteRequest: string
      customizationDiscussion: string
      reorder: string
    }
    needOEMLabel: string
    appointmentTimeLabel?: string
    appointmentTimePlaceholder?: string
    uploadDrawingsLabel: string
    uploadFormats: string
    uploadTip?: string
    messageLabel: string
    messagePlaceholder: string
    sendInquiry: string
    responseTime: string
    successMessage: string
    failMessage: string
    contactInfoTitle: string
    email: string
    phone: string
    address: string
    companyAddress?: string // Optional - will fallback to English if not provided
    connectTitle: string
    chatSystem: string
    lark?: string // Optional
    dingtalk?: string // Optional
    wechat?: string // Optional
    clickToChat?: string // Optional
    businessHours: string
    businessHoursContent: string
    aiSupport: string
    aiSupportContent: string
    phoneNotice?: string
    phoneNoticeText?: string
  }
  cases: {
    title: string
    subtitle: string
    viewAll: string
    items: Array<{
      name: string
      result: string
    }>
  }
  services: {
    title: string
    subtitle: string
    customDesign: string
    customDesignDesc: string
    oemOdm: string
    oemOdmDesc: string
    spacePlanning: string
    spacePlanningDesc: string
    installationSupport: string
    installationSupportDesc: string
    processTitle: string
    steps: Array<string>
    ctaTitle: string
    ctaSubtitle: string
    contactUs: string
  }
  caseDetail: {
    backToCases: string
    projectOverview: string
    projectOverviewDesc: string
    challenge: string
    challengeDesc: string
    solution: string
    solutionDesc: string
    results: string
    result1: string
    result2: string
    result3: string
    startProject: string
  }
  brandStory: {
    title: string
    paragraph1: string
    paragraph2: string
    paragraph3: string
    quote: string
  }
  trust: {
    trustedBy: string
    testimonials: string
    yearsExperience: string
    storesServed: string
    reproductionPromise: string
    brands: Array<{ name: string }>
    testimonialsList: Array<{
      quote: string
      author: string
      role: string
    }>
  }
  trustIndicators?: {
    happyClients: string
    countriesServed: string
    productsDelivered: string
    customerRating: string
    certificationsTitle: string
    certificationsSubtitle: string
  }
  cta: {
    title: string
    subtitle: string
    button: string
    promise: string
  }
  footer: {
    description: string
    quickLinks: string
    contactUs: string
    newsletter: string
    newsletterDesc: string
    subscribe: string
    privacyPolicy: string
    termsOfService: string
    yourEmail: string
    premiumQuality: string
  }
  common: {
    loading: string
    error: string
    send: string
    sending: string
    success: string
    close: string
  }
  trustBanner: {
    text: string
  }
  quoteRequest?: {
    title: string
    submittedTitle: string
    submittedMessage: string
    nextSteps: string
    step1: string
    step2: string
    step3: string
    step4: string
    contactInfo: string
    fullName: string
    emailAddress: string
    companyName: string
    country: string
    phoneNumber: string
    productDetails: string
    quantity: string
    targetPrice: string
    specifications: string
    tradeTerms: string
    deliveryTerms: string
    paymentTerms: string
    additionalMessage: string
    termsAgreement: string
    submitButton: string
    submitting: string
    secureInfo: string
    responseTime: string
    contractInfo: string
    errorAgreeTerms: string
    errorSubmit: string
  }
  comments?: {
    title: string
    subtitle: string
    loginToComment: string
    loginRegister: string
    shareThoughts: string
    post: string
    uploading: string
    reply: string
    replyingTo: string
    cancel: string
    viewAttachment: string
    anonymousUser: string
    emptyList: string
    loading: string
  }
}
