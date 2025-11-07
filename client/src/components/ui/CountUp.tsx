import { useState, useEffect } from "react";

interface CountUpProps {
  start?: number;
  end: number;
  duration?: number;
  triggerOnce?: boolean;
  shouldStart?: boolean;
}

const CountUp = ({
  start = 0,
  end,
  duration = 2000,
  triggerOnce = true,
  shouldStart = true,
}: CountUpProps) => {
  const [count, setCount] = useState(start);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    if (!shouldStart || (triggerOnce && hasTriggered)) return;
    
    let startTime: number;
    let animationFrameId: number;
    
    const handleCountUp = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      const currentCount = Math.floor(start + (end - start) * percentage);
      setCount(currentCount);
      
      if (percentage < 1) {
        animationFrameId = requestAnimationFrame(handleCountUp);
      } else {
        setHasTriggered(true);
      }
    };
    
    animationFrameId = requestAnimationFrame(handleCountUp);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [start, end, duration, triggerOnce, shouldStart, hasTriggered]);

  return <>{count}</>;
};

export default CountUp;
