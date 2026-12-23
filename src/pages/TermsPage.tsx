import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { ArrowLeft, Shield, FileText, CheckCircle } from 'lucide-react'

const TermsPage = () => {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.footer.termsOfService}</h1>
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
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  {language === 'zh' ? '欢迎使用绘寰国际服务' : 'Welcome to Huihuan International'}
                </h2>
                <p className="text-slate-600 dark:text-slate-300">
                  {language === 'zh' 
                    ? '这些服务条款 governs your use of our website and services. Please read them carefully.'
                    : 'These Terms of Service govern your use of our website and services. Please read them carefully.'}
                </p>
              </div>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            {/* Section 1 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">1</span>
                {language === 'zh' ? '服务说明' : 'Services Description'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <p>
                  {language === 'zh'
                    ? '绘寰国际（台州绘寰国际商贸有限公司）是一家独立的贸易、采购与出口服务提供商，为全球买家提供供应商沟通、规格核对、样品协调、检验及出口单证等服务。本网站的建筑彩涂钢产品资料来自马钢 2026 年产品目录；绘寰国际不是制造商，也不声称是马钢授权或独家代理商。'
                    : 'Huihuan International (Taizhou Huihuan International Trading Co., Ltd.) is an independent trading, sourcing and export service provider. We support supplier communication, specification review, sampling, inspection and export documentation. Architectural prepainted steel information on this website comes from the Ma Steel 2026 catalogue; Huihuan is not the manufacturer and does not claim to be an authorized or exclusive Ma Steel agent.'}
                </p>
              </div>
            </section>

            {/* Section 2 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">2</span>
                {language === 'zh' ? '报价与订单' : 'Quotes & Orders'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <p>
                  {language === 'zh'
                    ? '• 通过网站提交的报价请求不构成具有约束力的订单。'
                    : '• Quote requests submitted through our website do not constitute binding orders.'}
                </p>
                <p>
                  {language === 'zh'
                    ? '• 所有报价有效期为30天，除非另有说明。'
                    : '• All quotes are valid for 30 days unless otherwise specified.'}
                </p>
                <p>
                  {language === 'zh'
                    ? '• 正式订单需在付款前签署书面合同。'
                    : '• Formal orders require a written contract to be signed before payment.'}
                </p>
                <p>
                  {language === 'zh'
                    ? '• 我们保留拒绝任何报价请求的权利。'
                    : '• We reserve the right to decline any quote request.'}
                </p>
              </div>
            </section>

            {/* Section 3 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">3</span>
                {language === 'zh' ? '付款条款' : 'Payment Terms'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <p>
                  {language === 'zh'
                    ? '• 标准付款条件：30% 定金，70% 发货前付清。'
                    : '• Standard payment terms: 30% deposit, 70% balance before shipment.'}
                </p>
                <p>
                  {language === 'zh'
                    ? '• 接受的付款方式：电汇（T/T）、信用证（L/C）。'
                    : '• Accepted payment methods: Wire Transfer (T/T), Letter of Credit (L/C).'}
                </p>
                <p>
                  {language === 'zh'
                    ? '• 所有价格以美元（USD）计价，除非另有说明。'
                    : '• All prices are in USD unless otherwise stated.'}
                </p>
              </div>
            </section>

            {/* Section 4 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">4</span>
                {language === 'zh' ? '交货与运输' : 'Delivery & Shipping'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <p>
                  {language === 'zh'
                    ? '• 交货时间根据产品复杂性和数量而定，通常在确认后4-8周。'
                    : '• Delivery times vary based on product complexity and quantity, typically 4-8 weeks after confirmation.'}
                </p>
                <p>
                  {language === 'zh'
                    ? '• 运输条款可为 FOB、CIF、EXW 或 DDP，具体取决于协议。'
                    : '• Shipping terms can be FOB, CIF, EXW, or DDP depending on agreement.'}
                </p>
                <p>
                  {language === 'zh'
                    ? '• 运输延误可能由于海关清关、天气或其他不可控因素而发生。'
                    : '• Shipping delays may occur due to customs clearance, weather, or other uncontrollable factors.'}
                </p>
              </div>
            </section>

            {/* Section 5 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">5</span>
                {language === 'zh' ? '质量保证' : 'Quality Assurance'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <p>
                  {language === 'zh'
                    ? '• 所有产品均按照批准的图纸和规格制造。'
                    : '• All products are manufactured according to approved drawings and specifications.'}
                </p>
                <p>
                  {language === 'zh'
                    ? '• 我们在生产过程中执行严格的质量控制程序（SOP/SIP）。'
                    : '• We implement strict quality control procedures (SOP/SIP) during production.'}
                </p>
                <p>
                  {language === 'zh'
                    ? '• 如果发现缺陷，请在收货后7天内通知我们。'
                    : '• Please notify us within 7 days of receipt if defects are found.'}
                </p>
              </div>
            </section>

            {/* Section 6 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">6</span>
                {language === 'zh' ? '知识产权' : 'Intellectual Property'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <p>
                  {language === 'zh'
                    ? '• 您提供的所有设计、图纸和规格仍然是您的财产。'
                    : '• All designs, drawings, and specifications you provide remain your property.'}
                </p>
                <p>
                  {language === 'zh'
                    ? '• 我们不会将您的设计分享给第三方或用于其他客户。'
                    : '• We will not share your designs with third parties or use them for other clients.'}
                </p>
                <p>
                  {language === 'zh'
                    ? '• 我们的制造工艺和专有技术是我们的知识产权。'
                    : '• Our manufacturing processes and proprietary techniques are our intellectual property.'}
                </p>
              </div>
            </section>

            {/* Section 7 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">7</span>
                {language === 'zh' ? '责任限制' : 'Limitation of Liability'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <p>
                  {language === 'zh'
                    ? '• 我们对间接、附带或后果性损害不承担责任。'
                    : '• We are not liable for indirect, incidental, or consequential damages.'}
                </p>
                <p>
                  {language === 'zh'
                    ? '• 我们的最大责任不超过您支付的订单金额。'
                    : '• Our maximum liability shall not exceed the amount paid for the order.'}
                </p>
                <p>
                  {language === 'zh'
                    ? '• 我们不对因不可抗力事件导致的延误负责。'
                    : '• We are not responsible for delays caused by force majeure events.'}
                </p>
              </div>
            </section>

            {/* Section 8 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">8</span>
                {language === 'zh' ? '争议解决' : 'Dispute Resolution'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <p>
                  {language === 'zh'
                    ? '• 任何争议应首先通过友好协商解决。'
                    : '• Any disputes should first be resolved through friendly negotiation.'}
                </p>
                <p>
                  {language === 'zh'
                    ? '• 如果协商失败，争议应提交仲裁或根据双方协议提交法院。'
                    : '• If negotiation fails, disputes shall be submitted to arbitration or court as agreed by both parties.'}
                </p>
                <p>
                  {language === 'zh'
                    ? '• 这些条款受中华人民共和国法律管辖。'
                    : '• These terms are governed by the laws of the People\'s Republic of China.'}
                </p>
              </div>
            </section>

            {/* Section 9 */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">9</span>
                {language === 'zh' ? '条款修改' : 'Terms Modification'}
              </h2>
              <div className="text-slate-600 dark:text-slate-300 space-y-3 ml-11">
                <p>
                  {language === 'zh'
                    ? '• 我们保留随时修改这些条款的权利。'
                    : '• We reserve the right to modify these terms at any time.'}
                </p>
                <p>
                  {language === 'zh'
                    ? '• 修改将在网站上发布时生效。'
                    : '• Modifications will be effective upon posting on our website.'}
                </p>
                <p>
                  {language === 'zh'
                    ? '• 继续使用我们的服务即表示您接受修改后的条款。'
                    : '• Continued use of our services constitutes acceptance of modified terms.'}
                </p>
              </div>
            </section>

            {/* Contact Section */}
            <section className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-8 border border-blue-200 dark:border-blue-800">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                    {language === 'zh' ? '有问题？联系我们' : 'Questions? Contact Us'}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-300 mb-4">
                    {language === 'zh'
                      ? '如果您对这些条款有任何疑问，请随时联系我们。'
                      : 'If you have any questions about these terms, please feel free to contact us.'}
                  </p>
                  <div className="space-y-2 text-sm">
                    <p className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-slate-700 dark:text-slate-300">Email: sardenesy@gmail.com</span>
                    </p>
                    <p className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-slate-700 dark:text-slate-300">Phone: +86 18627407019</span>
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

export default TermsPage
