import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { BsAlarmFill } from 'react-icons/bs';
import  "../app.css"

const Countdown = ({ date, hideButtons }) => {
  const [today, setToday] = useState(false); 
  // Parse the input date and set it to start from midnight
  const midnight = new Date(date);
  midnight.setHours(0, 0, 0, 0);

  // Calculate the target time (24 hours from midnight)
  const targetTime = midnight.getTime() + 24 * 60 * 60 * 1000;

  // State to track the time remaining
  const [timeLeft, setTimeLeft] = useState(targetTime - Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      const difference = targetTime - now;

      if (difference <= 0) {
        clearInterval(timer); // Stop the timer when the countdown ends
        setTimeLeft(0);
      } else {
        setTimeLeft(difference);
      }
    }, 1000);

    // Cleanup the interval on component unmount
    return () => clearInterval(timer);
  }, [targetTime]);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      const difference = new Date(date) - now;

      if (difference > 0) {
        clearInterval(timer); 
        setToday(false);
        hideButtons(true)
      } else if (difference <= 0) {
        setToday(true);
        hideButtons(false)
      }
    }, 1000);

    // Cleanup the interval on component unmount
    return () => clearInterval(timer);
  }, [date]);

  // Function to format the time left as HH:MM:SS
  const formatTime = (milliseconds) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };


    return (
       today != "undefinde" &&
        <section className='flex items-center justify-center bg-transparent text-white w-[40%] md:w-[25%] m-auto py-1.5 px-4 text-center'>
            <div className={`mr-2`} id='tic-tac'>
              <BsAlarmFill size="24px" color='white'/>
            </div>
            <h3 className='text-lg md:text-2xl font-bold'>
                {timeLeft > 0 ? formatTime(timeLeft) : "Time's up!"}
            </h3>
        </section>
    );
}

Countdown.propTypes = {
  date: PropTypes.string, 
  hideButtons: PropTypes.func
}

export default Countdown;