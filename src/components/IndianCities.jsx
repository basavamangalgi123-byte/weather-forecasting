'use client';

const INDIAN_CITIES = [
    { name: 'Mumbai', state: 'Maharashtra' },
    { name: 'Delhi', state: 'Delhi' },
    { name: 'Bangalore', state: 'Karnataka' },
    { name: 'Hyderabad', state: 'Telangana' },
    { name: 'Chennai', state: 'Tamil Nadu' },
    { name: 'Kolkata', state: 'West Bengal' },
    { name: 'Pune', state: 'Maharashtra' },
    { name: 'Ahmedabad', state: 'Gujarat' },
    { name: 'Jaipur', state: 'Rajasthan' },
    { name: 'Lucknow', state: 'Uttar Pradesh' },
];

export default function IndianCities({ onSelectCity }) {
    return (
        <div className="mt-8">
            <h3 className="text-white/80 text-sm font-semibold mb-3 uppercase tracking-wider">Quick Select (Indian Cities)</h3>
            <div className="flex flex-wrap gap-2">
                {INDIAN_CITIES.map((city) => (
                    <button
                        key={city.name}
                        onClick={() => onSelectCity(city.name)}
                        className="px-3 py-1.5 text-sm text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-md border border-white/10 transition-colors"
                    >
                        {city.name}
                    </button>
                ))}
            </div>
        </div>
    );
}
