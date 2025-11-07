import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="page">
      <h1>Welcome to the React Multi-Page App</h1>
      <p>This is a demo application using React Router.</p>
      <Link to="/about"><button>About Page</button></Link>
      <Link to="/users"><button>View Users</button></Link>
    </div>
  );
};

export default Home;
