import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface StackOfBooksIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface StackOfBooksIconProps extends HTMLAttributes<HTMLDivElement> {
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

const StackOfBooksIcon = forwardRef<StackOfBooksIconHandle, StackOfBooksIconProps>(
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
<motion.path variants={pathVariants} d="M 2.00 14.50 L 18.00 14.50 L 20.00 12.50 L 4.00 12.50 Z" stroke="#FFBC85" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 2.00 14.50 L 2.00 17.50 L 18.00 17.50 L 18.00 14.50" stroke="#FFBC85" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 18.00 17.50 L 20.00 15.50 L 20.00 12.50" stroke="#FFBC85" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 2.00 16.00 L 18.00 16.00" stroke="#FFBC85" stroke-width="0.3" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 3.00 10.50 L 17.00 10.50 L 19.00 8.50 L 5.00 8.50 Z" stroke="#A2F1A6" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 3.00 10.50 L 3.00 12.50 L 17.00 12.50 L 17.00 10.50" stroke="#A2F1A6" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 17.00 12.50 L 19.00 10.50 L 19.00 8.50" stroke="#A2F1A6" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 3.00 11.50 L 17.00 11.50" stroke="#A2F1A6" stroke-width="0.3" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 4.00 6.50 L 16.00 6.50 L 18.00 4.50 L 6.00 4.50 Z" stroke="#99D5FF" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 4.00 6.50 L 4.00 8.50 L 16.00 8.50 L 16.00 6.50" stroke="#99D5FF" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 16.00 8.50 L 18.00 6.50 L 18.00 4.50" stroke="#99D5FF" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 4.00 7.50 L 16.00 7.50" stroke="#99D5FF" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

StackOfBooksIcon.displayName = "StackOfBooksIcon";
export { StackOfBooksIcon };
