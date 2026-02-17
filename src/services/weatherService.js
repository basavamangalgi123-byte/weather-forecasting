import axios from 'axios';

const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
const BASE_URL = 'http://api.weatherstack.com/current';

export const fetchWeatherData = async (city, unit = 'm') => {
    try {
        const response = await axios.get(BASE_URL, {
            params: {
                access_key: API_KEY,
                query: city,
                units: unit,
            },
        });

        if (response.data.error) {
            const errorInfo = response.data.error;
            console.error('Weatherstack API error:', errorInfo);

            if (errorInfo.code === 615 || errorInfo.type === 'request_failed') {
                throw new Error(`City "${city}" not found. Please check the spelling.`);
            }

            if (errorInfo.code === 101 || errorInfo.type === 'missing_access_key') {
                throw new Error('API key is missing. Please configure your API key.');
            }

            if (errorInfo.code === 103 || errorInfo.type === 'invalid_access_key') {
                throw new Error('Invalid API key. Please check your configuration.');
            }

            if (errorInfo.code === 105 || errorInfo.type === 'https_access_restricted') {
                throw new Error('HTTPS access requires a paid plan. Using HTTP.');
            }

            throw new Error(errorInfo.info || 'Failed to fetch weather data');
        }

        return response.data;
    } catch (error) {
        console.error('Weather fetch error:', error);

        if (error.response) {
            throw new Error(error.response.data.error?.info || 'Server error occurred');
        }

        if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
            // Fallback or specific message
            throw new Error('Network error. Check your connection.');
        }

        throw error;
    }
};
