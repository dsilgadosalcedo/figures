import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface SchoolBuildingIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface SchoolBuildingIconProps extends HTMLAttributes<HTMLDivElement> {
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

const SchoolBuildingIcon = forwardRef<SchoolBuildingIconHandle, SchoolBuildingIconProps>(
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
          viewBox="0 0 23.00 23.00"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 2.50 21.00 L 20.50 21.00" stroke="currentColor" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 4.50 21.00 L 4.50 11.00 L 11.50 6.00 L 18.50 11.00 L 18.50 21.00" stroke="#99D5FF" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 3.50 12.00 C 6.50 9.00 9.50 7.00 11.50 5.00 C 13.50 7.00 16.50 9.00 19.50 12.00" stroke="#99D5FF" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 11.50 5.00 L 11.50 2.00" stroke="#99D5FF" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 11.50 2.50 C 13.50 2.00 14.50 3.00 13.50 4.00 C 12.50 4.50 12.00 4.00 11.50 4.00" stroke="#FFDAD6" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 9.50 21.00 L 9.50 16.00 C 10.50 15.00 12.50 15.00 13.50 16.00 L 13.50 21.00" stroke="#99D5FF" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 11.50 15.50 L 11.50 21.00" stroke="#99D5FF" stroke-width="0.5" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 6.50 13.00 L 8.50 13.00 L 8.50 15.00 L 6.50 15.00 Z" stroke="#99D5FF" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 14.50 13.00 L 16.50 13.00 L 16.50 15.00 L 14.50 15.00 Z" stroke="#99D5FF" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 6.50 17.00 L 8.50 17.00 L 8.50 19.00 L 6.50 19.00 Z" stroke="#99D5FF" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 14.50 17.00 L 16.50 17.00 L 16.50 19.00 L 14.50 19.00 Z" stroke="#99D5FF" stroke-width="0.5" stroke-linecap="round" />
  
  
  <motion.path variants={pathVariants} d="M 11.50 12.00 C 12.50 12.00 12.50 10.00 11.50 10.00 C 10.50 10.00 10.50 12.00 11.50 12.00" stroke="#99D5FF" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 11.50 11.00 L 11.50 10.50" stroke="#99D5FF" stroke-width="0.3" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 11.50 11.00 L 12.00 11.00" stroke="#99D5FF" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

SchoolBuildingIcon.displayName = "SchoolBuildingIcon";
export { SchoolBuildingIcon };
