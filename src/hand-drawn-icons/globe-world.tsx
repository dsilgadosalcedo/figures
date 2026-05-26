import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface GlobeWorldIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface GlobeWorldIconProps extends HTMLAttributes<HTMLDivElement> {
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

const GlobeWorldIcon = forwardRef<GlobeWorldIconHandle, GlobeWorldIconProps>(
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
          viewBox="0 0 33.80 33.80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 17.40 2.80 C 13.70 3.30 10.20 5.00 7.70 7.30 C 5.20 9.60 3.70 12.80 3.40 15.80 C 3.10 18.80 4.20 21.80 6.20 24.00 C 8.20 26.20 11.20 27.80 14.20 28.30 C 17.20 28.80 20.70 28.30 23.20 26.80 C 25.70 25.30 27.70 22.80 29.00 20.00 C 30.30 17.20 30.70 13.80 30.20 11.00 C 29.70 8.20 28.20 5.60 26.00 4.00 C 23.80 2.40 20.70 2.00 17.70 2.30" stroke="#99D5FF" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 17.20 2.80 C 15.20 6.80 13.70 11.80 13.70 15.80 C 13.70 19.80 15.20 23.80 17.20 27.30" stroke="#99D5FF" stroke-width="0.4" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 17.20 2.80 C 19.20 6.80 20.70 11.80 20.70 15.80 C 20.70 19.80 19.20 23.80 17.20 27.30" stroke="#99D5FF" stroke-width="0.4" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 5.20 9.80 C 8.70 8.80 12.70 8.30 17.20 8.30 C 21.70 8.30 25.70 8.80 29.20 9.80" stroke="#99D5FF" stroke-width="0.3" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 4.00 15.30 C 8.20 14.30 12.20 13.80 17.20 13.80 C 22.20 13.80 26.20 14.30 30.40 15.30" stroke="#99D5FF" stroke-width="0.3" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 5.20 20.80 C 8.70 19.80 12.70 19.30 17.20 19.30 C 21.70 19.30 25.70 19.80 29.20 20.80" stroke="#99D5FF" stroke-width="0.3" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 17.20 27.30 C 17.20 28.80 17.20 30.30 17.20 31.30" stroke="#99D5FF" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 12.20 31.80 C 14.20 31.30 16.20 31.00 17.20 31.00 C 18.20 31.00 20.20 31.30 22.20 31.80" stroke="#99D5FF" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 11.70 11.30 C 12.70 10.80 14.20 10.60 15.20 11.30 C 16.20 12.00 15.70 13.30 14.70 13.80 C 13.70 14.30 12.20 13.80 11.70 12.80 C 11.20 11.80 11.40 11.30 11.70 11.30" stroke="#99D5FF" stroke-width="0.3" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 18.70 16.30 C 19.70 15.80 21.20 16.00 22.20 16.80 C 23.20 17.60 23.20 18.80 22.20 19.60 C 21.20 20.40 19.20 20.30 18.40 19.30 C 17.60 18.30 18.20 16.80 18.70 16.30" stroke="#99D5FF" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

GlobeWorldIcon.displayName = "GlobeWorldIcon";
export { GlobeWorldIcon };
