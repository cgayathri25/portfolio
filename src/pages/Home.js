import React from "react";
import profilePic from "../images/profile.jpg";

function Home() {
  return (
    <div className="container">

      
      <div className="hero">

        <h1>Chalavadi Gayathri</h1>

        <img
          src={profilePic}
          alt="Profile"
          className="profile-img"
        />

      </div>

      

      <h2>About Me</h2>
      <p>
        Computer Science & Engineering student at Mahindra University with strong interests
        in Artificial Intelligence, Machine Learning and Deep Learning.
      </p>

      <h2>Research Interests</h2>
      <ul>
        <li>Machine Learning</li>
        <li>Deep Learning</li>
        <li>Explainable AI (XAI)</li>
        <li>Human-AI Interaction</li>
        <li>Evolutionary Optimization</li>
      </ul>

      <h2>Personal Details</h2>
      <p><b>Name:</b> Chalavadi Gayathri</p>
      <p><b>G-mail:</b> cgayathri2506@gmail.com</p>
      <p><b>College Email:</b> se23ucse047@mahindrauniversity.edu.in</p>
      <p><b>Phone:</b> +91-6304747255, +91-9492000802</p>
      <p>
        <b>Projects:</b> Ride Sharing using Contextual Bandits, Evolutionary Computation Algorithms Implementation, RL Data Center Server Scaling, Social Media API
      </p>

      <h2>Skills</h2>
      <ul>
        <li>C, Python, Java, JavaScript</li>
        <li>React, HTML, CSS</li>
        <li>GitHub, Node.js, VS Code</li>
      </ul>
    
    </div>
  );
}

export default Home;