const apiKey = "8778515c5f958c5431e982c21940a5cc";
const apiURL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox = document.querySelector('.search input')
const searchBtn = document.querySelector('.search button')
const weatherIcon = document.querySelector('.weather-icon')
const showData = document.querySelector('.weather')
const errorMsg = document.querySelector('.error')

async function findWeather(city) {
    const response = await fetch(apiURL + city + `&appid=${apiKey}`);
    var data = await response.json();
    // console.log(data)

    if (response.status == 404) {
        errorMsg.style.display = 'block'
        showData.style.display = 'none'
    }
    else {
        document.querySelector('.city').innerHTML = data.name;
        document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector('.humidity').innerHTML = data.main.humidity + "%";
        document.querySelector('.wind').innerHTML = data.wind.speed + " Km/h";

        if (data.weather[0].main == "Clouds") {
            weatherIcon.src = './images/clouds.png'
        }
        else if (data.weather[0].main == "Clear") {
            weatherIcon.src = './images/clear.jpeg'
        }
        else if (data.weather[0].main == "Rain") {
            weatherIcon.src = './images/rain.png'
        }
        else if (data.weather[0].main == "Drizzle") {
            weatherIcon.src = './images/drizzle.png'
        }
        else if (data.weather[0].main == "Mist") {
            weatherIcon.src = './images/mist.png'
        }

        showData.style.display = 'block'
    }

}

searchBtn.addEventListener('click', () => {
    findWeather(searchBox.value)
})