# async-weather-dashboard

> [!NOTE]
> This project has been hosted as a part of a web development internship task/project assignment.

## 🔍 Project Overview
A clean, responsive, and elegant Weather Dashboard built using vanilla web technologies. It fetches current weather data (temperature, feels-like temperature, humidity, wind speed, visibility) for any city globally using the OpenWeatherMap API. The app supports search history persistence using LocalStorage, a modern dark-mode aesthetic with custom animations, and comprehensive error handling.

## 🎯 Learning Objectives
- Implement asynchronous HTTP request patterns with the **Fetch API** using `async/await`.
- Safely parse, extract, and handle API response data in **JSON** format.
- Gracefully handle API errors, network errors, and invalid search queries with `try/catch` blocks.
- Ensure security of sensitive credentials by preventing API keys from being committed using Git and `.gitignore`.

## ⚠️ API Key Setup
1. Register for a free account at [OpenWeatherMap API](https://openweathermap.org/api) to get an API key.
2. In the project root, copy the example configuration file:
   ```bash
   cp config.example.js config.js
   ```
3. Open `config.js` and paste your API key in place of `'YOUR_API_KEY_HERE'`:
   ```javascript
   const API_KEY = 'YOUR_ACTUAL_API_KEY';
   ```
4. **Never commit `config.js` to GitHub**. It is listed in `.gitignore` to keep your credentials private.

## 📁 File Structure
```text
async-weather-dashboard/
├── .gitignore          # Rules for files to ignore (excludes config.js)
├── config.js           # Local config containing API key (ignored by Git)
├── config.example.js   # Template/placeholder committed to repo
├── index.html          # Main HTML structure with semantic tags
├── README.md           # Project documentation
├── css/
│   └── style.css       # Responsive styling and design system
└── js/
    └── weather.js      # App logic, Fetch calls, and LocalStorage persistence
```

## 🚀 Live Demo
🔗 **Live Site:** [https://ganes-git.github.io/async-weather-dashboard/](https://ganes-git.github.io/async-weather-dashboard/)

## 🛠️ How to Run Locally
To run this application locally, you can serve it using a lightweight local web server.

1. Ensure you have Python installed on your system.
2. Open a terminal inside the project directory.
3. Start the Python built-in HTTP server:
   ```bash
   python -m http.server 8080
   ```
4. Open your browser and navigate to:
   ```text
   http://localhost:8080
   ```
