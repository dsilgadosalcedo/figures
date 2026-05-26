import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface OpenBookIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface OpenBookIconProps extends HTMLAttributes<HTMLDivElement> {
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

const OpenBookIcon = forwardRef<OpenBookIconHandle, OpenBookIconProps>(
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
          viewBox="0 0 46.40 46.40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 23.40 8.60 C 19.70 9.10 14.40 9.80 11.00 10.80 C 7.60 11.80 5.30 13.10 3.80 15.10 C 2.30 17.10 2.00 19.80 2.40 22.50 C 2.80 25.20 3.70 28.30 5.20 30.80 C 6.70 33.30 9.00 35.40 11.70 36.50 C 14.40 37.60 18.30 37.80 23.00 37.80" stroke="#99D5FF" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 23.00 8.60 C 26.70 9.10 32.00 9.80 35.40 10.80 C 38.80 11.80 41.10 13.10 42.60 15.10 C 44.10 17.10 44.40 19.80 44.00 22.50 C 43.60 25.20 42.70 28.30 41.20 30.80 C 39.70 33.30 37.40 35.40 34.70 36.50 C 32.00 37.60 28.10 37.80 23.40 37.80" stroke="#99D5FF" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 23.20 8.30 L 23.20 38.10" stroke="#99D5FF" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 7.70 16.80 C 9.40 16.40 14.00 15.80 19.70 16.50 M 7.00 20.50 C 9.00 20.00 14.30 19.40 20.00 20.10 M 6.40 24.30 C 8.70 23.70 14.60 23.10 20.20 23.80 M 7.20 27.80 C 9.20 27.30 14.20 26.80 19.70 27.50" stroke="#99D5FF" stroke-width="0.3" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 26.70 16.50 C 29.40 16.10 33.00 15.80 38.70 16.80 M 26.40 20.10 C 29.30 19.60 32.70 19.30 39.00 20.30 M 26.70 23.80 C 29.20 23.30 32.40 23.00 38.20 24.10 M 27.00 27.50 C 29.40 27.00 32.20 26.70 37.70 27.80" stroke="#99D5FF" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

OpenBookIcon.displayName = "OpenBookIcon";
export { OpenBookIcon };
