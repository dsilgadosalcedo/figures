import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface TrophyAwardIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface TrophyAwardIconProps extends HTMLAttributes<HTMLDivElement> {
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

const TrophyAwardIcon = forwardRef<TrophyAwardIconHandle, TrophyAwardIconProps>(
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
          viewBox="0 0 28.70 28.70"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 9.15 2.40 C 7.85 4.70 6.55 8.20 6.35 11.20 C 6.15 14.20 7.35 17.00 9.35 18.70 C 11.35 20.40 13.85 21.00 15.85 20.70 C 17.85 20.40 19.85 19.20 21.35 17.20 C 22.85 15.20 23.55 12.20 23.35 9.70 C 23.15 7.20 21.85 4.70 20.55 2.70" stroke="#FFDAD6" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 8.55 2.70 C 10.85 2.20 13.85 2.00 15.35 2.00 C 16.85 2.00 19.35 2.20 20.85 2.70" stroke="#FFDAD6" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 7.35 6.70 C 5.85 6.20 4.35 6.70 3.55 7.70 C 2.75 8.70 2.55 10.20 3.15 11.70 C 3.75 13.20 5.15 14.20 6.55 14.20 C 7.95 14.20 7.85 13.20 7.85 12.20" stroke="#FFDAD6" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 21.35 6.70 C 22.85 6.20 24.35 6.70 25.15 7.70 C 25.95 8.70 26.15 10.20 25.55 11.70 C 24.95 13.20 23.55 14.20 22.15 14.20 C 20.75 14.20 20.85 13.20 20.85 12.20" stroke="#FFDAD6" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 14.35 20.20 C 14.35 21.70 14.35 23.70 14.35 25.20" stroke="#FFDAD6" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 9.85 25.70 C 11.35 25.20 13.35 25.00 14.35 25.00 C 15.35 25.00 17.35 25.20 18.85 25.70" stroke="#FFDAD6" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 8.85 26.70 C 10.85 26.20 13.35 26.00 14.35 26.00 C 15.35 26.00 17.85 26.20 19.85 26.70" stroke="#FFDAD6" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 14.35 8.20 L 15.35 10.70 L 17.85 11.00 L 15.85 12.70 L 16.35 15.20 L 14.35 13.70 L 12.35 15.20 L 12.85 12.70 L 10.85 11.00 L 13.35 10.70 L 14.35 8.20" stroke="#FFDAD6" stroke-width="0.4" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 9.35 4.20 C 9.85 3.70 10.35 4.00 10.15 4.70 M 19.35 4.20 C 19.85 3.70 20.35 4.00 20.15 4.70" stroke="#FFDAD6" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

TrophyAwardIcon.displayName = "TrophyAwardIcon";
export { TrophyAwardIcon };
