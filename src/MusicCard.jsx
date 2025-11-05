import { useRef, useState, useEffect } from "react";
import music1 from "./music/swami.mp3";
import swamiimg from "./images/swami.jpg";

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";

export default function Music() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  // Play or pause the audio
  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Update slider as music plays
  useEffect(() => {
    const audio = audioRef.current;

    const updateProgress = () => {
      setProgress(audio.currentTime);
      console.log(audio.currentTime/60);
    };

    const setAudioDuration = () => {
      setDuration(audio.duration);
      //console.log(audio.duration/60);
    };

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("loadedmetadata", setAudioDuration);

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
      audio.removeEventListener("loadedmetadata", setAudioDuration);
    };
  }, []);

  // Seek audio when slider changes
  const handleSliderChange = (event, newValue) => {
    audioRef.current.currentTime = newValue;
    setProgress(newValue);
  };

  return (
    <div className="InfoBox">
      <h1>
        <u style={{ color:"purple" }}> श्री स्वामी समर्थ तारकमंत्र</u>
      </h1>
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia sx={{ height: 140 }} image={swamiimg} title="swami" />
          <CardContent>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              <div style={{ textAlign: "center", marginTop: "20px" }}>
                <h2 >स्वामी समर्थ</h2>
                <p>अशक्य हि शक्य करतील स्वामी</p>
              </div>

              <Box sx={{ width: 300, margin: "20px auto" }}>
                <Slider
                  value={progress}
                  max={duration}
                  onChange={handleSliderChange}
                  color="secondary"
                />
              </Box>

              <button onClick={togglePlay}>
                {isPlaying ? "⏸" : "▶"}
              </button>

              <audio ref={audioRef}>
                <source src={music1} type="audio/mp3" />
              </audio>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
