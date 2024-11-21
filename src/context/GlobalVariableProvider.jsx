
import React, { createContext,useEffect,useState } from 'react'
export const GlobalVariablecontext=createContext()
import PropTypes from 'prop-types';

const GlobalVariableProvider = ({children}) => {

  const initialHours = 1;
  const initialMinutes = 30;

  // Convert initial hours and minutes to total seconds
  const totalInitialSeconds = initialHours * 3600 + initialMinutes * 60;

  const [seconds, setSeconds] = useState(totalInitialSeconds);

  // Countdown effect
  useEffect(() => {
    if (seconds > 0) {
      const timer = setInterval(() => setSeconds((prev) => prev - 1), 1000);
      return () => clearInterval(timer); // Cleanup on unmount
    }
  }, [seconds]);

  // Convert seconds to hours, minutes, and seconds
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
    <GlobalVariablecontext.Provider value={{ hours, minutes, remainingSeconds}}>
       {children}
    </GlobalVariablecontext.Provider>
  )
}
//  proptype here
GlobalVariableProvider.prototype={}

export default GlobalVariableProvider