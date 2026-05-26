import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface ClipboardChecklistIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ClipboardChecklistIconProps extends HTMLAttributes<HTMLDivElement> {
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

const ClipboardChecklistIcon = forwardRef<ClipboardChecklistIconHandle, ClipboardChecklistIconProps>(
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
          viewBox="0 0 34.10 34.10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 8.05 5.50 C 10.75 5.20 18.25 5.00 22.75 5.20 C 27.25 5.40 27.75 5.80 28.05 7.00 C 28.35 8.20 28.25 20.50 28.05 26.00 C 27.85 31.50 27.45 31.50 25.75 31.80 C 24.05 32.10 13.75 32.00 9.75 31.80 C 5.75 31.60 6.45 31.20 6.75 29.50 C 7.05 27.80 7.05 15.50 7.25 9.50 C 7.45 3.50 7.75 5.20 8.25 5.50" stroke="#FFBC85" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 12.75 5.50 C 13.05 4.20 13.75 3.00 14.75 2.50 C 15.75 2.00 17.25 2.00 18.25 2.50 C 19.25 3.00 19.75 4.00 20.05 5.00" stroke="#FFBC85" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 11.25 5.50 C 11.45 6.50 11.75 7.20 13.25 7.50 C 14.75 7.80 18.25 7.80 19.75 7.50 C 21.25 7.20 21.45 6.50 21.75 5.50" stroke="#FFBC85" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 10.75 11.50 L 11.75 12.50 L 13.75 10.50" stroke="#A2F1A6" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 15.75 11.50 C 17.25 11.20 20.25 11.00 24.25 11.50" stroke="#FFBC85" stroke-width="0.3" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 10.75 15.50 L 11.75 16.50 L 13.75 14.50" stroke="#A2F1A6" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 15.75 15.50 C 17.25 15.20 20.25 15.00 24.25 15.50" stroke="#FFBC85" stroke-width="0.3" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 10.75 19.00 L 13.75 19.00 L 13.75 22.00 L 10.75 22.00 L 10.75 19.00" stroke="#FFBC85" stroke-width="0.4" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 15.75 20.50 C 17.25 20.20 20.25 20.00 24.25 20.50" stroke="#FFBC85" stroke-width="0.3" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 10.75 24.00 L 13.75 24.00 L 13.75 27.00 L 10.75 27.00 L 10.75 24.00" stroke="#FFBC85" stroke-width="0.4" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 15.75 25.50 C 17.25 25.20 19.75 25.00 22.25 25.50" stroke="#FFBC85" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

ClipboardChecklistIcon.displayName = "ClipboardChecklistIcon";
export { ClipboardChecklistIcon };
