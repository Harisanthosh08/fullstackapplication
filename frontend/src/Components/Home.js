import React from "react";
import { Link, useLocation } from "react-router-dom";

const Home = () => {
  const location = useLocation();
  const email = location.state?.email || "Guest";

  return (
    <>
      <style>
        {`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: Arial;
          }

          .home {
            background: #eef1f5;
            min-height: 100vh;
            padding-bottom: 200px;
          }

          /* HEADER */
          .head {
            background: #1f3c88;
            padding: 15px 30px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            position: sticky;
            top: 0;
          }

          .nav a {
            margin-left: 15px;
            color: #fff;
            text-decoration: none;
            font-size: 15px;
          }

          .nav a:hover {
            color: #ffdd57;
          }

          /* HERO */
          .hero {
            margin-top: 60px;
            text-align: center;
            padding: 15px;
          }

          .title {
            font-size: 34px;
            color: #222;
          }

          .text {
            margin-top: 8px;
            font-size: 17px;
            color: #555;
          }

          .btns {
            margin-top: 20px;
            display: flex;
            gap: 15px;
            justify-content: center;
          }

          .btn {
            padding: 10px 22px;
            border-radius: 6px;
            text-decoration: none;
            color: #fff;
            font-size: 15px;
          }

          .pbtn { background: #007bff; }
          .sbtn { background: #6c757d; }

          /* CARDS */
          .row {
            margin: 40px auto;
            max-width: 1000px;
            display: flex;
            gap: 15px;
            padding: 0 20px;
          }

          .card {
            background: #fff;
            padding: 18px;
            border-radius: 6px;
            flex: 1;
            box-shadow: 0 2px 6px rgba(0,0,0,0.12);
          }

          .card h3 {
            color: #1f3c88;
            margin-bottom: 8px;
          }

          .card p {
            color: #555;
            font-size: 14px;
          }

          /* FOOTER */
          .foot {
            position: fixed;
            bottom: 0;
            width: 100%;
            background: #162447;
            color: #fff;
            padding: 20px 35px;
          }

          .cols {
            display: flex;
            justify-content: space-between;
          }

          .col {
            width: 30%;
          }

          .col h4 {
            margin-bottom: 8px;
            font-size: 16px;
            text-decoration: underline;
          }

          .links a {
            display: block;
            color: #d7d7d7;
            margin-bottom: 5px;
            text-decoration: none;
            font-size: 14px;
          }

          .links a:hover {
            color: #ffdd57;
          }

          .copy {
            text-align: center;
            margin-top: 12px;
            opacity: 0.8;
            border-top: 1px solid #2e3b55;
            padding-top: 8px;
            font-size: 13px;
          }
        `}
      </style>

      <div className="home">
        <h1>{email}</h1>

        {/* HEADER */}
        <header className="head">
          <h2>MyApp</h2>

          <nav className="nav">
            <Link to="/">Home</Link>
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
          </nav>
        </header>

        {/* HERO */}
        <div className="hero">
          <h1 className="title">Welcome {email}</h1> {/* ⭐ Shows user */}
          <p className="text">welcome to the home page.</p>

          <div className="btns">
            <Link to="/register" className="btn pbtn">Start</Link>
            <Link to="/login" className="btn sbtn">Login</Link>
          </div>
        </div>

        {/* CARDS */}
        <div className="row">
          <div className="card">
            <h3>Easy</h3>
            <p>Simple UI for beginners.</p>
          </div>

          <div className="card">
            <h3>Modern</h3>
            <p>Clean layout, sticky header.</p>
          </div>

          <div className="card">
            <h3>Fast</h3>
            <p>Quick navigation with Router.</p>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="foot">

          <div className="cols">

            <div className="col">
              <h4>About</h4>
              <p>this is my home page design</p>
            </div>

            <div className="col links">
              <h4>Links</h4>
              <Link to="/">Home</Link>
              <Link to="/register">Register</Link>
              <Link to="/login">Login</Link>
            </div>

            <div className="col">
              <h4>Contact</h4>
              <p>Email: support@myapp.com</p>
              <p>Phone: +91 98765 43210</p>
            </div>

          </div>

          <div className="copy">
            © 2025  MyApp — All Rights Reserved
          </div>

        </footer>

      </div>
    </>
  );
};

export default Home;
