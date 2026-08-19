import { useScroll, useSpring } from "framer-motion";

export default function useScrollProgress(ref, offset = ["start start", "end end"]) {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset,
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 25,
    stiffness: 100,
    mass: 0.25,
  });

  return smoothProgress;
}
