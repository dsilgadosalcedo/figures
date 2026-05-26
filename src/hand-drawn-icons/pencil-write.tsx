import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface PencilWriteIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface PencilWriteIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
}

const PencilWriteIcon = forwardRef<PencilWriteIconHandle, PencilWriteIconProps>(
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
          viewBox="0 0 41.30 41.30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={{}}
          style={{ transformOrigin: "center" }}
        >
<motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 19.45 2.30 C 20.55 2.10 22.45 3.20 23.45 4.00 C 24.45 4.90 24.95 6.10 25.55 8.60 C 26.15 11.10 27.25 16.20 27.95 20.00 C 28.65 23.90 29.15 27.10 29.35 29.70 C 29.55 32.30 28.95 34.30 27.65 35.60 C 26.35 36.90 23.75 37.90 22.15 38.00 C 20.55 38.10 18.95 37.50 17.75 36.20 C 16.55 34.90 15.45 32.40 14.55 29.60 C 13.65 26.80 12.85 22.90 12.35 19.60 C 11.85 16.30 11.75 13.00 12.15 10.60 C 12.55 8.20 13.35 6.20 14.65 4.70 C 15.95 3.20 18.15 2.20 19.25 2.00" stroke="#FFBC85" stroke-linecap="round" />
  
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 25.55 34.30 C 24.45 36.60 23.15 38.00 21.85 38.60 C 20.55 39.20 18.85 38.70 17.95 37.50 C 17.05 36.30 16.85 34.20 18.15 33.60" stroke="#FFBC85" stroke-linecap="round" />
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 21.55 38.20 C 21.15 38.70 20.45 39.10 19.85 39.30" stroke="#FFBC85" stroke-linecap="round" />
  
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 19.85 38.00 L 19.15 39.30 L 20.55 39.00" stroke="#FFBC85" stroke-width="0.5" stroke-linecap="round" />
  
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 18.15 5.00 C 18.85 4.60 20.55 4.30 22.15 4.80 M 17.55 7.30 C 18.45 6.80 20.95 6.50 22.75 6.90" stroke="#FFBC85" stroke-width="0.4" stroke-linecap="round" />
  
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 15.85 13.30 C 16.55 12.80 20.15 12.20 23.45 13.60 M 15.15 18.60 C 15.95 18.00 19.75 17.30 24.25 18.30 M 14.55 23.10 C 15.45 22.50 19.35 21.90 24.75 22.90 M 16.15 28.40 C 16.95 27.80 20.25 27.20 25.15 28.10" stroke="#FFBC85" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

PencilWriteIcon.displayName = "PencilWriteIcon";
export { PencilWriteIcon };
