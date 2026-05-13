import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { ArrowLeft, Shield, Lock, Eye, CheckCircle } from 'lucide-react'

const PrivacyPage = () => {
  const navigate = useNavigate()
  const { t, language } = useLanguage()

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <div className="bg-charcoal text-white py-16">
        <div className="container-custom">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>{language === 'zh' ? '返回' : 'Back'}</span>
          </button>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.footer.privacyPolicy}</h1>
          <p className="text-lg text-white/80 max-w-2xl">
            {language === 'zh' ? '最后更新：2026年5月' : 'Last updated: May 2026'}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container-custom py-12">
        <div className="max-w-4xl mx-auto">
          {/* Introduction */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700 mb-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  {language === 'zh' ? '您的隐私对我们很重要' : 'Your Privacy Matters to Us'}
                </h2>
                <p className="text-slate-600 dark:text-slate-300">
                  {language === 'zh' 
                    ? 'FixtureRB2B 致力于保护您的个人信息。本隐私政策说明我们如何收集、使用和保护您的数据。'
                    : 'FixtureRB2B is committed to protecting your personal information. This privacy policy explains how we collect, use, and protect your data.'}
                </p>
              </div>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            {/* Section 1 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-green-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">1</span>
                {language === 'zh' ? '我们收集的信息' : 'Information We Collect'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <p className="font-semibold">{language === 'zh' ? '您主动提供的信息：' : 'Information you provide:'}</p>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li>{language === 'zh' ? '姓名和联系信息（邮箱、电话）' : 'Name and contact information (email, phone)'}</li>
                  <li>{language === 'zh' ? '公司名称和职位' : 'Company name and job title'}</li>
                  <li>{language === 'zh' ? '报价请求中的产品详情和规格' : 'Product details and specifications in quote requests'}</li>
                  <li>{language === 'zh' ? '通过聊天系统发送的消息和文件' : 'Messages and files sent through our chat system'}</li>
                </ul>
                
                <p className="font-semibold mt-4">{language === 'zh' ? '自动收集的信息：' : 'Automatically collected information:'}</p>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li>{language === 'zh' ? 'IP地址和浏览器类型' : 'IP address and browser type'}</li>
                  <li>{language === 'zh' ? '访问时间和页面浏览记录' : 'Access times and page viewing history'}</li>
                  <li>{language === 'zh' ? '设备信息和操作系统' : 'Device information and operating system'}</li>
                </ul>
              </div>
            </section>

            {/* Section 2 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-green-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">2</span>
                {language === 'zh' ? '我们如何使用您的信息' : 'How We Use Your Information'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <p>{language === 'zh' ? '我们使用收集的信息用于以下目的：' : 'We use the collected information for the following purposes:'}</p>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li>{language === 'zh' ? '处理和回复您的报价请求' : 'Processing and responding to your quote requests'}</li>
                  <li>{language === 'zh' ? '提供客户服务和技术支持' : 'Providing customer service and technical support'}</li>
                  <li>{language === 'zh' ? '改进我们的网站和服务' : 'Improving our website and services'}</li>
                  <li>{language === 'zh' ? '发送相关的产品更新和促销信息（需您同意）' : 'Sending relevant product updates and promotions (with your consent)'}</li>
                  <li>{language === 'zh' ? '防止欺诈和确保网站安全' : 'Preventing fraud and ensuring website security'}</li>
                  <li>{language === 'zh' ? '遵守法律义务' : 'Complying with legal obligations'}</li>
                </ul>
              </div>
            </section>

            {/* Section 3 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-green-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">3</span>
                {language === 'zh' ? '信息共享与披露' : 'Information Sharing & Disclosure'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <p className="font-semibold text-green-700 dark:text-green-400">
                  {language === 'zh' ? '✓ 我们不会出售您的个人信息' : '✓ We do not sell your personal information'}
                </p>
                <p>{language === 'zh' ? '我们可能在以下情况下分享您的信息：' : 'We may share your information in the following circumstances:'}</p>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li>{language === 'zh' ? '与服务提供商合作处理订单和付款' : 'With service providers to process orders and payments'}</li>
                  <li>{language === 'zh' ? '遵守法律要求或法院命令' : 'To comply with legal requirements or court orders'}</li>
                  <li>{language === 'zh' ? '保护我们的权利、财产或安全' : 'To protect our rights, property, or safety'}</li>
                  <li>{language === 'zh' ? '经您明确同意的其他情况' : 'Other situations with your explicit consent'}</li>
                </ul>
              </div>
            </section>

            {/* Section 4 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-green-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">4</span>
                {language === 'zh' ? '数据安全' : 'Data Security'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <div className="flex items-start space-x-3 mb-4">
                  <Lock className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <p>
                    {language === 'zh'
                      ? '我们采取合理的技术和组织措施来保护您的个人信息免受未经授权的访问、披露、更改或破坏。'
                      : 'We implement reasonable technical and organizational measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction.'}
                  </p>
                </div>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li>{language === 'zh' ? '使用SSL/TLS加密传输数据' : 'Using SSL/TLS encryption for data transmission'}</li>
                  <li>{language === 'zh' ? '安全存储服务器和数据库' : 'Secure storage servers and databases'}</li>
                  <li>{language === 'zh' ? '限制员工对个人信息的访问' : 'Limiting employee access to personal information'}</li>
                  <li>{language === 'zh' ? '定期安全审计和更新' : 'Regular security audits and updates'}</li>
                </ul>
              </div>
            </section>

            {/* Section 5 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-green-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">5</span>
                {language === 'zh' ? 'Cookies 和使用追踪' : 'Cookies & Usage Tracking'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <div className="flex items-start space-x-3 mb-4">
                  <Eye className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <p>
                    {language === 'zh'
                      ? '我们使用 Cookies 和类似技术来提升用户体验和分析网站使用情况。'
                      : 'We use cookies and similar technologies to enhance user experience and analyze website usage.'}
                  </p>
                </div>
                <p className="font-semibold">{language === 'zh' ? '我们使用的 Cookies 类型：' : 'Types of cookies we use:'}</p>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li>{language === 'zh' ? '必要 Cookies：确保网站正常运行' : 'Essential cookies: Ensure website functionality'}</li>
                  <li>{language === 'zh' ? '分析 Cookies：了解用户行为（Google Analytics）' : 'Analytics cookies: Understand user behavior (Google Analytics)'}</li>
                  <li>{language === 'zh' ? '功能 Cookies：记住您的偏好设置' : 'Functional cookies: Remember your preferences'}</li>
                </ul>
                <p className="mt-3">
                  {language === 'zh'
                    ? '您可以通过浏览器设置管理或删除 Cookies，但这可能影响网站功能。'
                    : 'You can manage or delete cookies through your browser settings, but this may affect website functionality.'}
                </p>
              </div>
            </section>

            {/* Section 6 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-green-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">6</span>
                {language === 'zh' ? '您的权利' : 'Your Rights'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <p>{language === 'zh' ? '根据适用的数据保护法，您可能拥有以下权利：' : 'Under applicable data protection laws, you may have the following rights:'}</p>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li>{language === 'zh' ? '访问您的个人数据' : 'Access your personal data'}</li>
                  <li>{language === 'zh' ? '更正不准确的数据' : 'Correct inaccurate data'}</li>
                  <li>{language === 'zh' ? '删除您的数据（被遗忘权）' : 'Delete your data (right to be forgotten)'}</li>
                  <li>{language === 'zh' ? '限制或反对数据处理' : 'Restrict or object to data processing'}</li>
                  <li>{language === 'zh' ? '数据可携带性' : 'Data portability'}</li>
                  <li>{language === 'zh' ? '撤回同意' : 'Withdraw consent'}</li>
                </ul>
                <p className="mt-3">
                  {language === 'zh'
                    ? '要行使这些权利，请通过 sardenesy@fixr2026.com 联系我们。'
                    : 'To exercise these rights, please contact us at sardenesy@fixr2026.com.'}
                </p>
              </div>
            </section>

            {/* Section 7 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-green-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">7</span>
                {language === 'zh' ? '数据保留' : 'Data Retention'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <p>
                  {language === 'zh'
                    ? '我们仅在实现收集目的所需的时间内保留您的个人信息，除非法律要求或允许更长的保留期。'
                    : 'We retain your personal information only for as long as necessary to fulfill the purposes for which it was collected, unless a longer retention period is required or permitted by law.'}
                </p>
                <ul className="list-disc list-inside space-y-2 pl-4 mt-3">
                  <li>{language === 'zh' ? '报价请求数据：保留2年' : 'Quote request data: Retained for 2 years'}</li>
                  <li>{language === 'zh' ? '聊天记录：保留1年' : 'Chat records: Retained for 1 year'}</li>
                  <li>{language === 'zh' ? '分析数据：保留26个月' : 'Analytics data: Retained for 26 months'}</li>
                </ul>
              </div>
            </section>

            {/* Section 8 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-green-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">8</span>
                {language === 'zh' ? '儿童隐私' : 'Children\'s Privacy'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <p>
                  {language === 'zh'
                    ? '我们的服务不面向13岁以下的儿童。我们不会故意收集儿童的个人信息。如果您认为我们无意中收集了儿童的信息，请立即联系我们，我们将尽快删除这些数据。'
                    : 'Our services are not directed to children under 13. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us immediately and we will delete such data as soon as possible.'}
                </p>
              </div>
            </section>

            {/* Section 9 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-green-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">9</span>
                {language === 'zh' ? '国际数据传输' : 'International Data Transfers'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <p>
                  {language === 'zh'
                    ? '由于我们在中国运营，您的信息可能会传输到中国并在那里存储和处理。我们将采取适当措施确保您的信息得到充分保护。'
                    : 'As we operate in China, your information may be transferred to and stored in China. We will take appropriate measures to ensure your information is adequately protected.'}
                </p>
              </div>
            </section>

            {/* Section 10 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-green-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">10</span>
                {language === 'zh' ? '隐私政策更新' : 'Privacy Policy Updates'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <p>
                  {language === 'zh'
                    ? '我们可能会不时更新本隐私政策。重大变更时，我们会通过网站公告或电子邮件通知您。'
                    : 'We may update this privacy policy from time to time. For significant changes, we will notify you via website announcement or email.'}
                </p>
                <p className="mt-3">
                  {language === 'zh'
                    ? '建议您定期查看本政策以了解任何变更。'
                    : 'We encourage you to review this policy periodically for any changes.'}
                </p>
              </div>
            </section>

            {/* Contact Section */}
            <section className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8 border border-green-200 dark:border-green-800">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                    {language === 'zh' ? '隐私问题？联系我们' : 'Privacy Questions? Contact Us'}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-300 mb-4">
                    {language === 'zh'
                      ? '如果您对本隐私政策或我们的数据实践有任何疑问，请联系我们。'
                      : 'If you have questions about this privacy policy or our data practices, please contact us.'}
                  </p>
                  <div className="space-y-2 text-sm">
                    <p className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-slate-700 dark:text-slate-300">Email: sardenesy@fixr2026.com</span>
                    </p>
                    <p className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-slate-700 dark:text-slate-300">Phone: +86 18627407019</span>
                    </p>
                    <p className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-slate-700 dark:text-slate-300">
                        {language === 'zh' ? '响应时间：24小时内' : 'Response time: Within 24 hours'}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Last Updated */}
          <div className="mt-12 text-center text-slate-500 dark:text-slate-400 text-sm">
            <p>{language === 'zh' ? '最后更新：2026年5月' : 'Last updated: May 2026'}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPage
