import React from "react";

export default function About() {
  return (
    <div className="container mt-5">
      <h1>
        <i className="bi bi-person-circle me-2"></i> About
      </h1>
      <p>
        I’m <strong>Oghale Eni</strong>, a motivated developer and trainee at <strong>CBW Hamburg</strong>,
        specializing in React frontends and Python/FastAPI backends.  
        I enjoy turning ideas into practical web applications using modern tools like Docker and PostgreSQL.
      </p>

      <h3 className="mt-4">Experience</h3>
      <ul>
        <li>
          <strong>Glowseeker AI (2024 – Present)</strong> — Team developer for an AI skincare project.  
          I contributed to data scraping pipelines (using Firecrawl ),  
          Dockerized FastAPI backend setup, and PostgreSQL database design with ingredient transparency and risk analysis.
        </li>
        <li>
          <strong>CBW Hamburg – Fachinformatikerin (Anwendungsentwicklung)</strong> —  
          Ongoing vocational training focused on Java, SQL, React, Docker, and software development fundamentals.
        </li>
      </ul>

      <h3 className="mt-4">Skills</h3>
      <ul>
        <li>Frontend: React, Bootstrap, HTML, CSS, JavaScript</li>
        <li>Backend: FastAPI, Python, REST APIs</li>
        <li>Database: PostgreSQL, SQL, JSON data models</li>
        <li>Tools: Docker, GitHub, VS Code, Render, Netlify</li>
      </ul>

      <p className="mt-4">
       I'm passionate about AI-driven innovation and modern web development, 
       and I’m currently seeking a 6-month internship in Hamburg to grow as a developer.
      </p>
    </div>
  );
}
