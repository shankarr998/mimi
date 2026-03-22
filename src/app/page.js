import { Box } from "@mui/material";
import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Experience from "@/components/Experience/Experience";
import Skills from "@/components/Skills/Skills";
import Education from "@/components/Education/Education";
import Contact from "@/components/Contact/Contact";
import ChatPromptBubble from "@/components/ChatPromptBubble/ChatPromptBubble";

export default function Home() {
  return (
    <>
      <Navbar />
      <Box component="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </Box>
      <ChatPromptBubble />
    </>
  );
}
