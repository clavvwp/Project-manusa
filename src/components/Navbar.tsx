import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [{ label: "Beranda", href: "/" }, { label: "Tentang", href: "/#tentang" }, { label: "Jurusan", href: "/#program" }, { label: "Prestasi", href: "/#prestasi" }, { label: "Berita", href: "/#kegiatan" }, { label: "BKK", href: "/bkk" }, { label: "PKL", href: "/pkl" }];

export default function Navbar() {
  const [open, setOpen] = useState(false); const [compact, setCompact] = useState(false);
  useEffect(() => { const sync = () => setCompact(window.scrollY > 24); sync(); window.addEventListener("scroll", sync, { passive: true }); return () => window.removeEventListener("scroll", sync); }, []);
  return <header className={`navbar ${compact ? "is-compact" : ""}`}><div className="navbar-inner">
    <a href="/" className="brand" aria-label="SMK Ma'arif NU 1 Ajibarang, kembali ke beranda"><img className="brand-logo" src="/assets/logo.png" alt="" /><span className="brand-text"><strong>SMK MA'ARIF NU 1</strong><small>AJIBARANG</small></span></a>
    <nav className="desktop-nav" aria-label="Navigasi utama">{links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
    <a href="/ppdb" className="nav-cta">PPDB <ArrowUpRight size={16} /></a>
    <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Tutup menu" : "Buka menu"}>{open ? <X /> : <Menu />}</button>
  </div><AnimatePresence>{open && <motion.nav id="mobile-menu" className="mobile-nav" aria-label="Navigasi seluler" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .2 }}>
    {links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}<a className="mobile-ppdb" href="/ppdb" onClick={() => setOpen(false)}>Informasi PPDB <ArrowUpRight size={17} /></a>
  </motion.nav>}</AnimatePresence></header>;
}
