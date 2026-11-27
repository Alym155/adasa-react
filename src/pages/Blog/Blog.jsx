import React, { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./blog.css";
import data from "../../data/posts.json";
import ArticleCard from "../../components/ArticleCard/ArticleCard";

const categories = data.categories;
const pageSize = 6;

export default function Blog() {
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("grid");

  const hasFilters = search !== "" || category !== "all";

  function clearFilters() {
    setSearch("");
    setCategory("all");
    setPage(1);
  }

  const term = search.toLowerCase();

  const searchedPosts = data.posts.filter(
    (post) =>
      post.title.toLowerCase().includes(term) ||
      post.author.name.toLowerCase().includes(term) ||
      post.content.toLowerCase().includes(term),

  );

  const filteredPosts =
    category === "all"
      ? searchedPosts
      : searchedPosts.filter((post) => post.category === category);

  const pageCount = Math.ceil(filteredPosts.length / pageSize);

  const from = (page - 1) * pageSize;
  const to = from + pageSize;
  const pagePosts = filteredPosts.slice(from, to);

  const pages = [];
  for (let i = 1; i <= pageCount; i++) {
    pages.push(
      <li className={i === page ? "page-item active" : "page-item"} key={i}>
        <button className="page-link" onClick={() => setPage(i)}>
          {i}
        </button>
      </li>,
    );
  }

  return (
    <>
      <Navbar />
      {/* first section  */}
      <section className="hero-section position-relative overflow-hidden d-flex align-items-center">
        <div className="hero-glow position-absolute top-0 start-0 w-100 h-100"></div>
        <div className="grid-bg position-absolute top-0 start-0 w-100 h-100"></div>

        <div className="container position-relative py-5 text-center">
          <span className="hero-badge d-inline-flex align-items-center gap-2 rounded-pill px-3 py-2 mb-4">
            <span className="hero-badge-dot rounded-circle"></span>
            مدونتنا
          </span>

          <h1 className="hero-title fw-bold text-white mb-4">
            استكشف <span className="text-hero">مقالاتنا</span>
          </h1>

          <p className="hero-text mx-auto mb-5">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </section>

      {/* secound section */}
      <section className="blog-section">
        {/* buttons and serch  */}
        <div className="blog-toolbar d-flex justify-content-between align-items-center py-3">
          <div className="position-relative">
            <input
              className="form-control me-2 blog-search"
              type="search"
              placeholder="ابحث في المقالات..."
              aria-label="Search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
            <i className="fa-solid fa-magnifying-glass blog-search-icon position-absolute top-50 translate-middle-y"></i>
          </div>

          <div className="d-flex gap-2 flex-wrap justify-content-center">
            <button
              className={
                category === "all" ? "btn filter-btn active" : "btn filter-btn"
              }
              onClick={() => {
                setCategory("all");
                setPage(1);
              }}
            >
              جميع المقالات
            </button>
            {categories.map((cat) => (
              <button
                key={cat.name}
                className={
                  category === cat.name
                    ? "btn filter-btn active"
                    : "btn filter-btn"
                }
                onClick={() => {
                  setCategory(cat.name);
                  setPage(1);
                }}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* articles section  */}
        <div className="mt-5">
          <div className="d-flex align-items-center justify-content-between mb-4">
            <p className="results-count mb-0">
              عرض <span className="fw-bold text-white">{filteredPosts.length}</span> مقالات
            </p>

            <div className="d-flex align-items-center gap-3">
              <div className="view-toggle d-flex gap-1 p-1 rounded-3">
                <button
                  type="button"
                  className={view === "grid" ? "view-btn active" : "view-btn"}
                  onClick={() => setView("grid")}
                  aria-label="عرض شبكي"
                >
                  <i className="fa-solid fa-table-cells-large"></i>
                </button>
                <button
                  type="button"
                  className={view === "list" ? "view-btn active" : "view-btn"}
                  onClick={() => setView("list")}
                  aria-label="عرض قائمة"
                >
                  <i className="fa-solid fa-bars"></i>
                </button>
              </div>

              {hasFilters && (
                <button type="button" className="clear-btn d-inline-flex align-items-center gap-2" onClick={clearFilters}>
                  <i className="fa-solid fa-xmark"></i>
                  مسح الفلاتر
                </button>
              )}
            </div>
          </div>

          <div className={view === "list" ? "row g-4 list-view" : "row g-4"}>
            {pagePosts.map((post) => (
              <div className={view === "list" ? "col-12" : "col-md-6 col-lg-4"} key={post.id}>
                <ArticleCard post={post} />
              </div>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <p className="text-center text-secondary py-5">
              لا توجد مقالات مطابقة للبحث
            </p>
          )}
        </div>

        {/* pagination */}
        {pageCount > 0 && (
        <nav className="d-flex justify-content-center mt-5">
          <ul className="pagination blog-pagination">
            <li
              className={
                page === 1
                  ? "page-item page-arrow disabled"
                  : "page-item page-arrow"
              }
            >
              <button className="page-link" onClick={() => setPage(page - 1)}>
                <i className="fa-solid fa-chevron-right"></i>
              </button>
            </li>

            {pages}

            <li
              className={
                page === pageCount
                  ? "page-item page-arrow disabled"
                  : "page-item page-arrow"
              }
            >
              <button className="page-link" onClick={() => setPage(page + 1)}>
                <i className="fa-solid fa-chevron-left"></i>
              </button>
            </li>
          </ul>
        </nav>
        )}
      </section>

      <Footer />
    </>
  );
}
