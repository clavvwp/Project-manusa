import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { MouseEvent } from "react";

export default function Hero() {
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0); const rawY = useMotionValue(0);
  const imageX = useSpring(rawX, { stiffness: 90, damping: 24 }); const imageY = useSpring(rawY, { stiffness: 90, damping: 24 });
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: reduced ? .01 : .72, delay } });
  const moveImage = (event: MouseEvent<HTMLElement>) => { if (reduced || window.matchMedia("(max-width: 800px)").matches) return; const box = event.currentTarget.getBoundingClientRect(); rawX.set(((event.clientX - box.left) / box.width - .5) * 10); rawY.set(((event.clientY - box.top) / box.height - .5) * 7); };
  const resetImage = () => { rawX.set(0); rawY.set(0); };
  return <section className="hero" id="beranda" aria-labelledby="hero-title" onMouseMove={moveImage} onMouseLeave={resetImage}><motion.img style={{ x: imageX, y: imageY }} className="hero-photo" src="/assets/sekolah.png" alt="Gedung SMK Ma'arif NU 1 Ajibarang" initial={{ clipPath: reduced ? "inset(0)" : "inset(0 0 100% 0)", scale: reduced ? 1 : 1.04 }} animate={{ clipPath: "inset(0)", scale: 1 }} transition={{ duration: reduced ? .01 : .85, delay: .18 }} /><div className="hero-photo-wash" /><div className="hero-shape hero-shape-a" /><div className="hero-shape hero-shape-b" />
    <div className="hero-content"><motion.p className="eyebrow inverse" {...rise(.05)}><span />SMK MA'ARIF NU 1 AJIBARANG</motion.p><motion.h1 id="hero-title" {...rise(.15)}>Menyiapkan Generasi.<br /><em>Membangun Masa Depan.</em></motion.h1>
      <motion.div className="hero-copy" {...rise(.3)}><p>Ruang untuk bertumbuh, berkarya, dan menyiapkan langkah berikutnya dengan percaya diri.</p><p className="hero-note">WEBSITE PROFIL SEKOLAH<br />YANG TERUS BERKEMBANG</p></motion.div>
      <motion.div className="hero-actions" {...rise(.42)}><a href="#program" className="button button-orange">Jelajahi Sekolah <ArrowUpRight size={18} /></a><a href="#tentang" className="button button-line">Kenali Kami</a></motion.div></div>
    <motion.a className="hero-bottom" href="#dampak" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}><span>GULIR UNTUK MENJELAJAHI</span><ArrowDown size={17} /></motion.a><div className="hero-location"><span>AJIBARANG</span><span>JAWA TENGAH</span></div>
  </section>;
}
