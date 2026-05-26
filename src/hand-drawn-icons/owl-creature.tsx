import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface OwlCreatureIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface OwlCreatureIconProps extends HTMLAttributes<HTMLDivElement> {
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

const OwlCreatureIcon = forwardRef<OwlCreatureIconHandle, OwlCreatureIconProps>(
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
          viewBox="0 0 61.75 61.75"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 41.56 50.38 C 43.16 51.60 49.76 57.95 51.16 57.69 C 52.56 57.43 51.64 49.95 49.98 48.80 C 48.31 47.65 42.71 50.52 41.17 50.80" stroke="#FFBC85" stroke-linecap="round" stroke-dasharray="6 8" />
  <motion.path variants={pathVariants} d="M 45.36 18.71 C 47.39 18.85 49.61 19.60 51.40 20.62 C 53.20 21.65 54.87 23.27 56.11 24.85 C 57.36 26.42 58.30 28.18 58.87 30.09 C 59.45 32.01 59.75 34.36 59.57 36.36 C 59.38 38.35 58.68 40.29 57.74 42.06 C 56.80 43.82 55.53 45.65 53.93 46.97 C 52.33 48.29 50.19 49.25 48.15 50.00 C 46.12 50.74 43.90 51.42 41.72 51.45 C 39.55 51.48 37.11 50.91 35.10 50.17 C 33.09 49.42 31.15 48.38 29.66 46.96 C 28.16 45.54 26.98 43.51 26.12 41.64 C 25.27 39.77 24.69 37.66 24.53 35.76 C 24.37 33.85 24.59 32.02 25.14 30.20 C 25.70 28.38 26.62 26.48 27.86 24.85 C 29.11 23.21 30.79 21.43 32.63 20.38 C 34.48 19.33 35.90 18.55 38.93 18.55 C 41.95 18.54 48.21 19.54 50.79 20.35 C 53.37 21.16 54.62 23.23 54.41 23.42" stroke="#FFBC85" stroke-linecap="round" stroke-dasharray="6 8" />
  <motion.path variants={pathVariants} d="M 7.38 44.55 C 7.03 46.08 4.45 53.34 5.73 54.12 C 7.01 54.89 14.82 50.71 15.07 49.20 C 15.32 47.70 8.56 45.88 7.24 45.09" stroke="#FFBC85" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 6.25 21.45 C 7.30 19.78 9.34 18.08 11.23 16.99 C 13.13 15.90 15.45 15.35 17.63 14.90 C 19.81 14.45 22.18 14.19 24.30 14.30 C 26.42 14.41 28.31 14.75 30.34 15.53 C 32.36 16.32 34.74 17.74 36.45 19.02 C 38.15 20.30 39.50 21.56 40.58 23.22 C 41.66 24.88 42.56 27.00 42.91 28.98 C 43.25 30.96 43.03 33.11 42.63 35.11 C 42.23 37.10 41.58 39.19 40.52 40.93 C 39.47 42.67 37.88 44.17 36.30 45.53 C 34.72 46.88 32.99 48.29 31.05 49.07 C 29.10 49.85 26.80 50.08 24.62 50.21 C 22.46 50.33 20.24 50.23 18.02 49.82 C 15.80 49.42 13.21 48.82 11.30 47.78 C 9.40 46.75 7.88 45.13 6.60 43.60 C 5.31 42.07 4.37 40.48 3.61 38.60 C 2.86 36.71 2.13 34.33 2.06 32.28 C 2.00 30.22 2.20 28.41 3.23 26.28 C 4.26 24.14 7.05 20.87 8.24 19.47" stroke="#FFBC85" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 24.88 39.97 C 24.24 40.26 21.93 41.83 20.68 41.57 C 19.43 41.32 17.96 38.98 17.38 38.44 M 24.25 39.17 C 23.65 39.42 22.00 41.43 20.89 41.24 C 19.78 41.04 18.23 38.55 17.57 37.99" stroke="#FFBC85" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 14.50 12.54 C 14.03 11.86 12.30 9.50 11.89 8.84 M 17.56 12.57 C 17.45 11.12 16.97 5.18 16.89 3.80 M 21.73 11.61 C 22.29 10.57 23.89 6.70 24.40 5.77" stroke="#FFBC85" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

OwlCreatureIcon.displayName = "OwlCreatureIcon";
export { OwlCreatureIcon };
