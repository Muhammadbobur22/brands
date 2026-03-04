import React from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";
import logo from "../../assets/logocar.png";
import audi from "../../assets/audi.png";
import bmw from "../../assets/bmw.png";
import ford from "../../assets/ford.png";
import mercedes from "../../assets/mercedes.png";
import peugeot from "../../assets/peugeot.png";
import volkswagen from "../../assets/volkswagen.png";

const Dashboard = () => {
  return (
    <div className="dashboard">
      <header className="navbar">
        <div className="logo">
          <img  width={300} className="logocar" src={logo} alt="logo" />
        
        </div>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/listings">Listings</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/pages">Pages</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/signin" className="signin">Sign in</Link>
          <button className="submit-btn">Submit Listing</button>
        </nav>
      </header>

      <div className="hero">
        <p className="subtitle">Find cars for sale and for rent near you</p>
        <h1>Find Your Perfect Car</h1>

        <div className="tabs">
          <span className="active">All</span>
          <span>New</span>
          <span>Used</span>
        </div>

        <div className="search-box">
          <select>
            <option>Any Makes</option>
          </select>
          <select>
            <option>Any Models</option>
          </select>
          <select>
            <option>All Prices</option>
          </select>
          <button>Search Cars</button>
        </div>

        <div className="car-types">
          <span>SUV</span>
          <span>Sedan</span>
          <span>Hatchback</span>
          <span>Coupe</span>
          <span>Hybrid</span>
        </div>
      </div>
          <section className="brands">
              <div className="brands-header">
                <h2>Explore Our Premium Brands</h2>
                <Link className="show-all">
                  Show All Brands →
                </Link>
              </div>
            
              <div className="brands-container">
                <div className="brand-card">
                 <Link to={"/audi"}> <img src={audi} alt="Audi" /></Link>
                  <p>Audi</p>
                </div>
            
                <div className="brand-card">
                <Link to={"/bmw"}>  <img src={bmw} alt="BMW" /></Link>
                  <p>BMW</p>
                </div>
            
                <div className="brand-card">
               <Link to={"/ford"}>   <img src={ford} alt="Ford" /></Link>
                  <p>Ford</p>
                </div>
            
                <div className="brand-card">
                <Link to={"/mercedes"}>  <img src={mercedes} alt="Mercedes" /></Link>
                  <p>Mercedes Benz</p>
                </div>
            
                <div className="brand-card">
               <Link to={"/peugeot"}>   <img src={peugeot} alt="Peugeot" /></Link>
                  <p>Peugeot</p>
                </div>
            
                <div className="brand-card">
              <Link to={"/volkswagen"}>    <img src={volkswagen} alt="Volkswagen" /></Link>
                  <p>Volkswagen</p>
                </div>
              </div>
            </section>






 
    </div>
  );
};

export default Dashboard;