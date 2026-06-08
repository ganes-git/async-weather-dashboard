/**
 * weather.js
 * JavaScript logic for fetching and displaying weather data from OpenWeatherMap API.
 * Written with extensive comments for absolute clarity.
 */

// We expect API_KEY to be loaded globally from config.js before this script runs.

/**
 * Shows the loading message to the user by removing the 'hidden' attribute.
 */
function showLoading() {
  const loadingDiv = document.getElementById('loading');
  loadingDiv.removeAttribute('hidden');
}

/**
 * Hides the loading message from the user by adding the 'hidden' attribute.
 */
function hideLoading() {
  const loadingDiv = document.getElementById('loading');
  loadingDiv.setAttribute('hidden', '');
}

/**
 * Takes an HTTP status code and returns a helpful, friendly error message.
 * @param {number} statusCode - The HTTP status code received from the server.
 * @returns {string} A friendly error description.
 */
function getErrorMessage(statusCode) {
  if (statusCode === 404) {
    return 'City not found. Check the spelling and try again.';
  } else if (statusCode === 401) {
    return 'Invalid API key. Check your config.js file.';
  } else if (statusCode === 429) {
    return 'Too many requests. Please wait a moment.';
  } else {
    return 'Something went wrong. Please try again.';
  }
}

/**
 * Displays a friendly error message on the page and hides any old weather info.
 * @param {string} message - The error message text.
 */
function showError(message) {
  const errorDiv = document.getElementById('error-message');
  const weatherCard = document.getElementById('weather-card');
  
  // Set the error text safely using textContent (prevents HTML injection)
  errorDiv.textContent = message;
  
  // Show the error message element
  errorDiv.removeAttribute('hidden');
  
  // Hide the weather result card because we have an error
  weatherCard.setAttribute('hidden', '');
}

/**
 * Renders the weather details onto the UI components.
 * @param {object} data - The JSON response data from the OpenWeatherMap API.
 */
function displayWeather(data) {
  // Extract key information from the weather response object
  const cityName = `${data.name}, ${data.sys.country}`;
  const description = data.weather[0].description;
  const temp = `${data.main.temp}°C`;
  const feelsLike = `${data.main.feels_like}°C`;
  const humidity = `${data.main.humidity}%`;
  const windSpeed = `${data.wind.speed} m/s`;
  
  // Visibility is given in meters. We convert it to kilometers.
  let visibilityVal = 'N/A';
  if (data.visibility !== undefined) {
    visibilityVal = `${(data.visibility / 1000).toFixed(1)} km`;
  }

  // Safely populate each HTML element's textContent to prevent XSS vulnerability
  document.getElementById('city-name').textContent = cityName;
  document.getElementById('weather-description').textContent = description;
  document.getElementById('temperature').textContent = temp;
  document.getElementById('feels-like').textContent = feelsLike;
  document.getElementById('humidity').textContent = humidity;
  document.getElementById('wind-speed').textContent = windSpeed;
  document.getElementById('visibility').textContent = visibilityVal;
  
  // Add a nice local timestamp for when this update was made
  document.getElementById('last-updated').textContent = `Updated: ${new Date().toLocaleTimeString()}`;

  // Make the weather card visible on the page
  document.getElementById('weather-card').removeAttribute('hidden');
}

/**
 * Reads search history from LocalStorage, creates HTML button elements,
 * and appends them to the recent searches section.
 */
function renderHistory() {
  const historyList = document.getElementById('history-list');
  
  // Clear any existing list items first so we don't duplicate them
  historyList.innerHTML = '';
  
  // Get history array from localStorage or default to an empty array
  const history = JSON.parse(localStorage.getItem('weatherHistory')) || [];
  
  // Loop through each search entry and create a list item with a button
  history.forEach(function(cityName) {
    const li = document.createElement('li');
    const button = document.createElement('button');
    
    // Set text safely using textContent
    button.textContent = cityName;
    button.setAttribute('aria-label', `Search weather for ${cityName}`);
    
    // When the history button is clicked, fetch weather for that city again
    button.addEventListener('click', function() {
      getWeather(cityName);
    });
    
    li.appendChild(button);
    historyList.appendChild(li);
  });
}

/**
 * Saves a city name to the search history array in LocalStorage,
 * ensuring no duplicates (case-insensitive) and keeping only the last 5 searches.
 * @param {string} cityName - The name of the city that was successfully searched.
 */
function saveToHistory(cityName) {
  // Load existing history from localStorage
  let history = JSON.parse(localStorage.getItem('weatherHistory')) || [];
  
  // Filter out any existing matching item (case-insensitive) to prevent duplicates
  history = history.filter(function(item) {
    return item.toLowerCase() !== cityName.toLowerCase();
  });
  
  // Insert the new search term at the very front of the array
  history.unshift(cityName);
  
  // Crop the list so we only store the most recent 5 searches
  history = history.slice(0, 5);
  
  // Write the updated array back to localStorage as a JSON string
  localStorage.setItem('weatherHistory', JSON.stringify(history));
  
  // Re-render the search list on the page
  renderHistory();
}

/**
 * Main function to fetch weather data from OpenWeatherMap API using async/await.
 * @param {string} cityName - The name of the city to retrieve weather for.
 */
async function getWeather(cityName) {
  // Step A: Update UI states to indicate loading is starting
  showLoading();
  
  // Hide the old weather card and old error messages so we start clean
  document.getElementById('weather-card').setAttribute('hidden', '');
  document.getElementById('error-message').setAttribute('hidden', '');

  try {
    // Check if the API key has been filled in config.js
    if (!API_KEY || API_KEY === 'PASTE_YOUR_API_KEY_HERE' || API_KEY === 'YOUR_API_KEY_HERE') {
      throw new Error('API Key is missing. Please add your key to config.js.');
    }

    // Step B: Build the query URL using template literals
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`;
    
    // Step C: Execute fetch request using await.
    // NOTE: 'await' pauses execution here until the network request resolves to a response object.
    const response = await fetch(url);

    // Step D: Validate the HTTP response status
    if (!response.ok) {
      // If server returned non-2xx status, pass code to helper to construct error
      throw new Error(getErrorMessage(response.status));
    }

    // Step E: Parse the response payload into a JSON object using await.
    // NOTE: 'await' pauses here until the complete body has been read and parsed as JSON.
    const data = await response.json();

    // Step F: Display the fetched data on the dashboard
    displayWeather(data);

    // Step G: Save this city name to history (since the fetch succeeded)
    saveToHistory(cityName);

  } catch (error) {
    // Catch block intercepts any network failures, API errors, or custom errors thrown above
    showError(error.message);
  } finally {
    // Step H: The finally block ALWAYS executes, ensuring we hide the loading spinner
    hideLoading();
  }
}

/**
 * Set up initial event listeners once the document is fully loaded
 */
document.getElementById('search-btn').addEventListener('click', function() {
  const city = document.getElementById('city-input').value.trim();
  if (city) {
    getWeather(city);
  }
});

document.getElementById('city-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    const city = this.value.trim();
    if (city) {
      getWeather(city);
    }
  }
});

// Render the search history initially when the DOM is loaded
document.addEventListener('DOMContentLoaded', renderHistory);
