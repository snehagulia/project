async function fetchWeather () {
    const city = document.getElementById("input").value.trim();
    const apiKey = "5f56d525d1619d0a2cd2eac4ce55588e";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        if (city === "") {
            alert("please enter city name")
            return;
        }
            try {
        const response = await fetch(url)
        const json = await response.json()
        console.log(json);
        if (json.cod === "404") {
            document.getElementById("weather_info").innerHTML = `
            <p> city not found ❌ </p> `;
            return;
        }

        document.getElementById("weather_info").innerHTML = `
        <h2> ${json.name} </h2>
        <p> 🌡️ temperature : ${json.main.temp} </p>
        <p> 💧 Humidity : ${json.main.humidity} % </p>
        <p> 🤒 feels like : ${json.main.feels_like} </p>
         `
    } catch (error) {
        console.log(error);
        
    }
}