import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { weatherAPI } from '../services/api';
import { CloudRain, Wind, Droplets, Gauge, Search, MapPin } from 'lucide-react';

const WeatherPage = () => {
  const { t } = useTranslation();
  
  const [location, setLocation] = useState('Delhi');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchWeather('Delhi');
  }, []);

  const fetchWeather = async (loc) => {
    setLoading(true);
    setError('');
    
    try {
      const response = await weatherAPI.getWeather({ location: loc });
      setWeather(response.data);
    } catch (err) {
      setError('Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (location.trim()) {
      fetchWeather(location);
    }
  };

  const getWeatherIcon = (icon) => {
    return `https://openweathermap.org/img/wn/${icon}@4x.png`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
            <CloudRain className="mr-3 text-blue-600" />
            {t('weather')} Forecast
          </h1>
          <p className="text-gray-600">
            Get real-time weather information for your location
          </p>
        </div>

        {/* Search Bar */}
        <Card className="mb-8">
          <form onSubmit={handleSubmit} className="flex gap-4">
            <div className="flex-1">
              <Input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter city name (e.g., Delhi, Mumbai)"
                className="mb-0"
              />
            </div>
            <Button type="submit" loading={loading} disabled={loading}>
              <Search className="h-5 w-5 mr-2" />
              Search
            </Button>
          </form>
        </Card>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {weather && !loading && (
          <div>
            {/* Current Weather */}
            <Card className="bg-gradient-to-br from-blue-500 to-blue-700 text-white mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center mb-2">
                    <MapPin className="h-5 w-5 mr-2" />
                    <h2 className="text-3xl font-bold">{weather.location}</h2>
                  </div>
                  <p className="text-6xl font-bold mb-2">{Math.round(weather.temperature)}°C</p>
                  <p className="text-xl capitalize">{weather.description}</p>
                </div>
                {weather.icon && (
                  <img
                    src={getWeatherIcon(weather.icon)}
                    alt={weather.description}
                    className="h-32 w-32"
                  />
                )}
              </div>
            </Card>

            {/* Weather Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-cyan-50 to-blue-50">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Humidity</p>
                    <p className="text-3xl font-bold text-blue-600">
                      {weather.humidity}%
                    </p>
                  </div>
                  <Droplets className="h-12 w-12 text-blue-400" />
                </div>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-indigo-50">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Wind Speed</p>
                    <p className="text-3xl font-bold text-purple-600">
                      {weather.wind_speed} m/s
                    </p>
                  </div>
                  <Wind className="h-12 w-12 text-purple-400" />
                </div>
              </Card>

              <Card className="bg-gradient-to-br from-amber-50 to-orange-50">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Pressure</p>
                    <p className="text-3xl font-bold text-amber-600">
                      {weather.pressure} hPa
                    </p>
                  </div>
                  <Gauge className="h-12 w-12 text-amber-400" />
                </div>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-emerald-50">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Temperature</p>
                    <p className="text-3xl font-bold text-green-600">
                      {Math.round(weather.temperature)}°C
                    </p>
                  </div>
                  <CloudRain className="h-12 w-12 text-green-400" />
                </div>
              </Card>
            </div>

            {/* Farming Advisory */}
            <Card className="mt-8 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Farming Advisory Based on Weather
              </h3>
              <div className="space-y-2">
                {weather.temperature > 35 && (
                  <p className="text-gray-700">
                    ⚠️ High temperature detected. Ensure adequate irrigation and protect crops from heat stress.
                  </p>
                )}
                {weather.temperature < 10 && (
                  <p className="text-gray-700">
                    ⚠️ Low temperature. Protect sensitive crops from cold damage.
                  </p>
                )}
                {weather.humidity > 80 && (
                  <p className="text-gray-700">
                    💧 High humidity levels. Monitor crops for fungal diseases.
                  </p>
                )}
                {weather.humidity < 40 && (
                  <p className="text-gray-700">
                    🌵 Low humidity. Increase irrigation frequency.
                  </p>
                )}
                {weather.wind_speed > 10 && (
                  <p className="text-gray-700">
                    💨 Strong winds expected. Secure tall crops and avoid spraying operations.
                  </p>
                )}
                {weather.description.includes('rain') && (
                  <p className="text-gray-700">
                    🌧️ Rain expected. Postpone fertilizer application and harvesting activities.
                  </p>
                )}
                {weather.temperature >= 20 && weather.temperature <= 30 && weather.humidity >= 50 && weather.humidity <= 70 && (
                  <p className="text-gray-700">
                    ✅ Ideal weather conditions for most farming activities.
                  </p>
                )}
              </div>
            </Card>
          </div>
        )}

        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherPage;
