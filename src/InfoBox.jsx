import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

import "./InfoBox.css";

export default function InfoBox({info}) {


    let HOT_URL = "https://images.unsplash.com/photo-1504370805625-d32c54b16100?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";

    let COLD_URL = "https://plus.unsplash.com/premium_photo-1671490808715-1135473e2ccb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y29sZHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";

    let RAIN_URL = "https://media.istockphoto.com/id/472784066/photo/monsoon-over-kolkata.webp?a=1&b=1&s=612x612&w=0&k=20&c=tBFS70k3IOnu9KTQpTvaX4YcYlAopW1McMzTh1IbQ-c=";




  return (
    <div className="InfoBox">
      <h1><u>WEATHER INFORMATION</u></h1>
      <div className="cardContainer">
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia sx={{ height: 140 }} 
        image={info.humidity > 80 
            ? RAIN_URL
            : info.temp > 15
            ? HOT_URL 
            : COLD_URL  
        }
         title="green iguana" />

        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {" "}
            {info.city}{" "}
          </Typography>

          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            <div>
              <p>Humidity : {info.humidity}%</p>
              <p>Temperature : {info.temp}&deg;C</p>
              <p>Max- Temperature : {info.tempMax}&deg;C</p>
              <p>Min- Temperature : {info.tempMin}&deg;C</p>
              <p>The weather can be described as <b>{info.weather}</b> and Feels Like {info.feelsLike}&deg;C</p>
            </div>
          </Typography>
        </CardContent>
      </Card>
      </div>
    </div>
  );
}
