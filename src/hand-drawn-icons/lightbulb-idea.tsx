import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface LightbulbIdeaIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface LightbulbIdeaIconProps extends HTMLAttributes<HTMLDivElement> {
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

const LightbulbIdeaIcon = forwardRef<LightbulbIdeaIconHandle, LightbulbIdeaIconProps>(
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
          viewBox="0 0 38.00 38.00"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 19.20 4.00 C 16.80 5.00 14.20 6.80 12.50 9.00 C 10.80 11.20 9.80 14.00 9.80 16.60 C 9.80 19.20 11.00 21.60 12.80 23.30 C 14.60 25.00 15.50 26.30 15.80 28.00 C 16.10 29.70 16.00 30.60 16.20 30.80" stroke="#A2F1A6" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 18.80 4.30 C 21.20 5.00 23.80 6.80 25.50 9.00 C 27.20 11.20 28.20 14.00 28.20 16.60 C 28.20 19.20 27.00 21.60 25.20 23.30 C 23.40 25.00 22.50 26.30 22.20 28.00 C 21.90 29.70 22.00 30.60 21.80 30.80" stroke="#A2F1A6" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 16.00 31.00 C 16.00 31.60 16.50 32.30 17.50 32.80 C 18.50 33.30 20.00 33.60 21.00 33.30 C 22.00 33.00 22.50 32.30 22.20 31.30" stroke="#A2F1A6" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 16.50 32.80 C 16.80 33.60 17.80 34.30 18.80 34.60 C 19.80 34.90 21.00 34.80 21.80 34.30" stroke="#A2F1A6" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 17.20 34.30 C 17.50 35.00 18.20 35.60 19.00 35.80 C 19.80 36.00 20.80 35.80 21.20 35.30" stroke="#A2F1A6" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 17.50 28.30 C 18.00 26.60 18.20 24.30 19.00 22.80 C 19.80 21.30 20.50 24.30 20.50 26.60" stroke="#A2F1A6" stroke-width="0.4" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 19.00 2.00 L 19.20 3.80 M 13.50 3.30 L 15.20 5.30 M 24.50 3.30 L 22.80 5.30 M 9.00 8.80 L 11.20 10.00 M 29.00 8.80 L 26.80 10.00" stroke="#A2F1A6" stroke-width="0.4" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 11.00 5.30 C 11.20 5.00 11.50 4.80 11.80 5.00 M 26.50 5.00 C 26.80 4.80 27.00 5.00 27.20 5.30" stroke="#A2F1A6" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

LightbulbIdeaIcon.displayName = "LightbulbIdeaIcon";
export { LightbulbIdeaIcon };
