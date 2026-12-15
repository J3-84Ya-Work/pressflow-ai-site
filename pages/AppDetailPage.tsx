
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApps } from '../hooks/useApps';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AppDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getAppById } = useApps();
  const app = getAppById(id || '');

  if (!app) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow container mx-auto px-6 py-12 text-center">
          <h2 className="text-2xl font-bold text-red-500">Application not found</h2>
          <Link to="/" className="mt-4 inline-block bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md">
            Back to Home
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-6 py-12">
        <div className="bg-slate-800 rounded-lg shadow-xl p-8">
          <div className="flex flex-col md:flex-row gap-8 items-center mb-8">
            <img src={app.iconUrl} alt={`${app.title} icon`} className="w-32 h-32 rounded-full border-4 border-slate-600" />
            <div>
              <h1 className="text-4xl font-bold text-cyan-400">{app.title}</h1>
              <p className="text-slate-300 mt-2 text-lg">{app.description}</p>
              <div className="mt-4 text-2xl font-bold text-white">{app.price}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-blue-400 mb-4 border-b-2 border-slate-700 pb-2">Features</h2>
              <ul className="list-disc list-inside space-y-2 text-slate-300">
                {app.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
            <div>
               <h2 className="text-2xl font-bold text-blue-400 mb-4 border-b-2 border-slate-700 pb-2">Screenshots</h2>
                <div className="grid grid-cols-1 gap-4">
                  {app.screenshots.map((ss, index) => (
                    <img key={index} src={ss} alt={`Screenshot ${index + 1}`} className="rounded-lg shadow-lg w-full" />
                  ))}
                </div>
            </div>
          </div>
           <div className="text-center mt-12">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-md transition-colors text-lg button-glow">
              Contact an Expert
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AppDetailPage;
