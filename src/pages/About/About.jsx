import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./about.css";
import data from "../../data/posts.json";

const authors = data.posts.map((post) => post.author);

export default function About() {
  return (
    <>
      <Navbar />
      {/* first section */}
      <section className="hero-section position-relative overflow-hidden d-flex align-items-center">
        <div className="hero-glow position-absolute top-0 start-0 w-100 h-100"></div>
        <div className="grid-bg position-absolute top-0 start-0 w-100 h-100"></div>

        <div className="container position-relative py-5 text-center">
          <span className="hero-badge d-inline-flex align-items-center gap-2 rounded-pill px-3 py-2 mb-4">
            <span className="hero-badge-dot rounded-circle"></span>
            <span className="hero-badge-dot rounded-circle opacity-50"></span>
            من نحن
          </span>

          <h1 className="hero-title fw-bold text-white mb-4">
            مهمتنا هي <span className="text-hero">الإعلام والإلهام</span>
          </h1>

          <p className="hero-text mx-auto mb-5">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
            ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة
            المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>

          <div className="row g-3 justify-content-center hero-stats mx-auto">
            <div className="col-6 col-md-3">
              <div className="stat-card h-100 rounded-4 p-3">
                <i className="fa-solid fa-users stat-icon mb-2"></i>
                <div className="stat-number fw-bold" dir="ltr">
                  +2مليون
                </div>
                <div className="stat-label">قارئ شهرياً</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-card h-100 rounded-4 p-3">
                <i className="fa-solid fa-newspaper stat-icon mb-2"></i>
                <div className="stat-number fw-bold" dir="ltr">
                  500+
                </div>
                <div className="stat-label">مقالة منشورة</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-card h-100 rounded-4 p-3">
                <i className="fa-solid fa-pen-nib stat-icon mb-2"></i>
                <div className="stat-number fw-bold" dir="ltr">
                  50+
                </div>
                <div className="stat-label">كاتب خبير</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-card h-100 rounded-4 p-3">
                <i className="fa-solid fa-book-open stat-icon mb-2"></i>
                <div className="stat-number fw-bold" dir="ltr">
                  15+
                </div>
                <div className="stat-label">تصنيف</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* secound section */}
      <section className="values-section py-5">
        <div className="container py-5">
          <div className="text-center mb-5">
            <h2 className="values-title d-flex align-items-center justify-content-center gap-3 fw-bold text-white mb-3">
              <span className="values-title-line"></span>
              قيمنا
              <span className="values-title-line"></span>
            </h2>
            <p className="values-text mb-0">المبادئ التي توجه كل ما نقوم بإنشائه</p>
          </div>

          <div className="row g-4 values-cards mx-auto">
            <div className="col-6 col-lg-3">
              <div className="value-card h-100 text-center">
                <i className="fa-solid fa-bullseye value-icon mb-3"></i>
                <h3 className="value-title fw-bold text-white mb-2">الجودة أولاً</h3>
                <p className="value-text mb-0">محتوى مدروس ومكتوب بخبرة</p>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="value-card h-100 text-center">
                <i className="fa-solid fa-bolt value-icon mb-3"></i>
                <h3 className="value-title fw-bold text-white mb-2">تركيز عملي</h3>
                <p className="value-text mb-0">أمثلة واقعية يمكنك تطبيقها اليوم</p>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="value-card h-100 text-center">
                <i className="fa-solid fa-handshake value-icon mb-3"></i>
                <h3 className="value-title fw-bold text-white mb-2">المجتمع</h3>
                <p className="value-text mb-0">تعلم مع آلاف المصورين</p>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="value-card h-100 text-center">
                <i className="fa-solid fa-arrows-rotate value-icon mb-3"></i>
                <h3 className="value-title fw-bold text-white mb-2">دائماً محدث</h3>
                <p className="value-text mb-0">أحدث الاتجاهات وأفضل الممارسات</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="team-section py-5">
        <div className="container py-5">
          <div className="text-center mb-5">
            <span className="team-badge d-inline-flex align-items-center gap-2 rounded-pill px-3 py-2 mb-3">
              <span className="hero-badge-dot rounded-circle"></span>
              فريقنا
            </span>
            <h2 className="team-title fw-bold text-white mb-3">تعرف على كتابنا</h2>
            <p className="team-text mb-0">
              فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.
            </p>
          </div>

          <div className="row g-4 team-cards mx-auto">
            {authors.map((author) => (
              <div className="col-md-6 col-lg-4" key={author.name}>
                <div className="team-card h-100 text-center">
                  <div className="team-avatar-wrap position-relative d-inline-block mb-3">
                    <img
                      src={author.avatar}
                      alt={author.name}
                      className="team-avatar rounded-circle"
                    />
                    <span className="team-check position-absolute d-flex align-items-center justify-content-center rounded-circle">
                      <i className="fa-solid fa-check"></i>
                    </span>
                  </div>

                  <h3 className="team-name fw-bold text-white mb-1">{author.name}</h3>
                  <p className="team-role mb-3">{author.role}</p>

                  <div className="d-flex justify-content-center gap-2">
                    <a href="#" className="team-social d-flex align-items-center justify-content-center" aria-label="LinkedIn">
                      <i className="fa-brands fa-linkedin"></i>
                    </a>
                    <a href="#" className="team-social d-flex align-items-center justify-content-center" aria-label="GitHub">
                      <i className="fa-brands fa-github"></i>
                    </a>
                    <a href="#" className="team-social d-flex align-items-center justify-content-center" aria-label="X">
                      <i className="fa-brands fa-x-twitter"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
