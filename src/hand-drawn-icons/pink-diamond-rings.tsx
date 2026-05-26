import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface PinkDiamondRingsIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface PinkDiamondRingsIconProps extends HTMLAttributes<HTMLDivElement> {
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

const PinkDiamondRingsIcon = forwardRef<PinkDiamondRingsIconHandle, PinkDiamondRingsIconProps>(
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
          viewBox="0 0 42.20 42.20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 36.72 23.62 C 35.91 22.98 33.64 20.75 31.93 20.06 C 30.23 19.36 28.05 19.26 26.48 19.42 C 24.90 19.59 23.69 20.00 22.50 21.03 C 21.30 22.06 19.89 23.94 19.33 25.62 C 18.76 27.29 18.64 29.43 19.10 31.06 C 19.56 32.70 20.80 34.11 22.10 35.45 C 23.39 36.78 25.11 38.45 26.88 39.09 C 28.66 39.74 30.83 39.88 32.72 39.30 C 34.61 38.73 37.03 37.01 38.23 35.64 C 39.43 34.28 40.20 33.11 39.93 31.12 C 39.65 29.12 37.09 24.87 36.58 23.66" stroke="#FFDAD6" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 33.33 26.59 C 32.67 26.08 30.78 23.78 29.47 23.39 C 28.16 23.00 26.34 23.68 25.48 24.24 C 24.61 24.80 24.69 25.75 24.29 26.75 C 23.90 27.74 22.99 29.19 23.10 30.21 C 23.20 31.23 23.99 32.00 24.93 32.88 C 25.87 33.76 27.45 35.17 28.75 35.49 C 30.06 35.81 31.62 35.53 32.74 34.82 C 33.86 34.12 35.34 32.63 35.48 31.24 C 35.62 29.85 33.93 27.30 33.57 26.50" stroke="#FFDAD6" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 20.03 6.84 C 19.24 6.24 16.98 3.77 15.22 3.05 C 13.46 2.32 11.03 2.35 9.48 2.50 C 7.93 2.65 7.07 2.91 5.91 3.95 C 4.76 4.99 3.13 7.06 2.56 8.74 C 2.00 10.42 2.08 12.35 2.53 14.03 C 2.98 15.70 4.06 17.47 5.29 18.78 C 6.52 20.10 8.09 21.35 9.89 21.93 C 11.68 22.50 14.13 22.77 16.04 22.22 C 17.94 21.67 20.16 19.97 21.31 18.63 C 22.47 17.29 23.19 16.17 22.96 14.19 C 22.73 12.22 20.45 8.06 19.94 6.81" stroke="#FFDAD6" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

PinkDiamondRingsIcon.displayName = "PinkDiamondRingsIcon";
export { PinkDiamondRingsIcon };
