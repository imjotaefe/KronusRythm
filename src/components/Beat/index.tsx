import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

const Beat = ({ hasRythm, value = 0, currentRotation, color, circleRadius }) => {
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const lastRotation = useRef(0);
  const animationMargin = 10;

  useEffect(() => {
    if (!hasRythm) {
      setShouldAnimate(false);
      return;
    }

    if (value === 0) {
      if (
        (lastRotation.current > 360 - animationMargin && currentRotation < animationMargin) ||
        (lastRotation.current < animationMargin && currentRotation < animationMargin)
      ) {
        setShouldAnimate(true);
        setTimeout(() => setShouldAnimate(false), 200);
      }
    } else {

      if (
        (currentRotation >= value - animationMargin &&
          currentRotation <= value + animationMargin) &&
        lastRotation.current < value - animationMargin
      ) {
        setShouldAnimate(true);
        setTimeout(() => setShouldAnimate(false), 200);
      }
    }

    lastRotation.current = currentRotation;

  }, [currentRotation, hasRythm, value]);

  const animationBip = useMemo(
    () =>
      shouldAnimate
        ? { scale: [1, 1.5, 1] }
        : { scale: [1, 1, 1] },
    [shouldAnimate]
  );

  const calculatePosition = (angle) => {
    const radius = circleRadius;
    const radians = (angle * Math.PI) / 180;
    const top = radius * Math.sin(radians);
    const left = radius * Math.cos(radians);
    return { top, left };
  };

  const { top, left } = calculatePosition(-value);

  return (
    <motion.div
      style={{
        position: "absolute",
        width: "20px",
        height: "20px",
        borderRadius: "4px",
        backgroundColor: color,
        top: `calc(50% - 10px + ${top}px)`,
        right: `calc(50% - 10px + ${left}px)`,
      }}
      animate={animationBip}
      transition={{ duration: 0.2, ease: "easeInOut" }}
    />
  );
};

export { Beat };


