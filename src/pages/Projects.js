import React from "react";
import "../App.css";

function Projects() {
  return (
    <div className="container">
      <h1>Projects</h1>

      <div className="project-card">
        <h2>Ride Sharing using Contextual Bandits</h2>
        <p>
          Implemented a reinforcement learning solution using contextual bandits
          to optimize ride allocation and improve decision-making efficiency.
        </p>
        <a
          href="https://github.com/Srujan-05/Ride-Sharing-Contextual-Bandits"
          target="_blank"
          rel="noopener noreferrer"
          className="project-btn"
        >
          View Project
        </a>
      </div>

      <div className="project-card">
        <h2>Evolutionary Computation Algorithm Projects</h2>
        <p>
          Collection of optimization problems solved using genetic algorithms,
          evolutionary strategies, and heuristic techniques.
        </p>
        <a
          href="https://github.com/Srujan-05/Evol-Comp-Assignments"
          target="_blank"
          rel="noopener noreferrer"
          className="project-btn"
        >
          View Project
        </a>
      </div>

      <div className="project-card">
        <h2>RL Data Center Server Scaling</h2>
        <p>
          Designed a reinforcement learning model to dynamically scale server
          resources based on workload demand in data centers.
        </p>
        <a
          href="https://github.com/Srujan-05/RL-Data-Center-Server-Scaling"
          target="_blank"
          rel="noopener noreferrer"
          className="project-btn"
        >
          View Project
        </a>
      </div>

      <div className="project-card">
        <h2>Social Media API</h2>
        <p>
          Backend API system simulating social media functionalities such as
          user interaction, posts, and data handling.
        </p>
        <a
          href="https://github.com/cgayathri25/social_media_api"
          target="_blank"
          rel="noopener noreferrer"
          className="project-btn"
        >
          View Project
        </a>
      </div>
    </div>
  );
}

export default Projects;