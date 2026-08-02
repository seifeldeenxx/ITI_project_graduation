import NavbarStyle from '../Navbar/Navbar.module.css'
import { CiSearch } from "react-icons/ci";
import { FiShoppingCart } from "react-icons/fi";

import React from 'react'
import { Link, NavLink } from 'react-router-dom';
import About from './../About/About';

export default function Navbar() {
  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand px-4" to="/">Aura Store</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mx-auto me-1 mb-2 mb-lg-0 gap-3">
            <li className="nav-item p-2">
              <NavLink className="nav-link" to={"/"}>Home</NavLink>
            </li>
            <li className="nav-item p-2">
              <NavLink className="nav-link" to={"/shop"}>Shop</NavLink>
            </li>
            <li className="nav-item p-2">
              <NavLink className="nav-link" to={"/about"}>About</NavLink>
            </li>
          </ul>
          <form className="d-flex align-items-center gap-2 px-4" role="search">
            <input className="form-control me-2" type="search" placeholder="search for products..." aria-label="Search" />
            <Link to="/shop"><button
                className="btn btn-outline-light d-flex align-items-center justify-content-center p-2"><FiShoppingCart /></button>
            </Link>
          </form>
        </div>
      </div>
    </nav>
    </>
  )
}
