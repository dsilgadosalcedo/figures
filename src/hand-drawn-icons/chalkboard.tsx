import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface ChalkboardIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ChalkboardIconProps extends HTMLAttributes<HTMLDivElement> {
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

const ChalkboardIcon = forwardRef<ChalkboardIconHandle, ChalkboardIconProps>(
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
          viewBox="0 0 43.00 43.00"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 4.20 6.05 C 11.50 5.75 24.80 5.45 32.50 5.75 C 40.20 6.05 39.50 6.25 39.80 7.75 C 40.10 9.25 40.00 18.75 39.50 25.25 C 39.00 31.75 38.50 32.05 36.00 32.25 C 33.50 32.45 18.80 32.45 10.50 32.25 C 2.20 32.05 3.00 31.75 3.20 29.75 C 3.40 27.75 3.50 16.25 3.80 10.75 C 4.10 5.25 4.50 5.75 5.00 6.05" stroke="currentColor" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 2.80 31.75 C 8.50 32.05 24.00 32.25 32.50 32.25 C 41.00 32.25 40.50 32.45 40.20 33.05 C 39.90 33.65 39.00 34.25 36.50 34.45 C 34.00 34.65 18.00 34.75 10.00 34.45 C 2.00 34.15 2.20 33.75 2.50 33.05 C 2.80 32.35 3.50 31.75 3.80 31.75" stroke="currentColor" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 30.50 32.75 C 31.00 32.45 32.50 32.25 33.80 32.45 C 35.10 32.65 35.50 33.05 35.20 33.45 C 34.90 33.85 33.50 34.05 32.20 34.05 C 30.90 34.05 30.00 33.45 30.20 33.05" stroke="#99D5FF" stroke-width="0.5" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 8.50 11.75 C 9.50 11.45 11.00 12.75 12.00 13.75 C 13.00 14.75 13.50 15.25 12.50 15.75 C 11.50 16.25 9.50 16.45 8.80 15.75" stroke="#99D5FF" stroke-width="0.4" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 14.50 13.75 L 18.50 13.75 M 16.50 11.75 L 16.50 15.75" stroke="#99D5FF" stroke-width="0.4" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 20.50 11.75 C 21.50 11.45 23.00 12.75 23.50 13.75 C 24.00 14.75 23.50 15.75 22.50 16.25 C 21.50 16.75 20.00 16.25 19.80 15.25" stroke="#99D5FF" stroke-width="0.4" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 25.50 13.25 L 30.00 13.25" stroke="#99D5FF" stroke-width="0.4" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 31.50 11.45 C 32.50 11.75 34.00 12.45 34.50 13.75 C 35.00 15.05 34.00 16.25 32.50 16.45 C 31.00 16.65 30.00 15.75 30.00 14.75" stroke="#99D5FF" stroke-width="0.4" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 8.00 20.75 C 10.50 20.25 15.00 20.05 20.50 20.45 M 8.50 23.75 C 11.00 23.25 16.50 23.05 23.00 23.45 M 9.00 26.75 C 11.50 26.25 15.80 26.05 19.00 26.45" stroke="#A2F1A6" stroke-width="0.3" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 6.50 34.25 L 5.00 37.75 M 35.50 34.25 L 37.00 37.75" stroke="currentColor" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

ChalkboardIcon.displayName = "ChalkboardIcon";
export { ChalkboardIcon };
