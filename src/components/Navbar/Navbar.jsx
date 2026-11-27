import React from "react";
import logo from "../../assets/logo.png";
import "./navbar.css";
import { Link , NavLink} from "react-router";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-md navbar-dark main-navbar sticky-top">
      <div className="container-md">
        <a href="#" className="navbar-brand d-flex align-items-center gap-2">
          <img src={logo} alt="عدسة" width="44" height="44" className="brand-logo" />
          <span className="d-flex flex-column align-items-start lh-sm">
            <span className="brand-title">عدسة</span>
            <span className="brand-subtitle">عالم التصوير الفوتوغرافي</span>
          </span>
        </a>

        <button
          className="navbar-toggler menu-toggler collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <i className="fa-solid fa-bars icon-open"></i>
          <i className="fa-solid fa-xmark icon-close"></i>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav nav-pill-group mx-auto">
            <li className="nav-item">
              <NavLink className="nav-link pill-link " aria-current="page" to="/">
                الرئيسية
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link pill-link" to="/blog">
                المدونة
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link pill-link" to="/about">
                من نحن
              </NavLink>
            </li>
          </ul>

          <div className="nav-actions d-flex align-items-center gap-3">
            <button
              type="button"
              className="btn search-btn p-3 rounded-3 border d-none d-md-inline-flex align-items-center justify-content-center"
              aria-label="بحث"
            >
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
            <a href="#" className="btn cta-btn">
              ابدأ القراءة
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
