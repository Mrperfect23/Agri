import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import { weatherAPI } from '../services/api';
import { Sprout, Leaf, CloudRain, MessageSquare, BarChart3, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWeather();
  }, []);

  const fetchWeather = async () => {
    try {
      const response = await weatherAPI.getWeather({ location: 'Delhi' });
      setWeather(response.data);
    } catch (error) {
      console.error('Failed to fetch weather:', error);
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    {
      title: t('crop_advisor'),
      description: 'Get AI-powered crop recommendations',
      icon: <Sprout className="h-8 w-8 text-primary-600" />,
      link: '/crop-advisor',
      color: 'bg-green-50'
    },
    {
      title: t('fertilizer_advisor'),
      description: 'Get fertilizer recommendations',
      icon: <Leaf className="h-8 w-8 text-emerald-600" />,
      link: '/fertilizer-advisor',
      color: 'bg-emerald-50'
    },
    {
      title: t('weather'),
      description: 'Check weather forecast',
      icon: <CloudRain className="h-8 w-8 text-blue-600" />,
      link: '/weather',
      color: 'bg-blue-50'
    },
    {
      title: t('chatbot'),
      description: 'Chat with AI assistant',
      icon: <MessageSquare className="h-8 w-8 text-purple-600" />,
      link: '/chatbot',
      color: 'bg-purple-50'
    },
    {
      title: t('reports'),
      description: 'View your history & reports',
      icon: <BarChart3 className="h-8 w-8 text-orange-600" />,
      link: '/reports',
      color: 'bg-orange-50'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.username}! 👋
          </h1>
          <p className="text-gray-600">
            Here's what's happening with your farm today
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-primary-500 to-primary-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm mb-1">Today's Weather</p>
                {loading ? (
                  <p className="text-2xl font-bold">Loading...</p>
                ) : weather ? (
                  <>
                    <p className="text-3xl font-bold">{weather.temperature}°C</p>
                    <p className="text-primary-100 text-sm capitalize">{weather.description}</p>
                  </>
                ) : (
                  <p className="text-lg">N/A</p>
                )}
              </div>
              <CloudRain className="h-12 w-12 text-primary-200" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-100 text-sm mb-1">Recommendations</p>
                <p className="text-3xl font-bold">Active</p>
                <p className="text-emerald-100 text-sm">AI-powered insights</p>
              </div>
              <TrendingUp className="h-12 w-12 text-emerald-200" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm mb-1">Farm Status</p>
                <p className="text-3xl font-bold">Healthy</p>
                <p className="text-blue-100 text-sm">All systems go</p>
              </div>
              <Sprout className="h-12 w-12 text-blue-200" />
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickActions.map((action, index) => (
              <Link key={index} to={action.link}>
                <Card className={`${action.color} hover:shadow-lg transition-all cursor-pointer h-full`}>
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">{action.icon}</div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {action.title}
                      </h3>
                      <p className="text-gray-600 text-sm">{action.description}</p>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Farming Tips */}
        <Card className="bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-500">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <div className="bg-amber-500 text-white rounded-full p-2">
                💡
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                Farming Tip of the Day
              </h3>
              <p className="text-gray-700">
                Test your soil regularly to understand nutrient levels. This helps in making informed 
                decisions about crop selection and fertilizer application. Aim for soil testing at 
                least once every season for optimal results.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
