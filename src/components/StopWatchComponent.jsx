import React, { useState, useEffect, useRef } from "react";

export default function StopWatchComponent (timer) {
    const [seconds, setSeconds] = useState(0);
    const[isRunning, setIsRunning] = useState(false);
    const intervalRef = useRef(null);

    const formatTime = (secs) => {
        const minutes = Math.floor(secs / 60);
        const remainingSeconds = secs % 60;
        return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
    }

    const handleStart = () => {
        if(!isRunning) {
            setIsRunning(true);
            intervalRef.current = setInterval(() => {
                setSeconds(prev => prev + 1);
            }, [1000]);
        }
        else {
            clearInterval(intervalRef.current);
            setIsRunning(false);
        }
    }

    const handleReset = () => {
        clearInterval(intervalRef.current);
        setIsRunning(false);
        setSeconds(0);
    }

    useEffect(() => {
        return () => clearInterval(intervalRef.current);
    }, []);

    return (
        <div>
            <p>Time: {formatTime(seconds)}</p>
            <button onClick={handleStart}>{isRunning ? "Stop" : "Start"}</button>
            <button onClick={handleReset}>Reset</button>
        </div>
    );
}