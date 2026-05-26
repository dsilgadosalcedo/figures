import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface MusicNoteIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface MusicNoteIconProps extends HTMLAttributes<HTMLDivElement> {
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

const MusicNoteIcon = forwardRef<MusicNoteIconHandle, MusicNoteIconProps>(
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
          viewBox="0 0 29.50 29.50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 15.10 3.00 C 15.30 6.50 15.60 13.00 15.60 17.50 C 15.60 22.00 15.30 24.00 15.10 24.50" stroke="#6965DB" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 10.60 23.50 C 11.60 22.50 13.10 22.30 14.30 23.00 C 15.50 23.70 15.90 25.00 15.30 26.00 C 14.70 27.00 13.10 27.50 11.60 27.30 C 10.10 27.10 9.30 26.00 9.60 25.00 C 9.90 24.00 10.90 23.30 11.60 23.50" stroke="#6965DB" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 17.60 20.50 C 18.60 19.50 20.10 19.30 21.30 20.00 C 22.50 20.70 22.90 22.00 22.30 23.00 C 21.70 24.00 20.10 24.50 18.60 24.30 C 17.10 24.10 16.30 23.00 16.60 22.00 C 16.90 21.00 17.90 20.30 18.60 20.50" stroke="#6965DB" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 15.10 3.00 C 17.10 2.50 20.10 2.00 22.10 2.50 C 22.10 5.50 22.10 9.50 22.10 12.50 C 22.10 15.50 22.10 17.50 22.10 21.00" stroke="#6965DB" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 15.10 5.00 C 17.10 4.50 20.10 4.00 22.10 4.50 M 15.10 7.50 C 17.10 7.00 20.10 6.50 22.10 7.00" stroke="#6965DB" stroke-width="0.4" stroke-linecap="round" />
  
  <motion.path variants={pathVariants} d="M 7.60 18.50 C 7.90 18.30 8.10 18.50 7.90 18.70 M 6.60 16.00 C 6.90 15.80 7.10 16.00 6.90 16.20 M 8.10 13.50 C 8.40 13.30 8.60 13.50 8.40 13.70" stroke="#6965DB" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

MusicNoteIcon.displayName = "MusicNoteIcon";
export { MusicNoteIcon };
