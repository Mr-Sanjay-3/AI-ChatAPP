import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import fluidRing from "../assets/fluid-ring.png";

export function FluidRing() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 24, mass: 0.9 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 24, mass: 0.9 });

  const tiltX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  function handlePointerMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 900 }}
      className="relative flex items-center justify-center p-6"
    >
      <motion.div
        animate={{
          y: [0, -10, 0, -5, 0],
          scale: [1, 1.028, 0.992, 1.018, 1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}
        className="relative flex items-center justify-center"
      >
        <motion.img
          src={fluidRing}
          alt="Fluid glass ring"
          draggable="false"
          animate={{ rotate: 360 }}
          transition={{
            duration: 90,
            repeat: Infinity,
            ease: "linear",
          }}
          className="w-[260px] select-none object-contain will-change-transform sm:w-[330px] lg:w-[360px]"
        />
      </motion.div>
    </motion.div>
  );
}
