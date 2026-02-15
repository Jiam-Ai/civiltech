
import React, { useState, useEffect, useRef } from 'react';

interface Stat {
  label: string;
  value: number;
  suffix: string;
  sub: string;
  decimals?: number;
}

const statsData: Stat[] = [
  { label: 'Completed Projects', value: 250, suffix: '+', sub: 'Structural Excellence' },
  { label: 'Field Engineers', value: 45, suffix: '+', sub: 'Certified Specialists' },
  { label: 'Developed Area', value: 1.2, suffix: 'M', sub: 'Total Square Feet', decimals: 1 },
  { label: 'Client Trust', value: 100, suffix: '%', sub: 'Project Reliability' }
];

const StatItem: React.FC<{ stat: Stat }> = ({ stat }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const startTime = performance.now();
          const duration = 2000; // 2 seconds

          const animate = (currentTime: number) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            // Ease-out cubic for a smooth, engineering-grade finish
            const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
            const currentCount = stat.value * easeOut(progress);

            setDisplayValue(currentCount);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setDisplayValue(stat.value);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [stat.value]);

  return (
    <div 
      ref={elementRef}
      className="relative group overflow-hidden rounded-[2rem] p-8 md:p-10 border border-[#ea580c]/20 bg-[#ea580c]/10 backdrop-blur-xl shadow-2xl transition-all duration-700 hover:border-[#ea580c]/40 hover:-translate-y-2"
    >
      {/* Subtle Inner Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
      
      <div className="relative z-10">
        <div className="text-4xl md:text-5xl font-[900] text-white mb-2 tracking-tighter drop-shadow-md">
          {stat.decimals ? displayValue.toFixed(stat.decimals) : Math.floor(displayValue)}
          {stat.suffix}
        </div>
        <div className="text-[#ea580c] font-black text-[10px] md:text-xs uppercase tracking-[0.3em] mb-1">
          {stat.label}
        </div>
        <div className="text-slate-400 text-[10px] md:text-xs font-semibold">
          {stat.sub}
        </div>
      </div>

      {/* Hover Decoration */}
      <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-[#ea580c]/10 blur-3xl rounded-full group-hover:bg-[#ea580c]/20 transition-all duration-700"></div>
    </div>
  );
};

const Stats: React.FC = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
      {statsData.map((stat, idx) => (
        <StatItem key={idx} stat={stat} />
      ))}
    </div>
  );
};

export default Stats;
