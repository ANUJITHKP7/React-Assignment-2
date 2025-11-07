import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="page">
      <h1>About This App</h1>
      <p>This app demonstrates routing, navigation, and dynamic pages using React.</p>
      <Link to="/"><button>Go Home</button></Link>
    </div>
  );
};

export default About;
