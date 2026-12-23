import readline from 'readline';
import axios from 'axios';
import dotenv from 'dotenv'

const read = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

dotenv.config()

const apiKey = process.env.API_KEY;

const getWeather = async (lati, long) => {
    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lati}&lon=${long}&appid=${apiKey}&units=metric`;

    const response = await axios.get(weatherUrl);

    // console.log(response.data);
    const data = response.data;

    console.log("\n------ WEATHER REPORT ------");
    console.log("City:", data.name);
    console.log("Temperature:", data.main.temp, "°C");
    console.log("Feels Like:", data.main.feels_like, "°C");
    console.log("Weather:", data.weather[0].description);
    console.log("Humidity:", data.main.humidity, "%");
    console.log("Wind Speed:", data.wind.speed, "m/s");
    console.log("Pressure:", data.main.pressure, "hPa");
    console.log("----------------------------");
}

const getLangLong = async (city) => {
    const latiLongUrl = `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`
    const response = await axios.get(latiLongUrl)
    const lati = response.data[0].lat;
    const long = response.data[0].lon;
    getWeather(lati, long);
}

const main = () => {
    console.log("Welcome to weather app")
    read.question("Enter the city: ", getLangLong);

}

main()