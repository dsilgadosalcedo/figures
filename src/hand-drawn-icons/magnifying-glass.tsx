import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface MagnifyingGlassIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface MagnifyingGlassIconProps extends HTMLAttributes<HTMLDivElement> {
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

const MagnifyingGlassIcon = forwardRef<MagnifyingGlassIconHandle, MagnifyingGlassIconProps>(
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
          viewBox="0 0 24.00 24.00"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 9.00 2.50 C 13.00 2.50 16.00 5.50 16.00 9.50 C 16.00 13.50 13.00 16.50 9.00 16.50 C 5.00 16.50 2.00 13.50 2.00 9.50 C 2.00 5.50 5.00 2.50 9.00 2.50 Z" stroke="#FFDAD6" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 5.00 7.50 C 6.00 5.50 8.00 4.50 10.00 4.50" stroke="#FFDAD6" stroke-width="0.5" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 14.00 14.50 L 20.00 20.50" stroke="#FFDAD6" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 15.00 13.50 L 21.00 19.50" stroke="#FFDAD6" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 20.00 20.50 C 21.00 21.50 22.00 20.50 21.00 19.50" stroke="#FFDAD6" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 14.00 14.50 C 13.00 13.50 14.00 12.50 15.00 13.50" stroke="#FFDAD6" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 16.00 17.50 L 18.00 15.50" stroke="#FFDAD6" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 17.00 18.50 L 19.00 16.50" stroke="#FFDAD6" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 18.00 19.50 L 20.00 17.50" stroke="#FFDAD6" stroke-width="0.5" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

MagnifyingGlassIcon.displayName = "MagnifyingGlassIcon";
export { MagnifyingGlassIcon };
