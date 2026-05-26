import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface BlueBlobEggIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface BlueBlobEggIconProps extends HTMLAttributes<HTMLDivElement> {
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

const BlueBlobEggIcon = forwardRef<BlueBlobEggIconHandle, BlueBlobEggIconProps>(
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
          viewBox="0 0 39.33 39.33"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} fill-rule="evenodd" clip-rule="evenodd" d="M 30.94 15.69 L 32.28 20.85 L 32.00 28.99 L 31.92 33.50 L 31.14 34.84 L 30.17 36.29 L 29.17 36.69 L 27.55 36.87 L 24.92 36.04 L 20.39 34.10 L 17.32 32.51 L 13.84 30.73 L 8.82 27.84 L 7.16 26.36 L 6.12 24.91 L 5.78 23.81 L 6.17 22.80 L 6.83 21.70 L 8.23 20.27 L 15.04 13.43 L 17.46 12.44 L 19.12 11.26 L 22.02 10.93 L 24.14 11.29 L 31.45 15.61" fill="none" />
  <motion.path variants={pathVariants} d="M 31.57 15.70 C 31.75 17.01 32.77 19.96 32.28 23.50 C 31.80 27.04 32.99 36.53 28.68 36.93 C 24.37 37.33 8.93 29.46 6.37 25.90 C 3.79 22.34 10.68 18.01 13.23 15.57 C 15.80 13.13 18.67 11.23 21.68 11.25 C 24.70 11.26 29.78 14.93 31.36 15.68" stroke="#99D5FF" stroke-linecap="round" />
  <motion.path variants={pathVariants} fill-rule="evenodd" clip-rule="evenodd" d="M 30.51 2.25" fill="none" />
  <motion.path variants={pathVariants} d="M 35.20 7.56 C 35.53 8.51 35.35 9.85 35.12 10.85 C 34.90 11.85 34.48 12.79 33.85 13.53 C 33.21 14.27 32.23 14.89 31.32 15.29 C 30.42 15.70 29.39 15.97 28.38 15.96 C 27.36 15.94 26.20 15.67 25.21 15.20 C 24.23 14.74 23.21 13.93 22.50 13.17 C 21.78 12.40 21.18 11.57 20.93 10.60 C 20.69 9.64 20.80 8.39 21.03 7.39 C 21.25 6.39 21.61 5.40 22.25 4.59 C 22.89 3.79 23.94 3.02 24.91 2.59 C 25.88 2.16 27.02 2.00 28.07 2.01 C 29.12 2.02 30.32 2.20 31.23 2.64 C 32.15 3.09 32.98 3.67 33.61 4.67 C 34.23 5.67 34.79 7.83 34.99 8.65 C 35.20 9.48 34.91 9.66 34.81 9.62" stroke="#99D5FF" stroke-linecap="round" />
  <motion.line variants={pathVariants} x1="18.48" y1="12.72" x2="18.69" y2="20.52" stroke="#99D5FF" stroke-linecap="round" />
  <motion.line variants={pathVariants} x1="16.09" y1="14.52" x2="16.23" y2="20.42" stroke="#99D5FF" stroke-linecap="round" />
  <motion.line variants={pathVariants} x1="13.80" y1="17.12" x2="15.04" y2="23.82" stroke="#99D5FF" stroke-linecap="round" />
  <motion.line variants={pathVariants} x1="11.38" y1="18.82" x2="12.84" y2="25.82" stroke="#99D5FF" stroke-linecap="round" />
  <motion.line variants={pathVariants} x1="9.02" y1="21.42" x2="11.04" y2="27.12" stroke="#99D5FF" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

BlueBlobEggIcon.displayName = "BlueBlobEggIcon";
export { BlueBlobEggIcon };
