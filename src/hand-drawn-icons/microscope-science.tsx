import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface MicroscopeScienceIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface MicroscopeScienceIconProps extends HTMLAttributes<HTMLDivElement> {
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

const MicroscopeScienceIcon = forwardRef<MicroscopeScienceIconHandle, MicroscopeScienceIconProps>(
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
          viewBox="0 0 38.20 38.20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 19.60 2.70 C 20.10 2.20 21.10 2.00 22.10 2.20 C 23.10 2.40 23.80 3.00 24.10 3.70 C 24.40 4.40 24.10 5.20 23.40 5.70 C 22.70 6.20 21.60 6.40 20.80 6.00" stroke="#6965DB" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 21.10 5.70 C 19.60 8.70 17.10 14.20 15.60 18.70 C 14.10 23.20 13.60 26.20 13.80 27.70" stroke="#6965DB" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 23.10 6.20 C 21.60 9.20 19.10 14.70 17.60 19.20 C 16.10 23.70 15.60 26.70 15.80 28.20" stroke="#6965DB" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 13.10 27.20 C 12.60 27.70 12.40 28.70 12.60 29.70 C 12.80 30.70 13.60 31.40 14.60 31.70 C 15.60 32.00 16.80 31.70 17.40 31.00 C 18.00 30.30 17.80 29.20 17.10 28.40 C 16.40 27.60 15.10 27.20 14.10 27.20" stroke="#6965DB" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 10.60 31.70 C 12.10 31.20 14.60 31.00 17.10 31.20 C 19.60 31.40 22.10 31.70 23.10 32.20" stroke="#6965DB" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 10.60 32.70 C 12.10 32.20 14.60 32.00 17.10 32.20 C 19.60 32.40 22.10 32.70 23.10 33.20" stroke="#6965DB" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 22.10 18.20 C 23.10 18.70 24.40 19.70 25.10 21.20 C 25.80 22.70 26.10 24.70 25.80 26.70 C 25.50 28.70 24.60 30.70 23.60 32.20 C 22.60 33.70 21.10 34.70 19.60 35.00" stroke="#6965DB" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 11.60 34.70 C 13.60 34.20 16.60 34.00 19.60 34.20 C 22.60 34.40 25.60 34.70 27.60 35.20" stroke="#6965DB" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 12.60 35.70 C 14.60 35.20 17.10 35.00 19.60 35.20 C 22.10 35.40 24.60 35.70 26.60 36.20" stroke="#6965DB" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 24.60 24.20 C 25.10 23.70 26.10 23.70 26.60 24.20 C 27.10 24.70 27.10 25.70 26.60 26.20 C 26.10 26.70 25.10 26.70 24.60 26.20 C 24.10 25.70 24.10 24.70 24.60 24.20" stroke="#6965DB" stroke-width="0.5" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 18.10 13.20 C 18.60 12.70 19.10 12.70 19.10 13.20 M 16.60 17.20 C 17.10 16.70 17.60 16.70 17.60 17.20" stroke="#6965DB" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

MicroscopeScienceIcon.displayName = "MicroscopeScienceIcon";
export { MicroscopeScienceIcon };
