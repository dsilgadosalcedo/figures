import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface GreenStarIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface GreenStarIconProps extends HTMLAttributes<HTMLDivElement> {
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

const GreenStarIcon = forwardRef<GreenStarIconHandle, GreenStarIconProps>(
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
          viewBox="0 0 14.76 14.76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 2.18 11.99 C 2.84 10.18 3.64 8.17 4.32 2.53 M 2.31 12.23 C 3.20 8.93 4.09 5.36 4.52 3.06 M 4.75 3.04 C 6.82 4.61 9.31 7.06 12.70 10.74 M 4.60 2.76 C 6.81 4.77 8.54 6.41 12.76 10.35 M 12.63 10.08 C 9.19 11.03 6.10 11.96 2.01 11.91 M 12.52 10.51 C 9.59 10.85 6.32 11.38 2.00 12.22" stroke="#A2F1A6" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 2.93 9.65 C 2.95 10.46 2.41 11.42 2.68 12.21 M 2.67 9.56 C 2.80 10.33 2.98 10.59 2.81 12.03 M 3.24 7.10 C 3.85 8.10 3.25 8.73 3.93 12.12 M 4.82 3.20 C 4.75 5.33 5.06 7.79 5.01 11.45 M 10.11 8.10 C 10.04 8.76 10.41 9.46 10.41 10.82 M 10.73 8.58 C 11.29 9.09 10.90 9.46 10.76 10.42 M 11.97 9.37 C 11.99 9.80 11.80 10.24 11.54 10.42" stroke="#A2F1A6" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

GreenStarIcon.displayName = "GreenStarIcon";
export { GreenStarIcon };
