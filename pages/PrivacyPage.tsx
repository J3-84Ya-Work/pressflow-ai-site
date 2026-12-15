import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PrivacyPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 py-20 fade-in-up">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-extrabold text-gradient mb-6 text-center tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-center text-slate-400 mb-12 text-lg">Last updated: December 6, 2025</p>

            <div className="glass-effect rounded-2xl p-8 md:p-12 border border-slate-700/50 space-y-8">
              {/* Introduction */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
                <p className="text-slate-300 leading-relaxed">
                  At PressFlow AI, we take your privacy seriously. This Privacy Policy explains how we collect, use,
                  disclose, and safeguard your information when you visit our website and use our services. Please
                  read this privacy policy carefully. If you do not agree with the terms of this privacy policy,
                  please do not access the site.
                </p>
              </section>

              {/* Information We Collect */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">2. Information We Collect</h2>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">2.1 Personal Information</h3>
                <p className="text-slate-300 leading-relaxed mb-4">
                  We may collect personal information that you voluntarily provide to us when you:
                </p>
                <ul className="list-disc list-inside ml-4 space-y-2 text-slate-300">
                  <li>Register for an account</li>
                  <li>Submit a lead form or contact us</li>
                  <li>Subscribe to our newsletter</li>
                  <li>Use our AI chatbot</li>
                  <li>Purchase or inquire about software applications</li>
                </ul>

                <p className="text-slate-300 leading-relaxed mt-4">
                  This information may include:
                </p>
                <ul className="list-disc list-inside ml-4 space-y-2 text-slate-300">
                  <li>Name and contact information (email, phone number, address)</li>
                  <li>Company name and business information</li>
                  <li>Payment information (processed securely by third-party providers)</li>
                  <li>Account credentials</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">2.2 Automatically Collected Information</h3>
                <p className="text-slate-300 leading-relaxed mb-4">
                  When you visit our website, we may automatically collect certain information about your device, including:
                </p>
                <ul className="list-disc list-inside ml-4 space-y-2 text-slate-300">
                  <li>IP address and browser type</li>
                  <li>Operating system and device information</li>
                  <li>Pages visited and time spent on pages</li>
                  <li>Referring website addresses</li>
                  <li>Clickstream data</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">2.3 AI Chatbot Data</h3>
                <p className="text-slate-300 leading-relaxed">
                  When you interact with our AI-powered chatbot, we collect and process your queries and conversations.
                  This data is processed by Google Gemini AI and is subject to Google's privacy policies. We use this
                  information to provide you with relevant recommendations and improve our services.
                </p>
              </section>

              {/* How We Use Your Information */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">3. How We Use Your Information</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside ml-4 space-y-2 text-slate-300">
                  <li>Provide, operate, and maintain our services</li>
                  <li>Process your transactions and manage your account</li>
                  <li>Respond to your inquiries and provide customer support</li>
                  <li>Send you technical notices, updates, and administrative messages</li>
                  <li>Provide personalized AI recommendations</li>
                  <li>Analyze usage patterns and improve our services</li>
                  <li>Detect, prevent, and address technical issues and security threats</li>
                  <li>Comply with legal obligations</li>
                  <li>Send marketing communications (with your consent)</li>
                </ul>
              </section>

              {/* Data Sharing */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">4. How We Share Your Information</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  We may share your information with:
                </p>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">4.1 Service Providers</h3>
                <p className="text-slate-300 leading-relaxed mb-4">
                  We work with third-party service providers who perform services on our behalf, including:
                </p>
                <ul className="list-disc list-inside ml-4 space-y-2 text-slate-300">
                  <li>Google Gemini AI for chatbot functionality</li>
                  <li>Payment processors for transaction processing</li>
                  <li>Cloud hosting providers for data storage</li>
                  <li>Analytics providers to understand usage patterns</li>
                  <li>Email service providers for communications</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">4.2 Business Transfers</h3>
                <p className="text-slate-300 leading-relaxed">
                  In the event of a merger, acquisition, or sale of assets, your information may be transferred to
                  the acquiring entity.
                </p>

                <h3 className="text-xl font-semibold text-white mt-6 mb-3">4.3 Legal Requirements</h3>
                <p className="text-slate-300 leading-relaxed">
                  We may disclose your information if required to do so by law or in response to valid requests by
                  public authorities (e.g., a court or government agency).
                </p>
              </section>

              {/* Data Security */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">5. Data Security</h2>
                <p className="text-slate-300 leading-relaxed">
                  We implement appropriate technical and organizational security measures to protect your personal
                  information. However, no method of transmission over the Internet or electronic storage is 100%
                  secure. While we strive to protect your personal information, we cannot guarantee its absolute security.
                </p>
              </section>

              {/* Data Retention */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">6. Data Retention</h2>
                <p className="text-slate-300 leading-relaxed">
                  We retain your personal information for as long as necessary to fulfill the purposes outlined in this
                  Privacy Policy, unless a longer retention period is required or permitted by law. When we no longer
                  need your information, we will securely delete or anonymize it.
                </p>
              </section>

              {/* Your Rights */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">7. Your Privacy Rights</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Depending on your location, you may have the following rights regarding your personal information:
                </p>
                <ul className="list-disc list-inside ml-4 space-y-2 text-slate-300">
                  <li><strong className="text-white">Access:</strong> Request access to your personal information</li>
                  <li><strong className="text-white">Correction:</strong> Request correction of inaccurate or incomplete information</li>
                  <li><strong className="text-white">Deletion:</strong> Request deletion of your personal information</li>
                  <li><strong className="text-white">Portability:</strong> Request a copy of your information in a portable format</li>
                  <li><strong className="text-white">Objection:</strong> Object to the processing of your personal information</li>
                  <li><strong className="text-white">Restriction:</strong> Request restriction of processing</li>
                  <li><strong className="text-white">Withdraw Consent:</strong> Withdraw consent for processing (where applicable)</li>
                </ul>
                <p className="text-slate-300 leading-relaxed mt-4">
                  To exercise these rights, please contact us at privacy@pressflow-ai
                </p>
              </section>

              {/* Cookies */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">8. Cookies and Tracking Technologies</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  We use cookies and similar tracking technologies to track activity on our website and store certain
                  information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being
                  sent. However, if you do not accept cookies, you may not be able to use some portions of our services.
                </p>
              </section>

              {/* Third-Party Links */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">9. Third-Party Links</h2>
                <p className="text-slate-300 leading-relaxed">
                  Our website may contain links to third-party websites. We are not responsible for the privacy practices
                  or content of these websites. We encourage you to review the privacy policies of any third-party sites
                  you visit.
                </p>
              </section>

              {/* Children's Privacy */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">10. Children's Privacy</h2>
                <p className="text-slate-300 leading-relaxed">
                  Our services are not intended for individuals under the age of 18. We do not knowingly collect personal
                  information from children. If you believe we have collected information from a child, please contact us
                  immediately.
                </p>
              </section>

              {/* International Transfers */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">11. International Data Transfers</h2>
                <p className="text-slate-300 leading-relaxed">
                  Your information may be transferred to and maintained on computers located outside of your state,
                  province, country, or other governmental jurisdiction where data protection laws may differ. By using
                  our services, you consent to such transfers.
                </p>
              </section>

              {/* Changes to Policy */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">12. Changes to This Privacy Policy</h2>
                <p className="text-slate-300 leading-relaxed">
                  We may update our Privacy Policy from time to time. We will notify you of any changes by posting the
                  new Privacy Policy on this page and updating the "Last updated" date. You are advised to review this
                  Privacy Policy periodically for any changes.
                </p>
              </section>

              {/* Contact Information */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">13. Contact Us</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  If you have questions or concerns about this Privacy Policy, please contact us:
                </p>
                <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                  <p className="text-slate-300"><strong className="text-white">Email:</strong> privacy@pressflow-ai</p>
                  <p className="text-slate-300"><strong className="text-white">Address:</strong> 123 Innovation Drive, Tech Valley, CA 94025</p>
                  <p className="text-slate-300"><strong className="text-white">Phone:</strong> +1 (800) 123-4567</p>
                </div>
              </section>

              {/* Consent */}
              <section className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl p-6 border border-cyan-500/30">
                <p className="text-slate-300 leading-relaxed">
                  By using PressFlow AI, you acknowledge that you have read and understood this Privacy Policy and
                  consent to the collection, use, and disclosure of your information as described herein.
                </p>
              </section>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPage;
