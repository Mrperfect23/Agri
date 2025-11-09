import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import { cropAPI, fertilizerAPI } from '../services/api';
import { BarChart3, TrendingUp, Calendar, Sprout, Leaf } from 'lucide-react';

const ReportsPage = () => {
  const { t } = useTranslation();
  
  const [activeTab, setActiveTab] = useState('crop');
  const [cropHistory, setCropHistory] = useState([]);
  const [fertilizerHistory, setFertilizerHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const [cropRes, fertRes] = await Promise.all([
        cropAPI.getHistory(),
        fertilizerAPI.getHistory()
      ]);
      setCropHistory(cropRes.data);
      setFertilizerHistory(fertRes.data);
    } catch (error) {
      console.error('Failed to fetch history:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
            <BarChart3 className="mr-3 text-orange-600" />
            {t('reports')} & History
          </h1>
          <p className="text-gray-600">
            View your past recommendations and track your farming decisions
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm mb-1">Crop Recommendations</p>
                <p className="text-4xl font-bold">{cropHistory.length}</p>
              </div>
              <Sprout className="h-12 w-12 text-green-200" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-100 text-sm mb-1">Fertilizer Advice</p>
                <p className="text-4xl font-bold">{fertilizerHistory.length}</p>
              </div>
              <Leaf className="h-12 w-12 text-emerald-200" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm mb-1">Total Insights</p>
                <p className="text-4xl font-bold">
                  {cropHistory.length + fertilizerHistory.length}
                </p>
              </div>
              <TrendingUp className="h-12 w-12 text-blue-200" />
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="flex space-x-2 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('crop')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'crop'
                  ? 'border-b-2 border-primary-600 text-primary-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Crop Recommendations
            </button>
            <button
              onClick={() => setActiveTab('fertilizer')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'fertilizer'
                  ? 'border-b-2 border-primary-600 text-primary-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Fertilizer Advice
            </button>
          </div>
        </div>

        {/* History Content */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div>
            {activeTab === 'crop' && (
              <div className="space-y-4">
                {cropHistory.length > 0 ? (
                  cropHistory.map((item) => (
                    <Card key={item.id} className="hover:shadow-lg transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-3">
                            <Sprout className="h-6 w-6 text-primary-600 mr-2" />
                            <h3 className="text-xl font-semibold text-gray-900">
                              {item.recommended_crop_1}
                            </h3>
                            {item.confidence_score && (
                              <span className="ml-3 bg-primary-100 text-primary-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                                {item.confidence_score}% Match
                              </span>
                            )}
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                            <div>
                              <p className="text-xs text-gray-500">Nitrogen</p>
                              <p className="text-sm font-medium text-gray-900">{item.nitrogen}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Phosphorus</p>
                              <p className="text-sm font-medium text-gray-900">{item.phosphorus}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Potassium</p>
                              <p className="text-sm font-medium text-gray-900">{item.potassium}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">pH Level</p>
                              <p className="text-sm font-medium text-gray-900">{item.ph}</p>
                            </div>
                          </div>

                          {(item.recommended_crop_2 || item.recommended_crop_3) && (
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <span>Alternatives:</span>
                              {item.recommended_crop_2 && (
                                <span className="bg-gray-100 px-2 py-1 rounded">
                                  {item.recommended_crop_2}
                                </span>
                              )}
                              {item.recommended_crop_3 && (
                                <span className="bg-gray-100 px-2 py-1 rounded">
                                  {item.recommended_crop_3}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center text-sm text-gray-500 ml-4">
                          <Calendar className="h-4 w-4 mr-1" />
                          {formatDate(item.created_at)}
                        </div>
                      </div>
                    </Card>
                  ))
                ) : (
                  <Card className="text-center py-12">
                    <Sprout className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-600 mb-2">
                      No Crop Recommendations Yet
                    </h3>
                    <p className="text-gray-500">
                      Start using the Crop Advisor to see your history here
                    </p>
                  </Card>
                )}
              </div>
            )}

            {activeTab === 'fertilizer' && (
              <div className="space-y-4">
                {fertilizerHistory.length > 0 ? (
                  fertilizerHistory.map((item) => (
                    <Card key={item.id} className="hover:shadow-lg transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-3">
                            <Leaf className="h-6 w-6 text-emerald-600 mr-2" />
                            <h3 className="text-xl font-semibold text-gray-900">
                              {item.crop_type}
                            </h3>
                          </div>

                          <div className="bg-emerald-50 rounded-lg p-3 mb-3">
                            <p className="text-sm font-medium text-emerald-900 mb-1">
                              Recommended Fertilizer:
                            </p>
                            <p className="text-gray-800">{item.fertilizer_type}</p>
                            <p className="text-sm text-gray-600 mt-1">
                              Quantity: <span className="font-semibold">{item.quantity} kg/acre</span>
                            </p>
                          </div>

                          <div className="grid grid-cols-3 gap-4 mb-3">
                            <div>
                              <p className="text-xs text-gray-500">Nitrogen</p>
                              <p className="text-sm font-medium text-gray-900">{item.nitrogen}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Phosphorus</p>
                              <p className="text-sm font-medium text-gray-900">{item.phosphorus}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Potassium</p>
                              <p className="text-sm font-medium text-gray-900">{item.potassium}</p>
                            </div>
                          </div>

                          {item.application_method && (
                            <div className="text-sm text-gray-600 bg-blue-50 p-2 rounded">
                              <strong>Application:</strong> {item.application_method}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center text-sm text-gray-500 ml-4">
                          <Calendar className="h-4 w-4 mr-1" />
                          {formatDate(item.created_at)}
                        </div>
                      </div>
                    </Card>
                  ))
                ) : (
                  <Card className="text-center py-12">
                    <Leaf className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-600 mb-2">
                      No Fertilizer Recommendations Yet
                    </h3>
                    <p className="text-gray-500">
                      Start using the Fertilizer Advisor to see your history here
                    </p>
                  </Card>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportsPage;
