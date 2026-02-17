export default function LoadingSpinner() {
    return (
        <div className="flex flex-col items-center justify-center p-8">
            <div className="relative w-16 h-16 mb-4">
                <div className="absolute top-0 left-0 w-full h-full border-4 border-white/20 rounded-full animate-spin"></div>
                <div className="absolute top-0 left-0 w-full h-full border-4 border-white border-t-transparent rounded-full animate-spin"></div>
            </div>
            <p className="text-white text-lg font-medium animate-pulse">Fetching weather data...</p>
        </div>
    );
}
