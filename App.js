import React from "react";
import "./App.css";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function App() {
  return (
    <div className="app">

      {/* HERO */}
      <section className="hero">
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          Swetha S
        </motion.h1>

        <motion.h2 initial={{ y: -50 }} animate={{ y: 0 }}>
          Full Stack Developer
        </motion.h2>

        <p>
          Building scalable web apps using React, Spring Boot & Flask
        </p>

        <div className="hero-buttons">
          <a href="#projects">Projects</a>
          <a href="/resume.pdf" download>Download Resume</a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section">
        <h2>About Me</h2>
        <p>
          Passionate full-stack developer with experience in building real-world applications.
          Currently pursuing B.Tech IT with strong problem-solving skills.
        </p>
      </section>

      {/* SKILLS */}
      <section className="section">
        <h2>Skills</h2>
        <div className="skills">
          {[
            "HTML", "CSS", "JavaScript", "React",
            "Spring Boot", "Flask", "MySQL", "Git", "Power BI"
          ].map(skill => (
            <motion.div whileHover={{ scale: 1.1 }} className="skill">
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">
        <h2>Projects</h2>

        <div className="projects">

          <motion.div whileHover={{ scale: 1.05 }} className="card">
            <h3>Taluk Booking System</h3>
            <p>Automated booking system reducing manual work by 40%</p>
            <p><b>Tech:</b> React, Flask, MySQL</p>
            <div className="buttons">
              <a href="#">Live</a>
              <a href="#">GitHub</a>
            </div>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="card">
            <h3>Internship Portal</h3>
            <p>Skill-based job recommendation system</p>
            <p><b>Tech:</b> React, Spring Boot</p>
            <div className="buttons">
              <a href="#">Live</a>
              <a href="#">GitHub</a>
            </div>
          </motion.div>

        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section">
        <h2>Experience</h2>

        <div className="card">
          <h3>Web Dev Intern</h3>
          <p>Codend Technology</p>
        </div>

        <div className="card">
          <h3>Data Analytics Intern</h3>
          <p>Power BI, SQL, Excel dashboards</p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact">
        <h2>Contact</h2>

        <div className="socials">
          <a href="#"><FaGithub /></a>
          <a href="#"><FaLinkedin /></a>
        </div>

        <p>Email: yourmail@gmail.com</p>
      </section>

    </div>
  );
}

export default App;