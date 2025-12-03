const form = document.querySelector("form");
const searchInput = document.querySelector("#searchInput");
const row = document.querySelector(".row");

const apiKey = "2833d555dee3517850f7e12386dc9f3f";

const weatherColors = {
  Clear: "#FFB75E",        // warm gradient orange
  Clouds: "#7F8C8D",       // soft metallic grey
  Rain: "#00A8E8",         // cool rain blue
  Snow: "#DDEEFF",         // frosty blue-white
  Mist: "#BCC6CC",         // fog silver
  Thunderstorm: "#2C3E50", // storm dark blue
  Drizzle: "#74AFE7"       // gentle drizzle blue
};


form.addEventListener("submit", (e)=>{
    e.preventDefault();

    const city = searchInput.value;
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=tr`;

    fetch(url)
    .then(response=>response.json())
    .then((data)=>{
        console.log(data);

        const city = data.city.name;
        const country = data.city.country;

        const forecasts = data.list.filter((forecast)=>{
            return forecast.dt_txt.includes("12:00:00")
        })

        console.log(forecasts);

        row.innerHTML = "";

        forecasts.forEach((veri)=>{

            // ! Hava sıcaklığını yazdırmak için;
            const weatherTemp = Math.round(veri.main.temp);

            // ! Hava durumuna uygun icon getirmek için;
            const weatherIcon = veri.weather[0].icon;
            const weatherIconUrl = `https://openweathermap.org/img/wn/${weatherIcon}@2x.png`;

            // ! Hava durumunun açıklamasını almak için;
            const weatherDesc = (veri.weather[0].description)[0].toLocaleUpperCase("tr-TR") + (veri.weather[0].description).slice(1).toLocaleLowerCase("tr-TR");

            // ! Tarihi belirlemek için;
            console.log(veri.dt_txt);
            const date = new Date(veri.dt_txt);
            const weatherTime = date.toLocaleDateString("tr-TR",{
                year : "numeric",
                month : "long",
                day : "2-digit",
            });

            // ! Hava durumuna göre cardların arkaplan renkleri için;
            const weatherBackgroundColor = weatherColors[veri.weather[0].main];
            console.log(weatherBackgroundColor);

            row.innerHTML += `
            <div class="col-12 col-md-6 col-lg-4 mb-3">
                <div style="background-color : ${weatherBackgroundColor}" class="card rounded-5 shadow-lg">
                    <img src=${weatherIconUrl} class="card-img-top weather-icon" alt="...">
                    <div class="card-body">
                        <h5 class="card-title fs-1 fw-bold">${city},${country}</h5>
                        <p class="card-text fs-4 mb-0">${weatherTime}</p>
                        <p class="card-text fs-4 mb-0">${weatherTemp}°C</p>
                        <p class="card-text fs-4 mb-0">${weatherDesc}</p>
                    </div>
                </div>
            </div>
            `
        })
    })
    searchInput.value = "";
})