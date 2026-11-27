import React from "react";
import { Link } from "react-router";
import "./footer.css";
import data from "../../data/posts.json";

const { siteInfo } = data;

const footerCategories = data.categories.slice(0, 4);

const socialLinks = [
  { url: siteInfo.social.twitter, icon: "fa-x-twitter", label: "X" },
  { url: siteInfo.social.github, icon: "fa-github", label: "GitHub" },
  { url: siteInfo.social.linkedin, icon: "fa-linkedin", label: "LinkedIn" },
  { url: siteInfo.social.youtube, icon: "fa-youtube", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="site-footer position-relative overflow-hidden">
      <div className="footer-glow position-absolute top-0 start-50 translate-middle-x h-100"></div>

      <div className="container position-relative py-5">
        <div className="row g-5 py-3">
          <div className="col-md-6 col-lg-3">
            <a href="#" className="d-inline-flex align-items-center gap-3 text-decoration-none mb-4">
              <span className="footer-logo d-inline-flex align-items-center justify-content-center rounded-3 fw-bold">
                ع
              </span>
              <span className="footer-brand fw-bold text-white">{siteInfo.name}</span>
            </a>
            <p className="footer-text mb-4">{siteInfo.description}</p>

            <div className="d-flex gap-2">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="footer-social d-inline-flex align-items-center justify-content-center rounded-3"
                >
                  <i className={`fa-brands ${s.icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          <div className="col-6 col-md-6 col-lg-3">
            <h4 className="footer-heading d-flex align-items-center gap-2 fw-bold text-white mb-4">
              استكشف
              <span className="footer-heading-line"></span>
            </h4>
            <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
              <li>
                <Link to="/" className="footer-link">الرئيسية</Link>
              </li>
              <li>
                <Link to="/blog" className="footer-link">المدونة</Link>
              </li>
              <li>
                <Link to="/about" className="footer-link">من نحن</Link>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-6 col-lg-3">
            <h4 className="footer-heading d-flex align-items-center gap-2 fw-bold text-white mb-4">
              التصنيفات
              <span className="footer-heading-line"></span>
            </h4>
            <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
              {footerCategories.map((category) => (
                <li key={category.name}>
                  <a href="#" className="footer-link">{category.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-md-6 col-lg-3">
            <h4 className="footer-heading d-flex align-items-center gap-2 fw-bold text-white mb-4">
              ابق على اطلاع
              <span className="footer-heading-line"></span>
            </h4>
            <p className="footer-text mb-3">اشترك للحصول على أحدث المقالات والتحديثات.</p>
            <form className="d-flex flex-column gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                required
                className="form-control footer-input"
                placeholder="أدخل بريدك الإلكتروني"
                aria-label="البريد الإلكتروني"
              />
              <button type="submit" className="btn footer-btn rounded-pill fw-bold">
                اشترك
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="footer-bottom position-relative">
        <div className="container d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 py-4">
          <p className="footer-copy mb-0">
            © 2026 {siteInfo.name}. صنع بكل{" "}
            <i className="fa-solid fa-heart text-hero"></i> جميع الحقوق محفوظة.
          </p>
          <div className="d-flex gap-4">
            <a href="#" className="footer-link footer-copy">سياسة الخصوصية</a>
            <a href="#" className="footer-link footer-copy">شروط الخدمة</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
