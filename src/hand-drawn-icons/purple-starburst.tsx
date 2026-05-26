import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface PurpleStarburstIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface PurpleStarburstIconProps extends HTMLAttributes<HTMLDivElement> {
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

const PurpleStarburstIcon = forwardRef<PurpleStarburstIconHandle, PurpleStarburstIconProps>(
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
          viewBox="0 0 24.72 24.72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={containerVariants}
          initial="normal"
        >
<motion.path variants={pathVariants} d="M 20.83 10.86 C 18.02 12.87 14.77 15.04 8.03 22.72 M 20.88 10.37 C 16.21 14.36 11.25 18.75 8.27 21.72 M 7.92 21.53 C 6.44 17.08 5.24 10.91 3.95 2.00 M 7.85 22.08 C 6.62 16.86 5.72 12.66 3.46 2.53 M 3.38 3.04 C 9.47 5.15 14.99 6.91 21.01 11.15 M 3.99 2.54 C 8.68 5.01 14.06 7.55 21.34 10.69" stroke="#6965DB" stroke-linecap="round" />
  <motion.path variants={pathVariants} d="M 17.34 13.56 C 18.14 12.35 19.92 11.47 20.32 10.02 M 17.63 13.96 C 18.23 12.69 18.22 12.11 19.94 10.16 M 14.29 17.03 C 14.40 14.92 15.93 14.61 18.37 8.88 M 13.73 16.75 C 15.54 14.69 16.99 11.91 18.53 9.63 M 10.16 19.50 C 10.83 17.43 12.37 15.38 17.87 9.01 M 9.83 20.51 C 13.19 15.72 15.75 11.23 17.26 8.69 M 7.97 21.20 C 10.24 18.13 12.29 14.16 16.08 8.77 M 7.57 21.62 C 10.35 17.12 13.34 13.43 16.16 8.12" stroke="#6965DB" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

PurpleStarburstIcon.displayName = "PurpleStarburstIcon";
export { PurpleStarburstIcon };
