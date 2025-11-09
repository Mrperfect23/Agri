import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../components/Navbar';
import { Sprout, CloudRain, Leaf, MessageSquare, BarChart3, Zap } from 'lucide-react';

const HomePage = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: <Sprout className="h-12 w-12 text-primary-600" />,
      title: 'Crop Recommendation',
      description: 'AI-powered suggestions for best crops based on soil and weather'
    },
    {
      icon: <Leaf className="h-12 w-12 text-primary-600" />,
      title: 'Fertilizer Advisory',
      description: 'Personalized fertilizer recommendations for optimal yield'
    },
    {
      icon: <CloudRain className="h-12 w-12 text-primary-600" />,
      title: 'Weather Forecast',
      description: 'Real-time weather data and forecasts for your location'
    },
    {
      icon: <MessageSquare className="h-12 w-12 text-primary-600" />,
      title: 'AI Chatbot',
      description: 'Get instant answers to your farming questions'
    },
    {
      icon: <BarChart3 className="h-12 w-12 text-primary-600" />,
      title: 'Reports & Analytics',
      description: 'Track your farming history and make data-driven decisions'
    },
    {
      icon: <Zap className="h-12 w-12 text-primary-600" />,
      title: 'Quick & Easy',
      description: 'Simple interface in English and Hindi'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <Navbar />
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            🌾 {t('app_name')}
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8">
            {t('tagline')}
          </p>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            Make informed farming decisions with AI-powered crop recommendations, 
            fertilizer advice, and real-time weather forecasts. Increase productivity 
            and reduce waste with smart agriculture.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 md:text-lg"
            >
              {t('get_started')}
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-primary-600 text-base font-medium rounded-md text-primary-600 bg-white hover:bg-primary-50 md:text-lg"
            >
              {t('login')}
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex justify-center mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-center">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Impact Section */}
      <section className="bg-primary-600 text-white py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Empowering Farmers with Technology
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
            "Smart AgriAdvisor empowers farmers with real-time, AI-driven insights to make 
            informed decisions on crops, fertilizers, and irrigation — improving productivity, 
            reducing waste, and ensuring sustainable farming."
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-lg">Crop Types Supported</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">2x</div>
              <div className="text-lg">Better Yield Prediction</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-lg">AI Assistant Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2024 Smart AgriAdvisor. Empowering farmers with AI technology.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
