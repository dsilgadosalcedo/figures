import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface SchoolBellIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface SchoolBellIconProps extends HTMLAttributes<HTMLDivElement> {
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

const SchoolBellIcon = forwardRef<SchoolBellIconHandle, SchoolBellIconProps>(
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
          viewBox="0 0 34.80 34.80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 17.75 5.20 C 16.05 6.00 13.75 7.80 12.05 10.20 C 10.35 12.60 9.35 15.80 9.05 18.50 C 8.75 21.20 9.35 23.80 10.75 25.50 C 12.15 27.20 14.35 28.20 16.55 28.50 C 18.75 28.80 21.05 28.50 23.05 27.50 C 25.05 26.50 26.35 24.50 26.75 22.20 C 27.15 19.90 26.75 16.80 25.75 14.20 C 24.75 11.60 23.05 9.00 21.35 7.20 C 19.65 5.40 18.05 5.00 17.35 5.20" stroke="#FFDAD6" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 16.05 5.50 C 16.35 4.20 17.05 3.00 17.55 2.50 C 18.05 2.00 18.55 2.20 19.05 2.80 C 19.55 3.40 19.75 4.50 19.35 5.20" stroke="#FFDAD6" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 16.75 28.00 C 17.05 29.00 17.35 30.20 17.55 31.00 C 17.75 31.80 18.05 32.20 17.55 32.50 C 17.05 32.80 16.05 32.50 15.75 31.80 C 15.45 31.10 16.05 30.00 16.35 29.20" stroke="#FFDAD6" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 7.55 16.50 C 6.75 17.50 6.35 19.00 6.55 20.50 M 27.05 16.00 C 28.05 17.20 28.55 19.00 28.35 20.80" stroke="#FFDAD6" stroke-width="0.4" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 5.75 14.50 C 4.55 16.00 4.05 18.50 4.35 20.80 M 29.05 14.00 C 30.35 16.00 30.75 18.50 30.35 21.00" stroke="#FFDAD6" stroke-width="0.3" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 12.55 12.50 C 14.05 11.50 16.05 11.00 17.55 11.20 M 17.55 11.20 C 19.35 11.00 21.05 11.50 22.55 12.50 M 11.75 17.00 C 13.55 16.00 16.05 15.50 17.55 15.80 C 19.05 16.10 21.05 16.20 23.35 17.50" stroke="#FFDAD6" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

SchoolBellIcon.displayName = "SchoolBellIcon";
export { SchoolBellIcon };
