import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface CalculatorIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface CalculatorIconProps extends HTMLAttributes<HTMLDivElement> {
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

const CalculatorIcon = forwardRef<CalculatorIconHandle, CalculatorIconProps>(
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
          viewBox="0 0 22.00 22.00"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 5.00 2.00 L 17.00 2.00 C 18.00 2.00 19.00 3.00 19.00 4.00 L 19.00 18.00 C 19.00 19.00 18.00 20.00 17.00 20.00 L 5.00 20.00 C 4.00 20.00 3.00 19.00 3.00 18.00 L 3.00 4.00 C 3.00 3.00 4.00 2.00 5.00 2.00 Z" stroke="#6965DB" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 5.00 4.00 L 17.00 4.00 L 17.00 8.00 L 5.00 8.00 Z" stroke="#6965DB" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 14.00 6.00 L 16.00 6.00" stroke="#6965DB" stroke-width="0.5" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 5.00 11.00 L 7.00 11.00" stroke="#6965DB" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 10.00 11.00 L 12.00 11.00" stroke="#6965DB" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 15.00 11.00 L 17.00 11.00" stroke="#6965DB" stroke-width="0.5" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 5.00 14.00 L 7.00 14.00" stroke="#6965DB" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 10.00 14.00 L 12.00 14.00" stroke="#6965DB" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 15.00 14.00 L 17.00 14.00" stroke="#6965DB" stroke-width="0.5" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 5.00 17.00 L 7.00 17.00" stroke="#6965DB" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 10.00 17.00 L 12.00 17.00" stroke="#6965DB" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 15.00 17.00 L 17.00 17.00" stroke="#FFBC85" stroke-width="0.5" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

CalculatorIcon.displayName = "CalculatorIcon";
export { CalculatorIcon };
