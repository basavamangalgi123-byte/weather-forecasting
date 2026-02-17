'use client';

export default function UnitSwitcher({ currentUnit, onUnitChange }) {
    const units = [
        { id: 'm', label: 'Metric (°C)' },
        { id: 'f', label: 'Imperial (°F)' },
        { id: 's', label: 'Scientific (K)' },
    ];

    return (
        <div className="flex justify-center gap-2 mb-6">
            {units.map((unit) => (
                <button
                    key={unit.id}
                    onClick={() => onUnitChange(unit.id)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${currentUnit === unit.id
                            ? 'bg-white text-blue-600 shadow-lg'
                            : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                >
                    {unit.label}
                </button>
            ))}
        </div>
    );
}
