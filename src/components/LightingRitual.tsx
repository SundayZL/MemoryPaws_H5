import { useState, useEffect } from 'react';
import { storage } from '../utils/storage';
import './LightingRitual.css';

export default function LightingRitual() {
  const ritualData = storage.getData().ritualData;
  const [isLit, setIsLit] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);

  useEffect(() => {
    if (ritualData.lightingEndTime) {
      const now = Date.now();
      const remaining = Math.max(0, ritualData.lightingEndTime - now);
      
      if (remaining > 0) {
        setIsLit(true);
        setTimeRemaining(remaining);
        
        const timer = setInterval(() => {
          const newRemaining = Math.max(0, ritualData.lightingEndTime! - Date.now());
          setTimeRemaining(newRemaining);
          
          if (newRemaining === 0) {
            setIsLit(false);
            clearInterval(timer);
          }
        }, 1000);
        
        return () => clearInterval(timer);
      } else {
        setIsLit(false);
      }
    }
  }, [ritualData.lightingEndTime]);

  const handleLightClick = () => {
    if (isLit) {
      return; // 已经点亮，不做处理
    }

    // 点亮香薰/蜡烛
    const endTime = Date.now() + 60 * 60 * 1000; // 1小时
    storage.updateRitualData({
      lightingCount: ritualData.lightingCount + 1,
      lightingEndTime: endTime,
    });
    
    setIsLit(true);
    setTimeRemaining(60 * 60 * 1000);
    
    // 触觉反馈
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
  };

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="lighting-ritual">
      <div 
        className={`candle ${isLit ? 'lit' : ''}`}
        onClick={handleLightClick}
      >
        <div className="candle-body">
          <div className="candle-wick"></div>
          {isLit && (
            <>
              <div className="flame"></div>
              <div className="glow"></div>
            </>
          )}
        </div>
      </div>
      {isLit && timeRemaining > 0 && (
        <div className="lighting-timer">
          {formatTime(timeRemaining)}
        </div>
      )}
    </div>
  );
}

