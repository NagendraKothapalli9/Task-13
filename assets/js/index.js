getWeather();
async function getWeather(){
const city = document.getElementById("textInput").value;
const apiKey = "cd1b7617d6665e4198d4cbcdc82ef433"
const spinner = document.querySelector(".spinner-wrapper")
if(!city){
    document.getElementById("searchResult").innerHTML = `<p style="margin-top: 200px; font-size:25px; color:red;">Please Enter City Name</p>`;
    return
}
spinner.style.display = 'block';
const weatherUrl =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
try{
const response = await fetch(weatherUrl)
const data = await response.json();
console.log(data)
console.log(response)

const iconCode = data.weather[0].icon
const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`
 document.getElementById("searchResult").innerHTML = ` <div class="box d-grid justify-content-center">
                <img src="${iconUrl}" alt="${data.weather[0].description}" height="100px" class="mb-0  mx-auto">
                <span  class="fs-2 mt-0 pt-0 text-center mb-2 text-white">${data.name}</span>
           </div>
           <div class="row gap-3 d-flex justify-content-center">
           <div class="col-lg-5 col-sm-12">
           <div class="card bg-info border-0 ">
           <div class="box mb-3  ms-lg-5 pt-3 ms-3">
                <img src="./assets/images/temp.svg" alt="">
                <span  class="ms-lg-3">Temperature:<span class=" text-danger pt-5 fst-italic"> ${data.main.temp} &#176;C</span></span>
           </div>
           </div>
           </div>
           <div class="col-lg-5 col-sm-12">
           <div class="card bg-info pt-3 border-0">
           <div class="box mb-3 ms-lg-5  ms-3">
                <img src="./assets/images/wind.svg" alt="">
                <span class="ms-lg-3">Wind Speed: ${data.wind.speed} m/s</span>
           </div>
           </div>
           </div>
           <div class="col-lg-5 col-sm-12">
           <div class="card bg-info pt-3 border-0">
           <div class="box mb-3 ms-lg-5  ms-3">
                <img  src="${iconUrl}" alt="" height="25px">
                <span  class="ms-lg-3">Weather: ${data.weather[0].description}</span>
           </div>
           </div>
           </div>
           <div class="col-lg-5 col-sm-12">
           <div class="card bg-info pt-3 border-0">
           <div class="box mb-3 ms-lg-5  ms-3">
                <img src="./assets/images/humidity.svg" alt="">
                <span  class="ms-lg-3">Humidity: ${data.main.humidity} g/m<sup>3</sup></span>
           </div>
           </div>
           </div> 
           <div class="col-lg-5 col-sm-12">
           <div class="card bg-info pt-3 border-0">
           <div class="box mb-3 ms-lg-5  ms-3">
                <img src="./assets/images/sunrise.svg" alt="" height="25px">
                <span  class="ms-lg-3">Sunrise: ${data.sys.sunrise}</span>
           </div>
           </div>
           </div> 
           <div class="col-lg-5 col-sm-12 ">
           <div class="card bg-info pt-3 border-0">
           <div class="box mb-3 ms-lg-5  ms-3">
                <img src="./assets/images/sunset.svg" alt="">
                <span  class="ms-lg-3">Sunset: ${data.sys.sunset}</span>
           </div>
           </div>
           </div>
            <div class="col-lg-5 col-sm-12">
           <div class="card bg-info pt-3 border-0">
           <div class="box mb-3 ms-lg-5  ms-3">
                <img src="./assets/images/visibility.svg" alt="">
                <span  class="ms-lg-3">Visibility: ${data.visibility}</span>
           </div>
           </div>
           </div> 
            <div class="col-lg-5 col-sm-12">
           <div class="card bg-info pt-3 border-0">
           <div class="box mb-3 ms-lg-5  ms-3">
                <img src="./assets/images/timezone.svg" alt="">
                <span  class="ms-lg-3">Timezone: ${data.timezone}</span>
           </div>
           </div>
           </div> 
           </div>`;

           
}
catch(error){
    document.getElementById("searchResult").innerHTML = `<p style="margin-top: 200px; font-size:25px; color:red;">Invalid City Name</p>`;
   
};
spinner.style.display = 'none';
}