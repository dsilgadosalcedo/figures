import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface CalendarScheduleIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface CalendarScheduleIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
}

const pathVariants: Variants = {
  normal: { pathLength: 1, opacity: 1, pathOffset: 0 },
  animate: { 
    pathLength: [0, 1], 
    opacity: [0, 1], 
    transition: { 
      duration: 0.6, 
      ease: "easeInOut" 
    } 
  }
};

const containerVariants: Variants = {
  normal: {},
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const CalendarScheduleIcon = forwardRef<CalendarScheduleIconHandle, CalendarScheduleIconProps>(
  ({ onMouseEnter, onMouseLeave, className, size = 28, ...props }, ref) => {
    const controls = useAnimation();
    const isControlledRef = useRef(false);

    useImperativeHandle(ref, () => {
      isControlledRef.current = true;
      return {
        startAnimation: () => controls.start("animate"),
        stopAnimation: () => controls.start("normal"),
      };
    });

    const handleMouseEnter = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
      if (isControlledRef.current) { onMouseEnter?.(e); } else { controls.start("animate"); }
    }, [controls, onMouseEnter]);

    const handleMouseLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
      if (isControlledRef.current) { onMouseLeave?.(e); } else { controls.start("normal"); }
    }, [controls, onMouseLeave]);

    return (
      <div className={cn(className)} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} {...props}>
        <motion.svg
          animate={controls}
          width={size}
          height={size}
          viewBox="0 0 28.60 28.60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 3.30 4.50 C 7.00 4.20 15.50 4.00 20.00 4.20 C 24.50 4.40 26.00 4.80 26.30 6.00 C 26.60 7.20 26.50 17.50 26.30 21.50 C 26.10 25.50 25.70 25.50 24.00 25.80 C 22.30 26.10 10.00 26.00 6.00 25.80 C 2.00 25.60 2.70 25.20 3.00 23.50 C 3.30 21.80 3.30 12.00 3.50 7.50 C 3.70 3.00 3.50 4.20 4.00 4.50" stroke="#A2F1A6" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 3.00 9.00 C 6.50 8.50 15.00 8.20 19.50 8.20 C 24.00 8.20 25.50 8.50 26.00 9.00" stroke="#A2F1A6" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 7.50 4.50 L 7.50 2.50 M 14.50 4.50 L 14.50 2.50 M 21.50 4.50 L 21.50 2.50" stroke="#A2F1A6" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 5.50 10.50 L 7.00 10.50 M 9.00 10.50 L 10.50 10.50 M 12.50 10.50 L 14.00 10.50 M 16.00 10.50 L 17.50 10.50 M 19.50 10.50 L 21.00 10.50 M 23.00 10.50 L 24.50 10.50" stroke="#A2F1A6" stroke-width="0.3" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 6.00 13.00 C 6.30 12.80 6.50 13.00 6.30 13.20 M 9.00 13.00 C 9.30 12.80 9.50 13.00 9.30 13.20 M 12.50 13.00 C 12.80 12.80 13.00 13.00 12.80 13.20 M 16.00 13.00 C 16.30 12.80 16.50 13.00 16.30 13.20 M 19.50 13.00 C 19.80 12.80 20.00 13.00 19.80 13.20 M 23.00 13.00 C 23.30 12.80 23.50 13.00 23.30 13.20" stroke="#A2F1A6" stroke-width="0.4" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 6.00 16.00 C 6.30 15.80 6.50 16.00 6.30 16.20 M 9.00 16.00 C 9.30 15.80 9.50 16.00 9.30 16.20 M 12.50 16.00 C 12.80 15.80 13.00 16.00 12.80 16.20 M 16.00 16.00 C 16.30 15.80 16.50 16.00 16.30 16.20 M 19.50 16.00 C 19.80 15.80 20.00 16.00 19.80 16.20 M 23.00 16.00 C 23.30 15.80 23.50 16.00 23.30 16.20" stroke="#A2F1A6" stroke-width="0.4" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 6.00 19.00 C 6.30 18.80 6.50 19.00 6.30 19.20 M 9.00 19.00 C 9.30 18.80 9.50 19.00 9.30 19.20 M 12.50 19.00 C 12.80 18.80 13.00 19.00 12.80 19.20 M 16.00 19.00 C 16.30 18.80 16.50 19.00 16.30 19.20 M 19.50 19.00 C 19.80 18.80 20.00 19.00 19.80 19.20 M 23.00 19.00 C 23.30 18.80 23.50 19.00 23.30 19.20" stroke="#A2F1A6" stroke-width="0.4" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 6.00 22.00 C 6.30 21.80 6.50 22.00 6.30 22.20 M 9.00 22.00 C 9.30 21.80 9.50 22.00 9.30 22.20 M 12.50 22.00 C 12.80 21.80 13.00 22.00 12.80 22.20" stroke="#A2F1A6" stroke-width="0.4" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 15.00 18.00 C 15.50 17.50 17.00 17.20 17.50 18.00 C 18.00 18.80 17.50 20.00 16.50 20.20 C 15.50 20.40 14.50 19.50 14.70 18.50" stroke="#FFDAD6" stroke-width="0.5" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

CalendarScheduleIcon.displayName = "CalendarScheduleIcon";
export { CalendarScheduleIcon };
