'use client';

import { useState } from 'react';
import SearchBar from '@/components/SearchBar';
import WeatherCard from '@/components/WeatherCard';
import UnitSwitcher from '@/components/UnitSwitcher';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorMessage from '@/components/ErrorMessage';
import IndianCities from '@/components/IndianCities';
import { fetchWeatherData } from '@/services/weatherService';

export default function Home() {
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [unit, setUnit] = useState('m');
    const [lastCity, setLastCity] = useState('');

    const handleSearch = async (city) => {
        setLoading(true);
        setError(null);
        setLastCity(city);

        try {
            const data = await fetchWeatherData(city, unit);
            setWeatherData(data);
        } catch (err) {
            setError(err.message);
            setWeatherData(null);
        } finally {
            setLoading(false);
        }
    };

    const handleUnitChange = (newUnit) => {
        setUnit(newUnit);
        if (lastCity) {
            handleSearch(lastCity); // Refetch with new unit
        }
    };

    const handleIndianCitySelect = (city) => {
        handleSearch(city);
    };

    return (
        <main className="min-h-screen items-center justify-center p-4 md:p-8 bg-gradient-to-br from-blue-900 via-purple-900 to-slate-900 text-white font-sans selection:bg-pink-500 selection:text-white">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/30 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/30 rounded-full blur-[100px] animate-pulse"></div>
            </div>

            <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center">
                <header className="mb-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-purple-200">
                        Weather App
                    </h1>
                    <p className="text-white/60 text-lg">Real-time weather updates</p>
                </header>

                <SearchBar onSearch={handleSearch} />

                <UnitSwitcher currentUnit={unit} onUnitChange={handleUnitChange} />

                {loading && <LoadingSpinner />}

                {error && <ErrorMessage message={error} />}

                {weatherData && !loading && !error && (
                    <WeatherCard data={weatherData} unit={unit} />
                )}

                {!weatherData && !loading && (
                    <IndianCities onSelectCity={handleIndianCitySelect} />
                )}
            </div>
        </main>
    );
}
