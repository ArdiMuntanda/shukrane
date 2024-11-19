import React, { useState, useEffect } from "react";
import { GiAlarmClock } from "react-icons/gi";


const Countdown = ({ initialHours, initialMinutes }) => {
  // Convert initial hours and minutes to total seconds
  const totalInitialSeconds = initialHours * 3600 + initialMinutes * 60;

  const [seconds, setSeconds] = useState(totalInitialSeconds);

  useEffect(() => {
    if (seconds > 0) {
      const timer = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);

      // Cleanup the interval on component unmount
      return () => clearInterval(timer);
    }
  }, [seconds]);

  // Convert remaining seconds to hours, minutes, and seconds
  const formatTime = () => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return {
      hours: hrs.toString().padStart(2, "0"),
      minutes: mins.toString().padStart(2, "0"),
      seconds: secs.toString().padStart(2, "0"),
    };
  };

  const { hours, minutes, seconds: remainingSeconds } = formatTime();

  return (
    <div className="grid items-start justify-center" >
      <h1 className="px-16 bg-black py-4 text-white flex gap-2 items-center">
        <span className="text-4xl">

        <GiAlarmClock/>
        </span>
        <span className="text-2xl font-semibold">
        {hours}:{minutes}
        </span>
     
      </h1>
      {seconds === 0 && <h2>Time's up!</h2>}
    </div>
  );
};

export default Countdown;
