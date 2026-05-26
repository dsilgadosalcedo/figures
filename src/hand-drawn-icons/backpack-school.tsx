import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface BackpackSchoolIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface BackpackSchoolIconProps extends HTMLAttributes<HTMLDivElement> {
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

const BackpackSchoolIcon = forwardRef<BackpackSchoolIconHandle, BackpackSchoolIconProps>(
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
          viewBox="0 0 36.30 36.30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 12.75 5.30 C 10.45 6.00 8.15 7.80 6.95 10.30 C 5.75 12.80 5.45 16.30 5.75 19.80 C 6.05 23.30 7.15 26.80 8.95 29.30 C 10.75 31.80 13.45 33.30 16.45 33.80 C 19.45 34.30 22.75 33.80 25.15 32.30 C 27.55 30.80 29.45 27.80 30.15 24.80 C 30.85 21.80 30.45 17.80 29.75 14.80 C 29.05 11.80 27.75 9.30 25.75 7.30 C 23.75 5.30 20.95 4.80 18.45 4.80 C 15.95 4.80 13.45 5.30 12.45 5.80" stroke="#FFBC85" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 14.95 5.30 C 15.45 3.80 16.45 2.60 17.45 2.30 C 18.45 2.00 19.45 2.30 20.45 3.00 C 21.45 3.70 21.45 4.80 20.95 5.30" stroke="#FFBC85" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 11.95 18.80 C 12.45 21.30 13.45 24.80 14.95 26.80 C 16.45 28.80 18.45 29.30 20.45 28.80 C 22.45 28.30 23.95 26.30 24.45 24.30 C 24.95 22.30 24.45 19.80 23.95 18.30" stroke="#FFBC85" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 11.95 18.80 C 14.45 18.30 17.95 18.00 20.95 18.00 C 23.95 18.00 24.45 18.30 23.95 18.30" stroke="#FFBC85" stroke-width="0.5" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 14.45 18.80 C 15.95 18.60 18.45 18.30 20.45 18.60 C 22.45 18.90 23.45 19.30 23.45 19.60" stroke="#FFBC85" stroke-width="0.3" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 17.45 18.80 L 17.45 20.30" stroke="#FFBC85" stroke-width="0.4" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 11.45 7.80 C 10.45 9.80 9.45 13.80 8.95 17.80 C 8.45 21.80 8.45 25.80 8.95 28.30" stroke="#FFBC85" stroke-width="0.4" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 24.45 7.80 C 25.45 9.80 26.45 13.80 26.95 17.80 C 27.45 21.80 27.45 25.80 26.95 28.30" stroke="#FFBC85" stroke-width="0.4" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 13.45 9.80 C 15.45 9.30 17.95 9.00 20.45 9.30 C 22.95 9.60 24.45 10.30 23.95 10.30" stroke="#FFBC85" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

BackpackSchoolIcon.displayName = "BackpackSchoolIcon";
export { BackpackSchoolIcon };
