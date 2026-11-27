import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import "./home.css";
import { Link } from "react-router";
import FeaturedCard from "../../components/FeaturedCard/FeaturedCard";
import ArticleCard from "../../components/ArticleCard/ArticleCard";
import Footer from "../../components/Footer/Footer";
import data from "../../data/posts.json";

const featuredPosts = data.posts.filter((post) => post.featured);

const latestPosts = data.posts
  .filter((post) => !post.featured)
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .slice(0, 3);

const subscriberAvatars = [...new Set(data.posts.map((post) => post.author.avatar))].slice(0, 3);

const categoryIcons = {
  "إضاءة": "fa-sun",
  "بورتريه": "fa-user",
  "مناظر طبيعية": "fa-mountain-sun",
  "تقنيات": "fa-sliders",
  "معدات": "fa-camera",
};

export default function Home() {
  return (
    <>
      <Navbar />

      <section className="hero-section position-relative overflow-hidden min-vh-100 d-flex align-items-center">
        <div className="hero-glow position-absolute top-0 start-0 w-100 h-100"></div>
        <div className="grid-bg position-absolute top-0 start-0 w-100 h-100"></div>

        <div className="container position-relative py-5 text-center">
          <span className="hero-badge d-inline-flex align-items-center gap-2 rounded-pill px-3 py-2 mb-4">
            <span className="hero-badge-dot rounded-circle"></span>
            <span className="hero-badge-dot rounded-circle opacity-50"></span>
            مرحباً بك في عدسة
          </span>

          <h1 className="hero-title fw-bold text-white mb-4">
            اكتشف <span className="text-hero">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>

          <p className="hero-text mx-auto mb-5">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className="d-flex flex-wrap justify-content-center gap-3 mb-5">
            <a
              href="#"
              className="btn hero-btn-primary rounded-pill d-inline-flex align-items-center gap-2"
            >
              استكشف المقالات
              <i className="fa-solid fa-arrow-left"></i>
            </a>
            <a
              href="#"
              className="btn hero-btn-outline rounded-pill d-inline-flex align-items-center gap-2"
            >
              <i className="fa-solid fa-circle-info"></i>
              اعرف المزيد
            </a>
          </div>

          <div className="row g-3 justify-content-center hero-stats mx-auto">
            <div className="col-6 col-md-3">
              <div className="stat-card h-100 rounded-4 p-3">
                <i className="fa-solid fa-newspaper stat-icon mb-2"></i>
                <div className="stat-number fw-bold" dir="ltr">
                  50+
                </div>
                <div className="stat-label">مقالة</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-card h-100 rounded-4 p-3">
                <i className="fa-solid fa-users stat-icon mb-2"></i>
                <div className="stat-number fw-bold">+10ألف</div>
                <div className="stat-label">قارئ</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-card h-100 rounded-4 p-3">
                <i className="fa-solid fa-folder-open stat-icon mb-2"></i>
                <div className="stat-number fw-bold">4</div>
                <div className="stat-label">تصنيفات</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-card h-100 rounded-4 p-3">
                <i className="fa-solid fa-pen-nib stat-icon mb-2"></i>
                <div className="stat-number fw-bold">6</div>
                <div className="stat-label">كاتب</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-section position-relative overflow-hidden py-5">
        <div className="featured-glow position-absolute top-0 start-0 h-100"></div>

        <div className="container position-relative py-5">
          <div className="d-flex flex-column flex-md-row align-items-start align-items-md-end justify-content-between gap-4 mb-5">
            <div>
              <span className="section-badge d-inline-flex align-items-center gap-2 rounded-pill px-3 py-1 mb-3">
                <span className="hero-badge-dot rounded-circle"></span>
                <span className="hero-badge-dot rounded-circle opacity-50"></span>
                مميز
              </span>
              <h2 className="section-title fw-bold text-white mb-3">
                مقالات مختارة
              </h2>
              <p className="section-text mb-0">محتوى منتقى لبدء رحلة تعلمك</p>
            </div>

            <Link
              to="#"
              className="btn view-all-btn d-inline-flex align-items-center gap-2"
            >
              عرض الكل
              <i className="fa-solid fa-chevron-left"></i>
            </Link>
          </div>

          <div className="d-flex flex-column gap-4">
            {featuredPosts.map((post) => (
              <FeaturedCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="categories-section py-5">
        <div className="container py-5">
          <div className="text-center mb-5">
            <span className="section-badge d-inline-flex align-items-center gap-2 rounded-pill px-3 py-1 mb-3">
              <span className="hero-badge-dot rounded-circle"></span>
              <span className="hero-badge-dot rounded-circle opacity-50"></span>
              التصنيفات
            </span>
            <h2 className="section-title fw-bold text-white mb-3">
              استكشف حسب الموضوع
            </h2>
            <p className="section-text mb-0">اعثر على محتوى مصمم حسب اهتماماتك</p>
          </div>

          <div className="row g-4">
            {data.categories.map((category) => (
              <div className="col-6 col-md-4 col-lg-3" key={category.name}>
                <a href="#" className="category-card position-relative overflow-hidden d-block h-100 rounded-4 p-4 text-decoration-none">
                  <span className="category-arrow position-absolute top-50 end-0 d-inline-flex align-items-center justify-content-center rounded-circle">
                    <i className="fa-solid fa-chevron-left"></i>
                  </span>
                  <span className="category-icon d-inline-flex align-items-center justify-content-center rounded-3 mb-4">
                    <i className={`fa-solid ${categoryIcons[category.name] || "fa-camera"}`}></i>
                  </span>
                  <h3 className="category-name fw-bold text-white mb-1">{category.name}</h3>
                  <span className="category-count">{category.count} مقالة</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="latest-section position-relative overflow-hidden py-5">
        <div className="latest-glow position-absolute top-0 end-0 h-100"></div>

        <div className="container position-relative py-5">
          <div className="d-flex flex-column flex-md-row align-items-start align-items-md-end justify-content-between gap-4 mb-5">
            <div>
              <span className="section-badge d-inline-flex align-items-center gap-2 rounded-pill px-3 py-1 mb-3">
                <span className="hero-badge-dot rounded-circle"></span>
                <span className="hero-badge-dot rounded-circle opacity-50"></span>
                الأحدث
              </span>
              <h2 className="section-title fw-bold text-white mb-3">أحدث المقالات</h2>
              <p className="section-text mb-0">محتوى جديد طازج من المطبعة</p>
            </div>

            <a href="#" className="latest-all-link d-inline-flex align-items-center gap-2 fw-bold">
              عرض جميع المقالات
              <i className="fa-solid fa-arrow-left"></i>
            </a>
          </div>

          <div className="row g-4">
            {latestPosts.map((post) => (
              <div className="col-md-6 col-lg-4" key={post.id}>
                <ArticleCard post={post} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="newsletter-section position-relative overflow-hidden py-5">
        <div className="newsletter-glow position-absolute top-0 start-50 translate-middle-x"></div>

        <div className="container position-relative py-5">
          <div className="newsletter-card mx-auto text-center rounded-4 px-4 py-5 p-md-5">
            <span className="newsletter-icon d-inline-flex align-items-center justify-content-center rounded-3 mb-4">
              <i className="fa-regular fa-envelope"></i>
            </span>

            <h2 className="newsletter-title fw-bold text-white mb-3">
              اشترك في <span className="text-hero">نشرتنا الإخبارية</span>
            </h2>
            <p className="section-text mb-4">
              احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
            </p>

            <form
              className="newsletter-form d-flex flex-column flex-sm-row gap-3 mx-auto mb-4"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                className="form-control newsletter-input flex-grow-1"
                placeholder="أدخل بريدك الإلكتروني"
                aria-label="البريد الإلكتروني"
              />
              <button type="submit" className="btn newsletter-btn fw-bold">
                اشترك الآن
              </button>
            </form>

            <div className="newsletter-proof d-flex flex-wrap align-items-center justify-content-center gap-3">
              <div className="d-flex align-items-center gap-2">
                <div className="newsletter-avatars d-flex">
                  {subscriberAvatars.map((src) => (
                    <img key={src} src={src} alt="" width="28" height="28" className="rounded-circle" />
                  ))}
                </div>
                <span>
                  انضم لـ <strong className="text-white" dir="ltr">10,000+</strong> مصور
                </span>
              </div>
              <span className="newsletter-dot rounded-circle"></span>
              <span>بدون إزعاج</span>
              <span className="newsletter-dot rounded-circle"></span>
              <span>إلغاء الاشتراك في أي وقت</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
