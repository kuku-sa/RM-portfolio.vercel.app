import React from "react";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import "./App.css";

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <span className="logo">RM</span>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      <Home />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <footer>© 2025 Rahel Mesfin. All rights reserved.</footer>
    </div>
  );
}

export default App;
