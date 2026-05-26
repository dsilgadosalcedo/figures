import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface BlackAsteriskIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface BlackAsteriskIconProps extends HTMLAttributes<HTMLDivElement> {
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

const BlackAsteriskIcon = forwardRef<BlackAsteriskIconHandle, BlackAsteriskIconProps>(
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
          viewBox="0 0 16.16 16.16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 13.47 13.96 C 11.33 13.39 8.94 12.67 2.41 12.48 M 13.73 13.78 C 9.86 13.11 5.68 12.44 3.00 12.19 M 2.95 11.93 C 4.54 9.39 7.09 6.29 10.96 2.02 M 2.65 12.12 C 4.72 9.39 6.42 7.24 10.50 2.00 M 10.21 2.17 C 11.65 6.03 13.03 9.47 13.39 14.16 M 10.71 2.26 C 11.40 5.58 12.34 9.27 13.75 14.14" stroke="currentColor" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 13.67 13.36 M 10.63 13.64 C 11.51 13.42 11.79 13.18 13.45 13.23 M 7.76 13.24 C 8.85 12.44 9.62 13.07 13.44 11.94 M 7.67 12.85 C 9.43 12.91 11.39 12.49 13.14 12.32" stroke="currentColor" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

BlackAsteriskIcon.displayName = "BlackAsteriskIcon";
export { BlackAsteriskIcon };
