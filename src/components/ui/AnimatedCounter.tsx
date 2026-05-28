import React, { useEffect, useState } from 'react';
import { animate } from 'framer-motion';
import { formatINR } from '@/lib/utils';

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  isCurrency?: boolean;
  className?: string;
  prefix?: string;
  suffix?: string;
}

export function AnimatedCounter({ 
  value, 
  duration = 1.5, 
  isCurrency = true, 
  className = "",
  prefix = "",
  suffix = ""
}: AnimatedCounterProps) {
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration,
      ease: "easeOut",
      onUpdate(val) {
        setCurrentValue(val);
      }
    });

    return () => controls.stop();
  }, [value, duration]);

  if (isCurrency) {
    // Determine sign explicitly for exact match with UI conventions
    const isNegative = currentValue < 0;
    const absVal = Math.abs(currentValue);
    const signStr = isNegative ? "-" : (prefix === "+" && currentValue > 0 ? "+" : "");
    return <span className={className}>{signStr}{prefix !== "+" ? prefix : ""}{formatINR(absVal)}{suffix}</span>;
  }
  
  return <span className={className}>{prefix}{currentValue.toFixed(2)}{suffix}</span>;
}
