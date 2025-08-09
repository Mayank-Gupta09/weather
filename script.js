// Step 1: Set up API details
const API_KEY = 'bff40acbac1b167367dcd34e29c3b614';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Step 2: Simple function to get weather
function getWeather() {
    // Get city name from input
    const location = document.getElementById('locationInput').value;
    
    // Check if user typed something
    if (location === '') {
        alert('Please enter a city name!');
        return;
    }
    
    // Show loading message
    document.getElementById('temperature').textContent = 'Loading...';
    
    // Build the complete URL
    const fullURL = 'https://api.openweathermap.org/data/2.5/weather' + '?q=' + location + '&appid=' + 'bff40acbac1b167367dcd34e29c3b614' + '&units=metric';
    
    // Get weather data from internet
    fetch(fullURL)
        .then(response => response.json())
        .then(data => {
            // Check if city was found
            if (data.cod === '404') {
                alert('City not found! Try another city.');
                clearDisplay();
                return;
            }
            
            // Show the weather data
            showWeather(data);
        })
        .catch(error => {
            alert('Something went wrong! Check your internet.');
            clearDisplay();
        });
}

// Step 3: Function to display weather data
function showWeather(data) {
    // Get temperature and round it
    const temp = Math.round(data.main.temp);
    document.getElementById('temperature').textContent = temp + '°C';
    
    // Get weather description
    const desc = data.weather[0].description;
    document.getElementById('description').textContent = desc;
    
    // Get humidity
    const humidity = data.main.humidity;
    document.getElementById('humidityValue').textContent = humidity + '%';
    
    // Get wind speed and convert to km/h
    const windSpeed = Math.round(data.wind.speed * 3.6);
    document.getElementById('windValue').textContent = windSpeed + ' km/h';
}

// Step 4: Function to clear display
function clearDisplay() {
    document.getElementById('temperature').textContent = '--';
    document.getElementById('description').textContent = '--';
    document.getElementById('humidityValue').textContent = '--';
    document.getElementById('windValue').textContent = '--';
}

// Step 5: Connect button to function when page loads
window.onload = function() {
    // When button is clicked, run getWeather function
    document.getElementById('searchBtn').addEventListener('click', getWeather);
    
    // When Enter key is pressed in input, run getWeather function
    document.getElementById('locationInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            getWeather();
        }
    });
};