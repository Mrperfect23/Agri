import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { cropAPI } from '../services/api';
import { Sprout, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

const CropAdvisor = () => {
  const { t } = useTranslation();
  
  const [formData, setFormData] = useState({
    nitrogen: '',
    phosphorus: '',
    potassium: '',
    ph: '',
    temperature: '',
    humidity: '',
    rainfall: ''
  });
  
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setRecommendation(null);

    try {
      const response = await cropAPI.predictCrop(formData);
      setRecommendation(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to get recommendation');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
            <Sprout className="mr-3 text-primary-600" />
            {t('crop_advisor')}
          </h1>
          <p className="text-gray-600">
            Get AI-powered crop recommendations based on your soil and weather conditions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Enter Your Farm Data
            </h2>
            
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label={t('nitrogen')}
                    type="number"
                    name="nitrogen"
                    value={formData.nitrogen}
                    onChange={handleChange}
                    placeholder="0-200"
                    step="0.1"
                    required
                  />
                  <Input
                    label={t('phosphorus')}
                    type="number"
                    name="phosphorus"
                    value={formData.phosphorus}
                    onChange={handleChange}
                    placeholder="0-200"
                    step="0.1"
                    required
                  />
                  <Input
                    label={t('potassium')}
                    type="number"
                    name="potassium"
                    value={formData.potassium}
                    onChange={handleChange}
                    placeholder="0-200"
                    step="0.1"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label={t('ph_level')}
                    type="number"
                    name="ph"
                    value={formData.ph}
                    onChange={handleChange}
                    placeholder="0-14"
                    step="0.1"
                    required
                  />
                  <Input
                    label={t('temperature')}
                    type="number"
                    name="temperature"
                    value={formData.temperature}
                    onChange={handleChange}
                    placeholder="°C"
                    step="0.1"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label={t('humidity')}
                    type="number"
                    name="humidity"
                    value={formData.humidity}
                    onChange={handleChange}
                    placeholder="%"
                    step="0.1"
                    required
                  />
                  <Input
                    label={t('rainfall')}
                    type="number"
                    name="rainfall"
                    value={formData.rainfall}
                    onChange={handleChange}
                    placeholder="mm"
                    step="0.1"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full mt-6"
                loading={loading}
                disabled={loading}
              >
                {t('get_recommendation')}
              </Button>
            </form>

            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start">
                <AlertCircle className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-red-800 text-sm">{error}</span>
              </div>
            )}
          </Card>

          {/* Results */}
          <div>
            {recommendation ? (
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50">
                <div className="flex items-center mb-4">
                  <CheckCircle className="h-8 w-8 text-green-600 mr-2" />
                  <h2 className="text-2xl font-bold text-gray-900">
                    {t('recommended_crops')}
                  </h2>
                </div>

                <div className="space-y-4">
                  {/* Top Recommendation */}
                  <div className="bg-white rounded-lg p-4 border-2 border-primary-500 shadow-md">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-primary-600">
                        Best Match
                      </span>
                      <span className="bg-primary-100 text-primary-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                        {recommendation.recommendations.confidence}% Match
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      🌾 {recommendation.recommendations.crop_1}
                    </h3>
                  </div>

                  {/* Alternative Recommendations */}
                  {recommendation.recommendations.crop_2 && (
                    <div className="bg-white rounded-lg p-4 shadow">
                      <span className="text-sm font-medium text-gray-600">
                        Alternative Option
                      </span>
                      <h3 className="text-xl font-semibold text-gray-900 mt-1">
                        🌱 {recommendation.recommendations.crop_2}
                      </h3>
                    </div>
                  )}

                  {recommendation.recommendations.crop_3 && (
                    <div className="bg-white rounded-lg p-4 shadow">
                      <span className="text-sm font-medium text-gray-600">
                        Another Option
                      </span>
                      <h3 className="text-xl font-semibold text-gray-900 mt-1">
                        🌿 {recommendation.recommendations.crop_3}
                      </h3>
                    </div>
                  )}
                </div>

                {/* Explanation */}
                {recommendation.recommendations.explanation && (
                  <div className="mt-6 bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
                      <TrendingUp className="h-5 w-5 mr-2" />
                      Why This Recommendation?
                    </h4>
                    <pre className="text-sm text-blue-800 whitespace-pre-wrap font-sans">
                      {recommendation.recommendations.explanation}
                    </pre>
                  </div>
                )}

                {/* Scores */}
                {recommendation.recommendations.scores && (
                  <div className="mt-6">
                    <h4 className="font-semibold text-gray-900 mb-3">
                      Suitability Scores
                    </h4>
                    <div className="space-y-2">
                      {Object.entries(recommendation.recommendations.scores).map(([crop, score]) => (
                        <div key={crop} className="flex items-center">
                          <span className="text-sm text-gray-700 w-32">{crop}</span>
                          <div className="flex-1 bg-gray-200 rounded-full h-2.5">
                            <div
                              className="bg-primary-600 h-2.5 rounded-full"
                              style={{ width: `${score}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-700 ml-2 w-12 text-right">
                            {score}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            ) : (
              <Card className="bg-gray-50">
                <div className="text-center py-12">
                  <Sprout className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">
                    No Recommendations Yet
                  </h3>
                  <p className="text-gray-500">
                    Fill in your farm data to get AI-powered crop recommendations
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropAdvisor;
