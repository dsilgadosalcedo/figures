import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface AbcBlocksIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface AbcBlocksIconProps extends HTMLAttributes<HTMLDivElement> {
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

const AbcBlocksIcon = forwardRef<AbcBlocksIconHandle, AbcBlocksIconProps>(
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
          viewBox="0 0 42.00 42.00"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 2.20 15.50 C 2.00 19.00 2.00 24.50 2.00 28.50 C 2.00 32.50 2.50 31.50 5.00 31.50 C 7.50 31.50 11.50 31.50 13.50 31.00 C 15.50 30.50 15.00 29.00 15.00 25.50 C 15.00 22.00 15.00 18.00 14.50 16.00 C 14.00 14.00 13.00 14.50 11.00 14.80 C 9.00 15.10 4.50 15.50 2.50 15.50" stroke="#99D5FF" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 6.50 27.50 L 8.00 19.50 L 9.50 27.50 M 7.00 24.50 L 9.50 24.50" stroke="#99D5FF" stroke-width="0.5" stroke-linecap="round" />

  
  <motion.path variants={pathVariants} d="M 14.20 11.50 C 14.00 15.00 14.00 20.50 14.00 24.50 C 14.00 28.50 14.50 27.50 17.00 27.50 C 19.50 27.50 23.50 27.50 25.50 27.00 C 27.50 26.50 27.00 25.00 27.00 21.50 C 27.00 18.00 27.00 14.00 26.50 12.00 C 26.00 10.00 25.00 10.50 23.00 10.80 C 21.00 11.10 16.50 11.50 14.50 11.50" stroke="#FFDAD6" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 18.50 23.50 L 18.50 15.50 L 21.00 15.50 C 22.00 15.50 22.50 16.50 22.00 17.50 C 21.50 18.50 20.00 18.80 19.00 19.00 C 20.50 19.00 22.50 19.50 22.50 20.50 C 22.50 21.50 21.50 22.50 20.50 23.00 C 19.50 23.50 18.50 23.50 18.50 23.50" stroke="#FFDAD6" stroke-width="0.5" stroke-linecap="round" />

  
  <motion.path variants={pathVariants} d="M 26.20 13.50 C 26.00 17.00 26.00 22.50 26.00 26.50 C 26.00 30.50 26.50 29.50 29.00 29.50 C 31.50 29.50 35.50 29.50 37.50 29.00 C 39.50 28.50 39.00 27.00 39.00 23.50 C 39.00 20.00 39.00 16.00 38.50 14.00 C 38.00 12.00 37.00 12.50 35.00 12.80 C 33.00 13.10 28.50 13.50 26.50 13.50" stroke="#6965DB" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 34.50 17.50 C 33.50 16.50 31.50 16.20 30.50 17.00 C 29.50 17.80 29.00 19.50 29.00 21.00 C 29.00 22.50 29.50 24.20 30.50 25.00 C 31.50 25.80 33.50 25.50 34.50 24.50" stroke="#6965DB" stroke-width="0.5" stroke-linecap="round" />

  
  <motion.path variants={pathVariants} d="M 2.50 15.50 L 4.00 13.50 L 16.00 13.50 L 14.50 15.50" stroke="#99D5FF" stroke-width="0.3" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 14.50 11.50 L 16.00 9.50 L 28.00 9.50 L 26.50 11.50" stroke="#FFDAD6" stroke-width="0.3" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 26.50 13.50 L 28.00 11.50 L 40.00 11.50 L 38.50 13.50" stroke="#6965DB" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

AbcBlocksIcon.displayName = "AbcBlocksIcon";
export { AbcBlocksIcon };
