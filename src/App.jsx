import { useState } from "react";

const API_KEY = "2cc2b202f9a0e41ba0e5e05046fbbae5";

const App = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );

      if (!res.ok){
        throw new Error("City not found");
      }

      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-blue-200 backdrop-blur rounded-2xl shadow-xl p-6">
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">
          Weather App
        </h1>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <button
            onClick={getWeather}
            className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-xl"
          >
            Search
          </button>
        </div>

        {loading && (
          <p className="text-center text-gray-600">Loading...</p>
        )}


        {error && (
          <p className="text-center text-red-500">{error}</p>
        )}

        {weather && (
          <div className="bg-linear-to-br from-sky-500 to-indigo-500 text-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">{weather.name}</h2>
                <p className="text-sm opacity-80 capitalize">
                  {weather.weather[0].description}
                </p>
              </div>
              <div className="text-5xl font-bold">
                {Math.round(weather.main.temp)}°
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-6 text-center">
              <div className="bg-white/20 rounded-xl p-3">
                <p className="text-sm opacity-80">Humidity</p>
                <p className="font-semibold">{weather.main.humidity}%</p>
              </div> 
              <div className="bg-white/20 rounded-xl p-3">
                <p className="text-sm opacity-80">Wind</p>
                <p className="font-semibold">{weather.wind.speed} m/s</p>
              </div>
              <div className="bg-white/20 rounded-xl p-3">
                <p className="text-sm opacity-80">Feels Like</p>
                <p className="font-semibold">
                  {Math.round(weather.main.feels_like)}°
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
  export default App;