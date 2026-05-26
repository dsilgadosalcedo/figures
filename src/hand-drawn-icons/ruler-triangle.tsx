import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export interface RulerTriangleIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface RulerTriangleIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
}

const RulerTriangleIcon = forwardRef<RulerTriangleIconHandle, RulerTriangleIconProps>(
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
          viewBox="0 0 26.00 26.00"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          variants={{}}
          style={{ transformOrigin: "center" }}
        >
<motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 3.35 23.80 C 6.65 17.00 9.65 10.50 12.65 2.00 C 15.65 10.50 18.15 16.00 22.65 23.80 C 16.15 24.00 9.65 24.00 3.65 23.80" stroke="#6965DB" stroke-linecap="round" />
  
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 8.65 21.00 C 10.15 17.50 11.65 14.00 13.15 10.50 C 14.65 14.00 16.15 17.50 17.65 21.00 C 14.65 21.20 11.65 21.20 8.65 21.00" stroke="#6965DB" stroke-width="0.4" stroke-linecap="round" />
  
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 4.65 21.50 L 6.15 21.00 M 5.65 19.50 L 7.15 19.00 M 6.65 17.50 L 8.15 17.00 M 7.65 15.50 L 9.15 15.00 M 8.65 13.50 L 10.15 13.00 M 9.65 11.50 L 11.15 11.00 M 10.65 9.50 L 12.15 9.00" stroke="#6965DB" stroke-width="0.3" stroke-linecap="round" />
  
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 21.65 21.50 L 20.15 21.00 M 20.65 19.50 L 19.15 19.00 M 19.65 17.50 L 18.15 17.00 M 18.65 15.50 L 17.15 15.00 M 17.65 13.50 L 16.15 13.00 M 16.65 11.50 L 15.15 11.00 M 15.65 9.50 L 14.15 9.00" stroke="#6965DB" stroke-width="0.3" stroke-linecap="round" />
  
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 6.15 23.50 L 6.15 22.00 M 9.15 23.50 L 9.15 22.00 M 12.15 23.50 L 12.15 22.00 M 15.15 23.50 L 15.15 22.00 M 18.15 23.50 L 18.15 22.00 M 21.15 23.50 L 21.15 22.00" stroke="#6965DB" stroke-width="0.3" stroke-linecap="round" />
  
  <motion.path variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: { pathLength: [0, 1], opacity: [0.5, 1], transition: { duration: 0.8 } }
        }} d="M 12.65 5.50 C 12.95 5.20 13.35 5.20 13.65 5.50 C 13.95 5.80 13.95 6.20 13.65 6.50 C 13.35 6.80 12.95 6.80 12.65 6.50 C 12.35 6.20 12.35 5.80 12.65 5.50" stroke="#6965DB" stroke-width="0.3" stroke-linecap="round" />
        </motion.svg>
      </div>
    );
  }
);

RulerTriangleIcon.displayName = "RulerTriangleIcon";
export { RulerTriangleIcon };
