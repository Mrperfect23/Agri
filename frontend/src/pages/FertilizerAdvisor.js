import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { fertilizerAPI } from '../services/api';
import { Leaf, AlertCircle, CheckCircle, Info } from 'lucide-react';

const FertilizerAdvisor = () => {
  const { t } = useTranslation();
  
  const [formData, setFormData] = useState({
    crop_type: '',
    nitrogen: '',
    phosphorus: '',
    potassium: ''
  });
  
  const [advice, setAdvice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const crops = [
    'Rice', 'Wheat', 'Cotton', 'Maize', 'Sugarcane', 'Potato',
    'Tomato', 'Chickpea', 'Groundnut', 'Mustard', 'Soybean', 'Millet'
  ];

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
    setAdvice(null);

    try {
      const response = await fertilizerAPI.getAdvice(formData);
      setAdvice(response.data);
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
            <Leaf className="mr-3 text-emerald-600" />
            {t('fertilizer_advisor')}
          </h1>
          <p className="text-gray-600">
            Get personalized fertilizer recommendations for optimal crop yield
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Enter Soil & Crop Data
            </h2>
            
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Crop Type
                  </label>
                  <select
                    name="crop_type"
                    value={formData.crop_type}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  >
                    <option value="">Select a crop</option>
                    {crops.map((crop) => (
                      <option key={crop} value={crop}>
                        {crop}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label={t('nitrogen')}
                    type="number"
                    name="nitrogen"
                    value={formData.nitrogen}
                    onChange={handleChange}
                    placeholder="kg/ha"
                    step="0.1"
                    required
                  />
                  <Input
                    label={t('phosphorus')}
                    type="number"
                    name="phosphorus"
                    value={formData.phosphorus}
                    onChange={handleChange}
                    placeholder="kg/ha"
                    step="0.1"
                    required
                  />
                  <Input
                    label={t('potassium')}
                    type="number"
                    name="potassium"
                    value={formData.potassium}
                    onChange={handleChange}
                    placeholder="kg/ha"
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
                Get Fertilizer Advice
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
            {advice ? (
              <Card className="bg-gradient-to-br from-emerald-50 to-green-50">
                <div className="flex items-center mb-4">
                  <CheckCircle className="h-8 w-8 text-emerald-600 mr-2" />
                  <h2 className="text-2xl font-bold text-gray-900">
                    {t('fertilizer_recommendation')}
                  </h2>
                </div>

                {/* Current vs Required NPK */}
                <div className="mb-6 bg-white rounded-lg p-4 shadow">
                  <h3 className="font-semibold text-gray-900 mb-3">
                    NPK Analysis for {advice.advice.crop_type}
                  </h3>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-sm text-gray-600 mb-1">Nitrogen</div>
                      <div className="text-lg font-semibold text-gray-900">
                        {advice.advice.current_npk.N} / {advice.advice.required_npk.N}
                      </div>
                      {advice.advice.deficiencies.N > 0 && (
                        <div className="text-xs text-red-600 mt-1">
                          -{advice.advice.deficiencies.N} deficit
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 mb-1">Phosphorus</div>
                      <div className="text-lg font-semibold text-gray-900">
                        {advice.advice.current_npk.P} / {advice.advice.required_npk.P}
                      </div>
                      {advice.advice.deficiencies.P > 0 && (
                        <div className="text-xs text-red-600 mt-1">
                          -{advice.advice.deficiencies.P} deficit
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 mb-1">Potassium</div>
                      <div className="text-lg font-semibold text-gray-900">
                        {advice.advice.current_npk.K} / {advice.advice.required_npk.K}
                      </div>
                      {advice.advice.deficiencies.K > 0 && (
                        <div className="text-xs text-red-600 mt-1">
                          -{advice.advice.deficiencies.K} deficit
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Fertilizer Recommendations */}
                <div className="bg-white rounded-lg p-4 shadow mb-4">
                  <h3 className="font-semibold text-gray-900 mb-3">
                    Recommended Fertilizers
                  </h3>
                  {advice.advice.recommendations && advice.advice.recommendations.length > 0 ? (
                    <ul className="space-y-2">
                      {advice.advice.recommendations.map((rec, index) => (
                        <li
                          key={index}
                          className="flex items-center bg-emerald-50 p-3 rounded border border-emerald-200"
                        >
                          <CheckCircle className="h-5 w-5 text-emerald-600 mr-2 flex-shrink-0" />
                          <span className="text-gray-900 font-medium">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="bg-green-50 p-3 rounded border border-green-200">
                      <p className="text-green-800">
                        ✓ Your soil has adequate NPK levels for {advice.advice.crop_type}
                      </p>
                    </div>
                  )}
                </div>

                {/* Total Quantity */}
                {advice.advice.quantity > 0 && (
                  <div className="bg-blue-50 rounded-lg p-4 mb-4 border border-blue-200">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-900 font-semibold">
                        Total Fertilizer Needed:
                      </span>
                      <span className="text-2xl font-bold text-blue-900">
                        {advice.advice.quantity} kg/acre
                      </span>
                    </div>
                  </div>
                )}

                {/* Application Method */}
                <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                  <h4 className="font-semibold text-amber-900 mb-2 flex items-center">
                    <Info className="h-5 w-5 mr-2" />
                    Application Method
                  </h4>
                  <p className="text-amber-800 text-sm">
                    {advice.advice.application_method}
                  </p>
                </div>
              </Card>
            ) : (
              <Card className="bg-gray-50">
                <div className="text-center py-12">
                  <Leaf className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">
                    No Recommendations Yet
                  </h3>
                  <p className="text-gray-500">
                    Enter your soil data to get personalized fertilizer advice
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

export default FertilizerAdvisor;
