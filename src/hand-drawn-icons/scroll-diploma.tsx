import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface ScrollDiplomaIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ScrollDiplomaIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
}

const ScrollDiplomaIcon = forwardRef<ScrollDiplomaIconHandle, ScrollDiplomaIconProps>(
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
          viewBox="0 0 24.00 24.00"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={{}}
          style={{ transformOrigin: "center" }}
        >
<motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 4.00 5.00 C 8.00 4.00 14.00 4.00 18.00 5.00 C 19.00 10.00 19.00 14.00 18.00 19.00 C 14.00 20.00 8.00 20.00 4.00 19.00 C 3.00 14.00 3.00 10.00 4.00 5.00 Z" stroke="#A2F1A6" stroke-linecap="round" />
  
  
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 4.00 5.00 C 3.00 4.00 5.00 2.00 6.00 3.00 C 7.00 4.00 5.00 6.00 4.00 5.00" stroke="#A2F1A6" stroke-linecap="round" />
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 18.00 5.00 C 17.00 4.00 19.00 2.00 20.00 3.00 C 21.00 4.00 19.00 6.00 18.00 5.00" stroke="#A2F1A6" stroke-linecap="round" />
  
  
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 4.00 19.00 C 3.00 20.00 5.00 22.00 6.00 21.00 C 7.00 20.00 5.00 18.00 4.00 19.00" stroke="#A2F1A6" stroke-linecap="round" />
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 18.00 19.00 C 17.00 20.00 19.00 22.00 20.00 21.00 C 21.00 20.00 19.00 18.00 18.00 19.00" stroke="#A2F1A6" stroke-linecap="round" />
  
  
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 6.00 8.00 C 9.00 7.50 13.00 7.50 16.00 8.00" stroke="#A2F1A6" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 6.00 12.00 C 9.00 11.50 13.00 11.50 16.00 12.00" stroke="#A2F1A6" stroke-width="0.5" stroke-linecap="round" />
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 6.00 16.00 C 8.00 15.50 10.00 15.50 12.00 16.00" stroke="#A2F1A6" stroke-width="0.5" stroke-linecap="round" />
  
  
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 9.00 11.00 C 11.00 12.00 11.00 12.00 13.00 11.00" stroke="#FFDAD6" stroke-linecap="round" />
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 11.00 11.50 C 10.00 14.00 10.00 16.00 9.50 18.00" stroke="#FFDAD6" stroke-linecap="round" />
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 11.00 11.50 C 12.00 14.00 12.00 16.00 12.50 18.00" stroke="#FFDAD6" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

ScrollDiplomaIcon.displayName = "ScrollDiplomaIcon";
export { ScrollDiplomaIcon };
