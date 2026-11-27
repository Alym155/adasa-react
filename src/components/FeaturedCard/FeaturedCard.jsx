import React from "react";
import "./featuredCard.css";
import formatDate from "../../utils/formatDate";
import { Link } from "react-router";

export default function FeaturedCard({ post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="d-block text-decoration-none">
    <article className="featured-card row g-0 rounded-4 overflow-hidden">
      <div className="col-md-6 position-relative featured-card-img-wrap">
        <img
          src={post.image}
          alt={post.title}
          className="featured-card-img w-100 h-100"
        />
        <span className="featured-card-star position-absolute top-0 start-0 m-3 rounded-pill d-inline-flex align-items-center gap-1 px-3 py-1">
          <i className="fa-solid fa-star"></i>
          مميز
        </span>
      </div>

      <div className="col-md-6 d-flex flex-column p-4 p-lg-5">
        <div className="d-flex align-items-center gap-3 mb-3">
          <span className="featured-card-category rounded-pill px-3 py-1">
            {post.category}
          </span>
          <span className="featured-card-meta d-inline-flex align-items-center gap-1">
            <i className="fa-regular fa-clock"></i>
            {post.readTime}
          </span>
        </div>

        <h3 className="featured-card-title fw-bold text-white mb-3">
          {post.title}
        </h3>
        <p className="featured-card-excerpt mb-4">{post.excerpt}</p>

        <div className="d-flex align-items-center justify-content-between mt-auto">
          <div className="d-flex align-items-center gap-3">
            <div className="position-relative">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                width="48"
                height="48"
                className="featured-card-avatar rounded-circle"
              />
              <span className="featured-card-avatar-dot position-absolute bottom-0 end-0 rounded-circle"></span>
            </div>
            <div>
              <div className="text-white fw-bold featured-card-author">
                {post.author.name}
              </div>
              <div className="featured-card-meta">{formatDate(post.date)}</div>
            </div>
          </div>

          <span className="featured-card-link d-inline-flex align-items-center gap-2 fw-bold">
            اقرأ المقال
            <i className="fa-solid fa-arrow-left"></i>
          </span>
        </div>
      </div>
    </article>
    </Link>
  );
}
