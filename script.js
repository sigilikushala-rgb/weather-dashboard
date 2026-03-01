const apiKey = "3cbba22a3eec41c09495d65b3b0df4e7";

async function getWeather() {
    const city = document.getElementById("cityInput").value;
    const weatherCard = document.getElementById("weatherCard");
    const errorMessage = document.getElementById("errorMessage");

    if (city === "") {
        errorMessage.textContent = "Please enter a city name.";
        weatherCard.classList.add("hidden");
        return;
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("cityName").textContent = data.name;
        document.getElementById("temperature").textContent = 
            Math.round(data.main.temp) + "°C";
        document.getElementById("description").textContent = 
            data.weather[0].description;
        document.getElementById("humidity").textContent = 
            data.main.humidity;
        document.getElementById("wind").textContent = 
            data.wind.speed;

        const iconCode = data.weather[0].icon;
        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        weatherCard.classList.remove("hidden");
        errorMessage.textContent = "";

    } catch (error) {
        weatherCard.classList.add("hidden");
        errorMessage.textContent = "City not found. Please try again.";
    }
}