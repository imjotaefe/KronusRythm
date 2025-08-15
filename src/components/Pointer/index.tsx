import { motion } from "motion/react";
import { useMemo } from "react";

const Pointer = ({ duration, hasRythm }) => {
  const animationConfig = useMemo(
    () => (hasRythm ? { rotate: 360 } : { rotate: 0 }),
    [hasRythm]
  );

  return (
    <motion.div
      style={{
        position: "absolute",
        width: "50%",
        height: "4px",
        backgroundColor: "black",
        top: "50%",
        transformOrigin: "100%",
        transform: "translate(-50%, -50%)",
      }}
      animate={animationConfig}
      transition={
        hasRythm
          ? {
              repeat: Infinity, // Faz o ponteiro girar continuamente
              repeatType: "loop", // Define um loop contínuo
              duration: duration / 1000, // Duração total da volta em segundos
              ease: "linear", // Mantém um movimento uniforme
            }
          : {}
      }
    />
  );
};

export { Pointer };
