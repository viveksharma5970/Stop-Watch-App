import { useEffect, useRef, useState } from 'react';
import { Button } from '@mui/material';
import './App.css';

function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  const start = () => {
    if (!isRunning) {
      setIsRunning(true);
      intervalRef.current = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    }
  };

  const pause = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
  };

  const reset = () => {
    pause();
    setSeconds(0);
  };

  const formatTime = (totalSeconds) => {
    const hour = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const minute = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const second = String(totalSeconds % 60).padStart(2, '0');
    return `${hour}:${minute}:${second}`;
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <div className="min-h-screen  flex items-center justify-center text-center px-4">
  <div className="bg-gray-950 border border-amber-300/40 rounded-2xl p-10 max-w-xl w-full">
    <h1 className="text-6xl mb-4 font-extrabold text-amber-300 tracking-wide drop-shadow">
      🕒 Stop Watch
    </h1>

    <p className="text-lg text-gray-300 mb-6 italic">“Make every second count.”</p>

    <p className="text-8xl font-mono text-amber-200 drop-shadow-md">
      {formatTime(seconds)}
    </p>

    <div className="flex justify-center gap-6 mt-8">
      <Button
        variant="contained"
        color="success"
        onClick={start}
        sx={{ fontWeight: 'bold', px: 4, py: 1 }}
      >
        Start
      </Button>
      <Button
        variant="contained"
        color="warning"
        onClick={pause}
        sx={{ fontWeight: 'bold', px: 4, py: 1 }}
      >
        Pause
      </Button>
      <Button
        variant="contained"
        color="error"
        onClick={reset}
        sx={{ fontWeight: 'bold', px: 4, py: 1 }}
      >
        Reset
      </Button>
    </div>
  </div>
</div>

  );
}

export default App;
