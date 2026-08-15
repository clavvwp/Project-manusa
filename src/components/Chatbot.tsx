import { AnimatePresence, motion } from "framer-motion";
import { Bot, MessageCircle, Minus, Send, X } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";

const prompts = ["Apa saja jurusan di sekolah ini?", "Bagaimana informasi PPDB?", "Apa itu BKK?", "Bagaimana informasi PKL?"];
export default function Chatbot() {
  const [open, setOpen] = useState(false); const [text, setText] = useState(""); const [messages, setMessages] = useState<string[]>([]);
  const send = (event?: FormEvent, message = text) => { event?.preventDefault(); if (!message.trim()) return; setMessages(items => [...items, message]); setText(""); };
  return <aside className="chatbot" aria-label="Asisten informasi sekolah"><AnimatePresence>{open && <motion.div className="chat-panel" initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: .98 }} transition={{ duration: .2 }}>
    <header><span><Bot size={19} />Asisten SMK</span><div><button onClick={() => setOpen(false)} aria-label="Minimalkan asisten"><Minus size={18} /></button><button onClick={() => setOpen(false)} aria-label="Tutup asisten"><X size={18} /></button></div></header>
    <div className="chat-messages"><p className="chat-welcome">Halo! Saya siap membantu Anda menemukan informasi seputar sekolah.</p>{messages.map((message, index) => <p className="chat-user" key={`${message}-${index}`}>{message}</p>)}{messages.length > 0 && <p className="chat-reply">Fitur jawaban AI sedang disiapkan. Hubungkan komponen ini ke backend aman untuk respons resmi sekolah.</p>}</div>
    {!messages.length && <div className="chat-prompts">{prompts.map(prompt => <button key={prompt} onClick={() => send(undefined, prompt)}>{prompt}</button>)}</div>}
    <form onSubmit={send}><label className="sr-only" htmlFor="chat-message">Tulis pertanyaan</label><input id="chat-message" value={text} onChange={event => setText(event.target.value)} placeholder="Tulis pertanyaan..." /><button aria-label="Kirim pertanyaan"><Send size={17} /></button></form>
  </motion.div>}</AnimatePresence><button className="chat-trigger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Tutup asisten informasi" : "Buka asisten informasi"}>{open ? <X /> : <MessageCircle />}</button></aside>;
}
