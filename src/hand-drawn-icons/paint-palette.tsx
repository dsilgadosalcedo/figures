import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface PaintPaletteIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface PaintPaletteIconProps extends HTMLAttributes<HTMLDivElement> {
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

const PaintPaletteIcon = forwardRef<PaintPaletteIconHandle, PaintPaletteIconProps>(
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
          viewBox="0 0 23.00 23.00"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 5.00 16.50 C 2.00 12.50 3.00 6.50 9.00 4.50 C 15.00 2.50 21.00 8.50 19.00 14.50 C 18.00 17.50 14.00 20.50 10.00 20.50 C 7.00 20.50 6.00 18.50 5.00 16.50 Z" stroke="currentColor" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 9.00 16.50 C 8.00 15.50 10.00 14.50 11.00 15.50 C 12.00 16.50 10.00 17.50 9.00 16.50" stroke="currentColor" stroke-linecap="round" />
  
  
  
  <motion.path variants={pathVariants} d="M 8.00 7.50 C 7.50 7.00 8.50 6.50 9.00 7.00 C 9.50 7.50 8.50 8.00 8.00 7.50" stroke="#FFDAD6" stroke-width="2" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 13.00 6.50 C 12.50 6.00 13.50 5.50 14.00 6.00 C 14.50 6.50 13.50 7.00 13.00 6.50" stroke="#99D5FF" stroke-width="2" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 16.00 10.50 C 15.50 10.00 16.50 9.50 17.00 10.00 C 17.50 10.50 16.50 11.00 16.00 10.50" stroke="#A2F1A6" stroke-width="2" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 15.00 14.50 C 14.50 14.00 15.50 13.50 16.00 14.00 C 16.50 14.50 15.50 15.00 15.00 14.50" stroke="#FFBC85" stroke-width="2" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 5.00 11.50 C 4.50 11.00 5.50 10.50 6.00 11.00 C 6.50 11.50 5.50 12.00 5.00 11.50" stroke="#6965DB" stroke-width="2" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

PaintPaletteIcon.displayName = "PaintPaletteIcon";
export { PaintPaletteIcon };
