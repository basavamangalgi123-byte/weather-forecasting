'use client';

import {
    Thermometer,
    Wind,
    Droplets,
    Eye,
    Gauge,
    Sun,
    Clock
} from 'lucide-react';

export default function WeatherCard({ data, unit }) {
    if (!data) return null;

    const { current, location } = data;

    const getUnitSymbol = (type) => {
        if (type === 'temp') {
            if (unit === 'm') return '°C';
            if (unit === 'f') return '°F';
            return 'K';
        }
        if (type === 'speed') {
            if (unit === 'm') return 'km/h';
            if (unit === 'f') return 'mph';
            return 'm/s';
        }
        return '';
    };

    return (
        <div className="w-full max-w-4xl mx-auto bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-6 md:p-8 text-white shadow-2xl animate-fade-in">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-1">{location.name}</h2>
                    <p className="text-white/70 text-lg flex items-center gap-2">
                        {location.country}, {location.region}
                    </p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-medium">{location.localtime}</span>
                </div>
            </div>

            {/* Main Weather Display */}
            <div className="flex flex-col md:flex-row items-center justify-between mb-8 pb-8 border-b border-white/10">
                <div className="flex items-center gap-6">
                    <img
                        src={current.weather_icons[0]}
                        alt={current.weather_descriptions[0]}
                        className="w-24 h-24 rounded-2xl shadow-lg ring-2 ring-white/20"
                    />
                    <div>
                        <div className="text-6xl md:text-7xl font-bold tracking-tighter">
                            {current.temperature}{getUnitSymbol('temp')}
                        </div>
                        <p className="text-xl text-white/80 font-medium capitalize mt-1">
                            {current.weather_descriptions[0]}
                        </p>
                    </div>
                </div>

                <div className="mt-6 md:mt-0 text-center md:text-right">
                    <div className="text-white/60 text-sm uppercase tracking-wider font-semibold mb-1">Feels Like</div>
                    <div className="text-3xl font-bold">
                        {current.feelslike}{getUnitSymbol('temp')}
                    </div>
                </div>
            </div>

            {/* Grid Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                <StatCard
                    icon={<Wind className="w-5 h-5" />}
                    label="Wind"
                    value={`${current.wind_speed} ${getUnitSymbol('speed')}`}
                    subValue={current.wind_dir}
                />
                <StatCard
                    icon={<Droplets className="w-5 h-5" />}
                    label="Humidity"
                    value={`${current.humidity}%`}
                />
                <StatCard
                    icon={<Gauge className="w-5 h-5" />}
                    label="Pressure"
                    value={`${current.pressure} mb`}
                />
                <StatCard
                    icon={<Eye className="w-5 h-5" />}
                    label="Visibility"
                    value={`${current.visibility} km`}
                />
                <StatCard
                    icon={<Sun className="w-5 h-5" />}
                    label="UV Index"
                    value={current.uv_index}
                />
                <StatCard
                    icon={<Thermometer className="w-5 h-5" />}
                    label="Cloud Cover"
                    value={`${current.cloudcover}%`}
                />
            </div>
        </div>
    );
}

function StatCard({ icon, label, value, subValue }) {
    return (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-2 mb-2 text-white/60">
                {icon}
                <span className="text-sm font-medium uppercase tracking-wider">{label}</span>
            </div>
            <div className="text-xl font-bold">{value}</div>
            {subValue && <div className="text-sm text-white/50 mt-1">{subValue}</div>}
        </div>
    );
}
