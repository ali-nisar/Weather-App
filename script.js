// Navigation Views
const viewWelcome = document.getElementById('view-welcome');
const viewDashboard = document.getElementById('view-dashboard');
const viewError = document.getElementById('view-error');

// Inputs and Actions
const cityInput = document.getElementById('city-input');
const btnSearch = document.getElementById('btn-search');
const btnStart = document.getElementById('btn-start');
const btnBack = document.getElementById('btn-back');

// Outputs
const statusMessage = document.getElementById('status-message');
const displayIcon = document.getElementById('display-icon');
const displayTemp = document.getElementById('display-temp');
const displayDesc = document.getElementById('display-desc');
const displayCity = document.getElementById('display-city');
const displayDate = document.getElementById('display-date');
const valWind = document.getElementById('val-wind');
const valHumidity = document.getElementById('val-humidity');

const apiKey = 'f3cf465172a046b981581607260906';

// Flow Controls
btnStart.addEventListener('click', () => {
    viewWelcome.classList.add('hidden');
    viewDashboard.classList.remove('hidden');
    cityInput.focus();
});

btnBack.addEventListener('click', () => {
    viewError.classList.add('hidden');
    viewWelcome.classList.remove('hidden');
    cityInput.value = '';
});

// Weather API Interaction
async function fetchWeatherData() {
    const query = cityInput.value.trim();
    if (!query) return;

    statusMessage.innerText = 'Loading...';
    
    try {
        const response = await axios.get(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${query}`);
        const { current, location } = response.data;

        // UI Updates
        displayTemp.innerText = `${Math.round(current.temp_c)}°C`;
        displayDesc.innerText = current.condition.text;
        valWind.innerText = `${current.wind_kph} km/h`;
        valHumidity.innerText = `${current.humidity}%`;
        displayCity.innerText = location.name;
        statusMessage.innerText = '';

        // Display Current Date
        displayDate.innerText = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

        // Icon Mapping Logic
        const condition = current.condition.text.toLowerCase();
        if (condition.includes('sun') || condition.includes('clear')) {
            displayIcon.className = 'fas fa-sun';
            displayIcon.style.color = '#f59e0b';
        } else if (condition.includes('rain') || condition.includes('drizzle')) {
            displayIcon.className = 'fas fa-cloud-showers-heavy';
            displayIcon.style.color = '#38bdf8';
        } else if (condition.includes('cloud')) {
            displayIcon.className = 'fas fa-cloud';
            displayIcon.style.color = '#94a3b8';
        } else {
            displayIcon.className = 'fas fa-smog';
            displayIcon.style.color = '#cbd5e1';
        }

    } catch (err) {
        statusMessage.innerText = '';
        viewDashboard.classList.add('hidden');
        viewError.classList.remove('hidden');
    }
}

// Execution Hooks
btnSearch.addEventListener('click', fetchWeatherData);
cityInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') fetchWeatherData(); });