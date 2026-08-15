import "./index.css";
import "./experiences.css";
import "./refinements.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Chatbot from "./components/Chatbot";
import PageProgress from "./components/PageProgress";
import { About, Activities, Achievements, CTA, Experience, Footer, Graduates, Impact, IndustryPartners, Programs, WhyUs } from "./components/Sections";
import { BKKPage, PKLPage, PPDBPage } from "./pages/Experiences";

export default function App() {
  const path = window.location.pathname;
  const page = path === "/ppdb" ? <PPDBPage /> : path === "/bkk" ? <BKKPage /> : path === "/pkl" ? <PKLPage /> : <main><Hero /><Impact /><About /><Graduates /><IndustryPartners /><Programs /><WhyUs /><Experience /><Achievements /><Activities /><CTA /></main>;
  return <><PageProgress /><Navbar />{page}<Footer /><Chatbot /></>;
}
