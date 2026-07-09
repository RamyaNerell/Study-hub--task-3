async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    // Replace with your OpenWeather API Key
    const apiKey = "80cb4b0a7eb061f5dcb8cbe6f853537b";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("cityName").innerHTML = data.name;
        document.getElementById("temperature").innerHTML =
            "🌡 Temperature : " + data.main.temp + " °C";

        document.getElementById("condition").innerHTML =
            "☁ Condition : " + data.weather[0].main;

        document.getElementById("humidity").innerHTML =
            "💧 Humidity : " + data.main.humidity + " %";

        document.getElementById("wind").innerHTML =
            "🌬 Wind Speed : " + data.wind.speed + " km/h";

    } catch (error) {

        alert("City not found. Please enter a valid city name.");

    }
}