// --- Konfigurasi ---
const apiKey = '92b570f1f7305602318aebd489f168d1';

// --- Elemen DOM ---
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherInfo = document.getElementById('weatherInfo');
const initialMessage = document.getElementById('initialMessage');
const errorMessage = document.getElementById('errorMessage');

const cityNameEl = document.getElementById('cityName');
const weatherIconEl = document.getElementById('weatherIcon');
const temperatureEl = document.getElementById('temperature');
const descriptionEl = document.getElementById('description');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('windSpeed');

// --- Fungsi ambil data cuaca ---
async function getWeather(city) {
    weatherInfo.classList.add('hidden');
    errorMessage.classList.add('hidden');
    initialMessage.classList.add('hidden');

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=id`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error('Kota tidak ditemukan');
        const data = await response.json();
        updateUI(data);
    } catch (error) {
        console.error('Gagal mengambil data cuaca:', error);
        errorMessage.classList.remove('hidden');
    }
}

// --- Fungsi update UI ---
function updateUI(data) {
    const { name, main, weather, wind } = data;

    cityNameEl.textContent = name;
    temperatureEl.textContent = `${Math.round(main.temp)}°C`;
    descriptionEl.textContent = weather[0].description;
    humidityEl.textContent = `${main.humidity}%`;
    windSpeedEl.textContent = `${wind.speed.toFixed(1)} km/h`;
    weatherIconEl.src = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;
    weatherIconEl.alt = weather[0].description;

    weatherInfo.classList.remove('hidden');
}

// --- Event Listener ---
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) getWeather(city);
});

cityInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) getWeather(city);
    }
});
