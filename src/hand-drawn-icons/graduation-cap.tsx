import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface GraduationCapIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface GraduationCapIconProps extends HTMLAttributes<HTMLDivElement> {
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

const GraduationCapIcon = forwardRef<GraduationCapIconHandle, GraduationCapIconProps>(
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
          viewBox="0 0 41.00 41.00"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 20.70 7.35 C 16.30 9.45 10.00 12.25 6.00 14.35 C 2.00 16.45 4.70 17.15 8.50 18.65 C 12.30 20.15 17.00 21.95 20.50 22.95 C 24.00 23.95 27.70 22.35 31.50 20.65 C 35.30 18.95 39.00 16.65 35.30 14.65 C 31.60 12.65 25.00 9.35 21.00 7.65" stroke="#6965DB" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 9.00 17.95 C 9.30 20.35 10.00 23.65 11.70 25.95 C 13.40 28.25 16.00 29.95 19.00 30.65 C 22.00 31.35 25.30 30.95 27.70 29.65 C 30.10 28.35 31.70 25.95 32.30 23.35 C 32.90 20.75 32.50 18.65 32.00 17.15" stroke="#6965DB" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 35.00 14.95 C 35.30 17.65 35.70 21.95 35.50 24.65 C 35.30 27.35 34.70 29.65 34.00 31.15" stroke="#6965DB" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 34.30 30.35 C 33.70 31.15 33.00 32.35 33.30 32.95 C 33.60 33.55 34.70 33.65 35.50 33.35 C 36.30 33.05 36.70 31.95 36.30 31.15 C 35.90 30.35 34.70 29.95 34.00 30.35" stroke="#6965DB" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 13.00 15.35 C 15.50 16.15 18.50 17.35 20.50 18.15 M 20.50 18.15 C 23.00 17.15 26.00 15.95 28.50 15.15 M 14.50 13.65 C 17.00 14.65 19.00 15.65 20.50 16.35 M 20.50 16.35 C 22.50 15.35 25.00 14.15 27.00 13.35" stroke="#6965DB" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

GraduationCapIcon.displayName = "GraduationCapIcon";
export { GraduationCapIcon };
