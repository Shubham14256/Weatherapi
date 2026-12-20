const Cityname = document.getElementById("UserInput");
const searchButton = document.getElementById("Button");

const headingCity = document.getElementById("cname");
const headingtemp = document.getElementById("ctemp");
const headingHumidity = document.getElementById("chumidity");
const headingWindSpeed = document.getElementById("cws");
const errorbox = document.getElementById("errorMessage");
const weatherbox = document.getElementById("displayweather");


   
const fetchweather = async(query) => {

    searchButton.disabled = true;
    

    const url = `https://api.weatherapi.com/v1/current.json?key=37596d3c4e294050a3360756262710&q=${encodeURIComponent(query)}&aqi=yes`;
    try{
    const result = await fetch(url);
  

    console.log(result);

    if (!result.ok) {
    throw new Error("Something went wrong");
    }



    const data = await result.json()
    console.log(data);

    
    const city = data.location.name;
    const temp = data.current.temp_c;
    const humidity = data.current.humidity;
    const WindSpeed = data.current.wind_kph;


    //save in localstorage last searchh city 
    localStorage.setItem("lastCity", city);
      
  

    console.log(city);
    console.log(temp);
    console.log(humidity);
    console.log(WindSpeed);

    headingCity.textContent = "City : " + city ;
    headingtemp.textContent = "Temperature : " + temp + "°C";
    headingHumidity.textContent = "Humidity : " + humidity + "%";
    headingWindSpeed.textContent = "WindSpeed : " + WindSpeed + "km/h";


    weatherbox.style.display = "block";


    }catch(error){
       return errorbox.textContent = "Enter Valid Information";
        

    }finally{
         searchButton.disabled = false;
    }


};
 


   
searchButton.addEventListener("click" , () =>{
   
    const UserCity = Cityname.value.trim();   //remove extra spaces
    errorbox.textContent = "";
    weatherbox.style.display = "none";

    if(UserCity ===""){
        return errorbox.textContent = "Enter Valid Information";

    }

    console.log(UserCity);
    fetchweather(UserCity);


});


const lastCity = localStorage.getItem("lastCity"); //both are different key "" and variable have not ""

if(lastCity){
    Cityname.value = lastCity;
}

//navvigating location 

const getlocation = (position)=>{   //autosend to browser position is a object 

   console.log(position);


   const lat = position.coords.latitude;
   const lon = position.coords.longitude;

   const coordinates = `${lat},${lon}`;

   
   fetchweather(coordinates);

}

//failure call back 
const locationError = (error) => {
    console.log(error.message);
};


if(navigator.geolocation){
   navigator.geolocation.getCurrentPosition(
    getlocation,
    locationError
);
}else{
    console.log("Location Not Supported")
}


