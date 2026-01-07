import React from "react";
import { Routes, Route, Link } from "react-router-dom";

const AppInfo = () => (
    <div className="info-box">
        <h2>Application Information</h2>
        <p>This application was created to provide you with information about our cinema.</p>
    </div>
);

const AuthorInfo = () => (
    <div className="info-box">
        <h2>About author</h2>
        <p>Information about the author of this application.</p>
    </div>
);

const About = () => {
  return (
    <div className="about-page">
        <h1>About us</h1>
        <p>Our cinema offers the latest movies and a comfortable environment for enjoying the cinema experience.</p>

        <nav className="about-nav">
            <Link to="/about/app">About application</Link>
            <Link to="/about/author">About author</Link>
        </nav>
        <hr />
        <Routes>
            <Route path="app" element={<AppInfo />} />
            <Route path="author" element={<AuthorInfo />} />
        </Routes>
    </div>
  );
}
export default About;