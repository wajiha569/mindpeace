import React, {useState, useEffect, useRef, useCallback} from 'react';import Tasks from "./Tasks";
export default function Timer({duration,
  currentTask,
  setTodaysFocus,
  todaysFocus,
  //completedTasks,
  //setCompletedTasks,
  //streak,
  //setStreak
  }){
  
 // fix the todays focus time state
  // the state is not being updated after the timer runs out
    const [time, setTime] = useState(duration);
    const [isRunning, setIsRunning] = useState(false);
    const [started, setStarted] = useState(false);
    const intervalRef = useRef(null);

    function startTimer(){
      setIsRunning((prev) => prev = !prev);
      setStarted(true);
      console.log(isRunning);
    }
    function pause(){
      setIsRunning(prev => prev = !prev);
    }
    function reset(){
      setTime(duration);
      setStarted(false);
    }

    const handleTimerEnd = useCallback(() => {
    console.log("Timer completed");
    // Add focus duration in minutes
    setTodaysFocus(prev => {
      const newTotalMinutes = prev + (duration / 60000);
      console.log("Adding:", duration / 60000, "New total (min):", newTotalMinutes);
      return newTotalMinutes;
    });

    // reset timer states properly
    setStarted(false);
    setIsRunning(false);
    setTime(duration);
    localStorage.setItem("todaysFocus",todaysFocus);
  }, [duration, setTodaysFocus, todaysFocus]);

    useEffect(() => {
      if (isRunning) {
        intervalRef.current = setInterval(() => {
          setTime(prev => {
            if (prev <= 0) {
              clearInterval(intervalRef.current);
              setIsRunning(false);
              handleTimerEnd();
              return 0;
            }
            return prev - 1000;
          });
        }, 1000);
      }
      return () => clearInterval(intervalRef.current);
    }, [isRunning, handleTimerEnd]);


    const getFormattedTime = (milliseconds ) => {
      const totalSeconds = Math.floor(milliseconds / 1000);
      const totalMinutes = Math.floor(totalSeconds / 60);

      const minutes = totalMinutes % 60;
      const seconds = totalSeconds % 60;

      return `${minutes} : ${seconds}`
    }
  return (
    <>
        <div className="timer">
          <h2>Focus Timer</h2>
          <div className="circle">
          <div className="time">{getFormattedTime(time)}</div>

          </div>
          <div className="timer-controls">
            {!started && <button className="btn" onClick={startTimer}>Start</button>}
            {started && <button className="btn" onClick={pause} >{isRunning === true ? "Pause" : "Resume"}</button>}
            <button className="work-on" onClick={reset}>Reset</button>
          </div>
        </div>

        <div className="session-info">
          <h3>Current Task</h3>
          <p className="current-task">{currentTask}</p>
        </div>
    </>
    
  );
}