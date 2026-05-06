import React, { useState, useEffect, useRef } from 'react';
import { useInView } from '../../hooks/useInView';

interface CountUpProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

const CountUp: React.FC<CountUpProps> = ({
  end,
  duration = 2.5,
  suffix = '',
  prefix = '',
  className = '',
}) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  useEffect(() => {
    if (!inView) return;

    const startTime = Date.now();
    const startValue = 0;

    const updateCount = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);

      // Easing function for smooth animation
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const newCount = Math.floor(startValue + (end - startValue) * easeOut);

      countRef.current = newCount;
      setCount(newCount);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };

    const animationId = requestAnimationFrame(updateCount);

    return () => cancelAnimationFrame(animationId);
  }, [inView, end, duration]);

  return (
    <div ref={ref} className={className}>
      {prefix}
      {count}
      {suffix}
    </div>
  );
};

export default CountUp;
