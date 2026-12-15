
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Chatbot from '../components/Chatbot';
import AppGrid from '../components/AppGrid';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {/* Hero Section - Robot with Chatbot */}
        <section className="container mx-auto px-4 sm:px-6 pt-12 pb-8">
          <div className="mb-6 text-center fade-in-up">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-gradient mb-4 tracking-tight">
              Meet PrintBot
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-3 leading-relaxed">
              Your AI assistant for printing & packaging solutions
            </p>
            <p className="text-sm md:text-base text-slate-400">
              Get instant recommendations for workflow automation, quality control, or connect with industry experts
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-center max-w-7xl mx-auto">
            {/* Left - Chatbot */}
            <div className="order-2 lg:order-1 fade-in-up">
              <Chatbot />
            </div>

            {/* Right - 3D Robot */}
            <div className="order-1 lg:order-2 flex items-center justify-center fade-in-up">
              <div className="relative w-full max-w-md mx-auto">
                <div className="relative animate-float">
                  <div className="relative">
                    <img
                      src="/robot1.jpeg"
                      alt="PrintBot - Your AI Assistant"
                      className="w-full h-auto"
                      style={{
                        mixBlendMode: 'darken',
                        filter: 'brightness(1.1) contrast(1.1) drop-shadow(0 20px 40px rgba(0, 0, 0, 0.6))'
                      }}
                    />
                  </div>
                  {/* Glow effect around the robot */}
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/30 via-orange-500/20 to-cyan-400/30 blur-3xl -z-10"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="bg-gradient-to-b from-transparent to-slate-900/30 pt-8">
          <div className="text-center mb-12 container mx-auto px-4 sm:px-6 fade-in-up">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-gradient mb-6 tracking-tight">
              The AI-Powered Ecosystem for Print & Packaging
            </h2>
            <p className="text-lg md:text-xl lg:text-2xl text-slate-300 mb-4 max-w-4xl mx-auto font-light leading-relaxed">
              Streamline workflows, reduce errors, and boost profitability with innovative AI-driven tools
            </p>
          </div>
        </div>

        {/* Apps Grid */}
        <section className="container mx-auto px-4 sm:px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gradient mb-12">
            Explore Our AI-Powered Apps
          </h2>
          <AppGrid />
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 sm:px-6 py-20">
          <div className="glass-effect rounded-3xl p-12 text-center max-w-4xl mx-auto border border-cyan-500/30 shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gradient mb-6">
              Ready to Transform Your Printing Business?
            </h2>
            <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Join hundreds of printing businesses already using PressFlow AI to automate workflows, reduce costs, and deliver exceptional quality.
            </p>
            <button className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-4 px-10 rounded-xl text-lg transition-all button-glow ripple shadow-xl">
              Get Started Today
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
