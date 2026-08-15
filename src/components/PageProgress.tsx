import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export default function PageProgress() {
  const [progress, setProgress] = useState(0); const reduce = useReducedMotion();
  useEffect(() => { const update = () => { const available = document.documentElement.scrollHeight - window.innerHeight; setProgress(available > 0 ? window.scrollY / available : 0); }; update(); window.addEventListener("scroll", update, { passive: true }); return () => window.removeEventListener("scroll", update); }, []);
  return <motion.div className="page-progress" aria-hidden="true" animate={{ scaleX: Math.max(.004, progress) }} transition={{ duration: reduce ? 0 : .12 }} />;
}
