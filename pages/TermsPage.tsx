import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const TermsPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 py-20 fade-in-up">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-extrabold text-gradient mb-6 text-center tracking-tight">
              Terms & Conditions
            </h1>
            <p className="text-center text-slate-400 mb-12 text-lg">Last updated: December 6, 2025</p>

            <div className="glass-effect rounded-2xl p-8 md:p-12 border border-slate-700/50 space-y-8">
              {/* Introduction */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
                <p className="text-slate-300 leading-relaxed">
                  Welcome to PressFlow AI. These Terms and Conditions govern your use of our website and services.
                  By accessing or using PressFlow AI, you agree to be bound by these terms. If you disagree with
                  any part of these terms, you may not access our services.
                </p>
              </section>

              {/* Use of Services */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">2. Use of Services</h2>
                <div className="space-y-4 text-slate-300 leading-relaxed">
                  <p>
                    <strong className="text-white">2.1 Eligibility:</strong> You must be at least 18 years old to use our services.
                    By using PressFlow AI, you represent and warrant that you meet this requirement.
                  </p>
                  <p>
                    <strong className="text-white">2.2 Account Creation:</strong> To access certain features, you may need to create an account.
                    You are responsible for maintaining the confidentiality of your account credentials and for all activities
                    that occur under your account.
                  </p>
                  <p>
                    <strong className="text-white">2.3 Acceptable Use:</strong> You agree to use our services only for lawful purposes and in accordance
                    with these Terms. You agree not to use our services:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>In any way that violates any applicable law or regulation</li>
                    <li>To transmit any harmful or malicious code</li>
                    <li>To impersonate or attempt to impersonate PressFlow AI, our employees, or other users</li>
                    <li>To engage in any automated use of the system</li>
                  </ul>
                </div>
              </section>

              {/* Intellectual Property */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">3. Intellectual Property Rights</h2>
                <p className="text-slate-300 leading-relaxed">
                  The content, features, and functionality of PressFlow AI, including but not limited to text, graphics,
                  logos, images, and software, are owned by PressFlow AI and are protected by international copyright,
                  trademark, and other intellectual property laws. You may not reproduce, distribute, modify, or create
                  derivative works without our express written permission.
                </p>
              </section>

              {/* AI Services */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">4. AI-Powered Services</h2>
                <div className="space-y-4 text-slate-300 leading-relaxed">
                  <p>
                    <strong className="text-white">4.1 AI Recommendations:</strong> Our AI chatbot provides recommendations based
                    on your queries. While we strive for accuracy, these recommendations are provided "as is" and should not
                    be considered as professional advice.
                  </p>
                  <p>
                    <strong className="text-white">4.2 Data Processing:</strong> By using our AI services, you acknowledge that
                    your queries will be processed by third-party AI providers (Google Gemini AI) in accordance with their
                    respective privacy policies.
                  </p>
                </div>
              </section>

              {/* Software Applications */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">5. Third-Party Software</h2>
                <p className="text-slate-300 leading-relaxed">
                  PressFlow AI provides information about third-party software applications. We are not responsible for
                  the performance, availability, or support of these applications. Your use of third-party software is
                  governed by the respective vendor's terms and conditions.
                </p>
              </section>

              {/* Payment Terms */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">6. Payment Terms</h2>
                <div className="space-y-4 text-slate-300 leading-relaxed">
                  <p>
                    <strong className="text-white">6.1 Pricing:</strong> Prices for our services and software applications
                    are subject to change without notice.
                  </p>
                  <p>
                    <strong className="text-white">6.2 Subscriptions:</strong> Some services may require a subscription.
                    Subscriptions automatically renew unless canceled before the renewal date.
                  </p>
                  <p>
                    <strong className="text-white">6.3 Refunds:</strong> Refund policies vary by service and are outlined
                    at the time of purchase.
                  </p>
                </div>
              </section>

              {/* Limitation of Liability */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">7. Limitation of Liability</h2>
                <p className="text-slate-300 leading-relaxed">
                  To the maximum extent permitted by law, PressFlow AI shall not be liable for any indirect, incidental,
                  special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred
                  directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from
                  your use of our services.
                </p>
              </section>

              {/* Disclaimer */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">8. Disclaimer of Warranties</h2>
                <p className="text-slate-300 leading-relaxed">
                  Our services are provided "as is" and "as available" without any warranties of any kind, either express
                  or implied, including but not limited to warranties of merchantability, fitness for a particular purpose,
                  or non-infringement.
                </p>
              </section>

              {/* Termination */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">9. Termination</h2>
                <p className="text-slate-300 leading-relaxed">
                  We may terminate or suspend your access to our services immediately, without prior notice or liability,
                  for any reason whatsoever, including without limitation if you breach these Terms.
                </p>
              </section>

              {/* Changes to Terms */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">10. Changes to Terms</h2>
                <p className="text-slate-300 leading-relaxed">
                  We reserve the right to modify or replace these Terms at any time. If a revision is material, we will
                  provide at least 30 days' notice prior to any new terms taking effect. Your continued use of our services
                  after such changes constitutes acceptance of the new Terms.
                </p>
              </section>

              {/* Governing Law */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">11. Governing Law</h2>
                <p className="text-slate-300 leading-relaxed">
                  These Terms shall be governed and construed in accordance with the laws of the State of California,
                  United States, without regard to its conflict of law provisions.
                </p>
              </section>

              {/* Contact Information */}
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">12. Contact Us</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  If you have any questions about these Terms, please contact us:
                </p>
                <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                  <p className="text-slate-300"><strong className="text-white">Email:</strong> legal@pressflow-ai</p>
                  <p className="text-slate-300"><strong className="text-white">Address:</strong> 123 Innovation Drive, Tech Valley, CA 94025</p>
                  <p className="text-slate-300"><strong className="text-white">Phone:</strong> +1 (800) 123-4567</p>
                </div>
              </section>

              {/* Acceptance */}
              <section className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl p-6 border border-cyan-500/30">
                <p className="text-slate-300 leading-relaxed">
                  By using PressFlow AI, you acknowledge that you have read, understood, and agree to be bound by these
                  Terms and Conditions.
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

export default TermsPage;
