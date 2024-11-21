import React, { useState, useEffect } from "react";
import { GiAlarmClock } from "react-icons/gi";
import { useGlobalVariable } from "../hooks/useGlobalVariable";

const Countdown = () => {
  const { hours, minutes, remainingSeconds }=useGlobalVariable()

  return (
    <div className="grid items-start justify-center">
    <h1 className="px-16 bg-black py-2 text-white flex gap-2 items-center">
      <span className="text-4xl">⏰</span>
      <span className="text-2xl font-semibold">
        {hours}:{minutes}:{remainingSeconds}
      </span>
    </h1>
    {remainingSeconds === "00" && <h2>Time's up!</h2>}
  </div>
  );
};

export default Countdown;
