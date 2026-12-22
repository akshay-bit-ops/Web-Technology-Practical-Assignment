async function getWeather() {
    let city = document.getElementById("city").value;
    if (city == "") {
        alert("Please enter city name");
        return;
    }
    try {
        let url = "https://geocoding-api.open-meteo.com/v1/search?name=" + city + "&count=1";
        let response = await fetch(url);
        let data = await response.json();
        if (!data.results || data.results.length == 0) {
            document.getElementById("result").innerHTML =
                "City not found";
            return;
        }
        let latitude = data.results[0].latitude;
        let longitude = data.results[0].longitude;
        let weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=" +
            latitude + "&longitude=" + longitude +
            "&current=temperature_2m,relative_humidity_2m";
        let weatherResponse = await fetch(weatherUrl);
        let weatherData = await weatherResponse.json();
        document.getElementById("result").innerHTML =
            "City: " + data.results[0].name +
            "<br>Temperature: " +
            weatherData.current.temperature_2m + " °C" +
            "<br>Humidity: " +
            weatherData.current.relative_humidity_2m + "%";
    }
    catch (error) {
        document.getElementById("result").innerHTML =
            "Something went wrong";

    }
}
