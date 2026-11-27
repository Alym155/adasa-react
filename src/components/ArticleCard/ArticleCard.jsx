import React from "react";
import "./articleCard.css";
import formatDate from "../../utils/formatDate";
import { Link } from "react-router";

export default function ArticleCard({ post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="d-block h-100 text-decoration-none">
    <article className="article-card h-100 d-flex flex-column rounded-4 overflow-hidden">
      <div className="article-card-img-wrap position-relative overflow-hidden">
        <img src={post.image} alt={post.title} className="article-card-img w-100 h-100" />
        <span className="article-card-category position-absolute top-0 start-0 m-3 rounded-pill px-3 py-1">
          {post.category}
        </span>
      </div>

      <div className="d-flex flex-column flex-grow-1 p-4">
        <div className="article-card-meta d-flex align-items-center gap-2 mb-3">
          <span className="d-inline-flex align-items-center gap-1">
            <i className="fa-regular fa-clock"></i>
            {post.readTime}
          </span>
          <span className="article-card-dot rounded-circle"></span>
          <span>{formatDate(post.date)}</span>
        </div>

        <h3 className="article-card-title fw-bold text-white mb-3">{post.title}</h3>
        <p className="article-card-excerpt mb-4">{post.excerpt}</p>

        <div className="article-card-footer d-flex align-items-center justify-content-between pt-3 mt-auto">
          <div className="d-flex align-items-center gap-2">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              width="40"
              height="40"
              className="article-card-avatar rounded-circle"
            />
            <div>
              <div className="article-card-author fw-bold text-white">{post.author.name}</div>
              <div className="article-card-role">{post.author.role}</div>
            </div>
          </div>

          <span className="article-card-arrow d-inline-flex align-items-center justify-content-center rounded-circle">
            <i className="fa-solid fa-chevron-left"></i>
          </span>
        </div>
      </div>
    </article>
    </Link>
  );
}
