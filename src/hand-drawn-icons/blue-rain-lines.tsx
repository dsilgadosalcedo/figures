import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface BlueRainLinesIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface BlueRainLinesIconProps extends HTMLAttributes<HTMLDivElement> {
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

const BlueRainLinesIcon = forwardRef<BlueRainLinesIconHandle, BlueRainLinesIconProps>(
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
          viewBox="0 0 30.44 30.44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 28.04 14.51 C 26.21 13.09 23.73 11.36 19.93 6.88 M 27.06 14.28 C 24.61 11.61 22.53 8.78 20.70 6.42 M 4.63 8.29 C 3.24 9.82 3.02 12.36 2.77 14.46 C 2.53 16.56 2.38 19.01 3.16 20.89 C 3.95 22.77 5.80 24.51 7.50 25.74 C 9.21 26.97 11.17 28.07 13.40 28.25 C 15.63 28.44 18.77 27.73 20.87 26.86 C 22.98 25.99 24.88 24.67 26.02 23.02 C 27.16 21.36 27.52 18.95 27.71 16.93 C 27.91 14.91 28.06 12.78 27.18 10.91 C 26.29 9.03 24.22 7.07 22.39 5.71 C 20.57 4.35 18.23 2.97 16.23 2.77 C 14.23 2.57 12.62 2.00 10.40 4.50 C 8.18 6.99 3.27 14.10 2.91 17.74 C 2.55 21.39 8.11 26.46 8.24 26.37" stroke="#99D5FF" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 28.04 14.51 C 26.21 13.09 23.73 11.36 19.93 6.88 M 25.33 21.90 C 19.62 14.59 13.31 8.66 11.85 5.38 M 26.28 21.94 C 22.01 16.30 17.01 10.40 11.39 4.74 M 25.10 22.74 C 19.08 17.68 14.96 12.48 9.19 4.55 M 25.68 23.16 C 21.50 19.24 18.84 15.66 8.76 5.15" stroke="#99D5FF" stroke-width="0.5" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

BlueRainLinesIcon.displayName = "BlueRainLinesIcon";
export { BlueRainLinesIcon };
