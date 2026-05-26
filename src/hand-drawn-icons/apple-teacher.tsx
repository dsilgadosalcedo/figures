import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface AppleTeacherIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface AppleTeacherIconProps extends HTMLAttributes<HTMLDivElement> {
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

const AppleTeacherIcon = forwardRef<AppleTeacherIconHandle, AppleTeacherIconProps>(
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
          viewBox="0 0 28.40 28.40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 13.95 6.40 C 11.55 7.00 8.95 8.70 7.25 10.70 C 5.55 12.70 4.55 15.20 4.75 17.70 C 4.95 20.20 6.25 22.40 8.25 24.00 C 10.25 25.60 12.75 26.40 14.75 26.20 C 16.75 26.00 18.55 24.70 20.25 23.00 C 21.95 21.30 23.25 18.70 23.55 16.20 C 23.85 13.70 22.95 11.00 21.25 9.20 C 19.55 7.40 16.55 6.20 14.25 6.20" stroke="#FFDAD6" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 12.25 7.20 C 12.75 7.70 13.55 8.20 13.75 8.00 C 13.95 7.80 14.25 7.00 15.25 7.00" stroke="#FFDAD6" stroke-width="0.5" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 13.75 6.70 C 13.95 5.40 14.25 4.00 14.55 3.20 C 14.85 2.40 15.25 2.20 14.95 2.00" stroke="#A2F1A6" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 14.75 2.70 C 15.75 2.20 17.25 2.00 18.55 2.40 C 19.85 2.80 20.25 3.70 19.75 4.40 C 19.25 5.10 17.75 5.20 16.25 4.70 C 14.75 4.20 14.25 3.20 14.75 2.70" stroke="#A2F1A6" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 14.95 3.00 C 16.25 3.40 17.75 3.70 18.95 3.40" stroke="#A2F1A6" stroke-width="0.3" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 9.75 12.70 C 10.25 11.70 11.25 10.70 12.25 10.20" stroke="#FFDAD6" stroke-width="0.3" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 13.75 7.70 C 13.75 11.20 13.75 16.20 13.75 21.20 C 13.75 26.20 13.75 24.70 13.75 24.20" stroke="#FFDAD6" stroke-width="0.2" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

AppleTeacherIcon.displayName = "AppleTeacherIcon";
export { AppleTeacherIcon };
