import React, { useEffect } from 'react'
import { useParams, Link } from 'react-router'
import data from '../../data/posts.json'
import Navbar from './../../components/Navbar/Navbar';
import Footer from './../../components/Footer/Footer';
import formatDate from '../../utils/formatDate';
import './blogDetails.css';

export default function Blog_details() {
  const {slug} = useParams()
  const post = data.posts.find((post) => post.slug === slug)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [slug])

 if(!post){
  return <h2>post not found</h2>
 }

  const blocks = post.content.split("\n\n")

  const intro = []
  const sections = []

  blocks.forEach((block) => {
    if (block.startsWith("## ")) {
      sections.push({ title: block.replace("## ", ""), paragraphs: [] })
    } else if (sections.length === 0) {
      intro.push(block)
    } else {
      sections[sections.length - 1].paragraphs.push(block)
    }
  })

  const shortDate = new Date(post.date).toLocaleDateString("ar-EG", { day: "numeric", month: "long" })

  const pageUrl = window.location.href
  const shareText = encodeURIComponent(post.title)
  const shareUrl = encodeURIComponent(pageUrl)

  const relatedPosts = data.posts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3)

  return (
   <>
   <Navbar/>

   <section
     className="details-hero position-relative d-flex align-items-end"
     style={{ backgroundImage: `url(${post.image})` }}
   >
     <div className="details-hero-overlay position-absolute top-0 start-0 w-100 h-100"></div>

     <nav className="details-breadcrumb position-absolute top-0 start-0 m-4 d-flex align-items-center gap-2 rounded-pill px-3 py-2">
       <Link to="/" className="details-breadcrumb-link" aria-label="الرئيسية">
         <i className="fa-solid fa-house"></i>
       </Link>
       <i className="fa-solid fa-chevron-left details-breadcrumb-sep"></i>
       <Link to="/blog" className="details-breadcrumb-link">المدونة</Link>
       <i className="fa-solid fa-chevron-left details-breadcrumb-sep"></i>
       <span className="text-hero">{post.category}</span>
     </nav>

     <div className="container position-relative pb-5">
       <div className="details-hero-content">
         <div className="details-meta d-flex flex-wrap align-items-center gap-3 mb-4">
           <span className="details-category rounded-pill px-3 py-2 fw-bold">{post.category}</span>
           <span className="d-inline-flex align-items-center gap-2">
             <i className="fa-regular fa-calendar"></i>
             {formatDate(post.date)}
           </span>
           <span className="d-inline-flex align-items-center gap-2">
             <i className="fa-regular fa-clock"></i>
             {post.readTime}
           </span>
         </div>

         <h1 className="details-title fw-bold text-white mb-4">{post.title}</h1>

         <div className="details-author d-inline-flex align-items-center gap-3 rounded-4 p-3">
           <img
             src={post.author.avatar}
             alt={post.author.name}
             className="details-author-avatar rounded-circle"
           />
           <div>
             <div className="fw-bold text-white">{post.author.name}</div>
             <div className="details-author-role">{post.author.role}</div>
           </div>
         </div>
       </div>
     </div>
   </section>

   <section className="details-body py-5">
     <div className="container py-4">
       <div className="row g-5">
         <div className="col-lg-9">
           <div className="details-excerpt rounded-4 p-4 mb-5">
             <p className="mb-0 fst-italic">"{post.excerpt}"</p>
           </div>

           {intro.map((text, i) => (
             <p className="details-paragraph mb-5" key={i}>{text}</p>
           ))}

           {sections.map((section, i) => (
             <div id={`section-${i + 1}`} className="details-section mb-5" key={i}>
               <h2 className="details-heading d-flex align-items-center gap-3 fw-bold text-white mb-4">
                 <span className="details-heading-icon d-inline-flex align-items-center justify-content-center rounded-3">
                   <i className="fa-solid fa-camera"></i>
                 </span>
                 {section.title}
               </h2>
               {section.paragraphs.map((text, j) => (
                 <p className="details-paragraph mb-3" key={j}>{text}</p>
               ))}
             </div>
           ))}

           <div className="details-box rounded-4 p-4 mb-4">
             <h3 className="details-box-title d-flex align-items-center gap-3 fw-bold text-white mb-4">
               <span className="details-box-icon d-inline-flex align-items-center justify-content-center rounded-3">
                 <i className="fa-solid fa-tags"></i>
               </span>
               الوسوم
             </h3>
             <div className="d-flex flex-wrap gap-2">
               {post.tags.map((tag) => (
                 <span className="details-tag rounded-pill px-3 py-2" key={tag}>#{tag}</span>
               ))}
             </div>
           </div>

           <div className="details-box rounded-4 p-4 mb-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
             <h3 className="details-box-title d-flex align-items-center gap-3 fw-bold text-white mb-0">
               <span className="details-box-icon d-inline-flex align-items-center justify-content-center rounded-3">
                 <i className="fa-solid fa-share-nodes"></i>
               </span>
               شارك المقال
             </h3>
             <div className="d-flex gap-2">
               <a
                 href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
                 target="_blank"
                 rel="noreferrer"
                 className="details-share d-flex align-items-center justify-content-center rounded-3"
                 aria-label="X"
               >
                 <i className="fa-brands fa-x-twitter"></i>
               </a>
               <a
                 href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                 target="_blank"
                 rel="noreferrer"
                 className="details-share d-flex align-items-center justify-content-center rounded-3"
                 aria-label="LinkedIn"
               >
                 <i className="fa-brands fa-linkedin-in"></i>
               </a>
               <a
                 href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
                 target="_blank"
                 rel="noreferrer"
                 className="details-share d-flex align-items-center justify-content-center rounded-3"
                 aria-label="WhatsApp"
               >
                 <i className="fa-brands fa-whatsapp"></i>
               </a>
               <button
                 type="button"
                 className="details-share d-flex align-items-center justify-content-center rounded-3"
                 aria-label="نسخ الرابط"
                 onClick={() => navigator.clipboard.writeText(pageUrl)}
               >
                 <i className="fa-solid fa-link"></i>
               </button>
             </div>
           </div>

           <div className="details-box rounded-4 p-4 d-flex align-items-center gap-4">
             <img
               src={post.author.avatar}
               alt={post.author.name}
               className="details-writer-avatar rounded-4"
             />
             <div>
               <div className="details-writer-label fw-bold mb-1">كاتب المقال</div>
               <h3 className="details-writer-name fw-bold text-white mb-1">{post.author.name}</h3>
               <div className="details-writer-role mb-3">{post.author.role}</div>
               <p className="details-writer-bio mb-0">
                 {post.author.role} شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.
               </p>
             </div>
           </div>
         </div>

         <div className="col-lg-3 order-first order-lg-0">
           <div className="details-sidebar d-flex flex-column gap-4">
             <div className="details-box rounded-4 p-4">
               <h3 className="details-box-title d-flex align-items-center gap-3 fw-bold text-white mb-4">
                 <span className="details-box-icon d-inline-flex align-items-center justify-content-center rounded-3">
                   <i className="fa-solid fa-list"></i>
                 </span>
                 محتويات المقال
               </h3>
               <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                 {sections.map((section, i) => (
                   <li key={i}>
                     <a href={`#section-${i + 1}`} className="details-toc-link d-flex align-items-center gap-3 rounded-3 px-2 py-2">
                       <span className="details-toc-num d-inline-flex align-items-center justify-content-center rounded-2">
                         {i + 1}
                       </span>
                       {section.title}
                     </a>
                   </li>
                 ))}
               </ul>
             </div>

             <div className="details-box rounded-4 p-4">
               <div className="row g-3">
                 <div className="col-6">
                   <div className="details-stat h-100 rounded-3 text-center p-3">
                     <i className="fa-regular fa-clock text-hero mb-2"></i>
                     <div className="fw-bold text-white">{post.readTime}</div>
                     <div className="details-stat-label">وقت القراءة</div>
                   </div>
                 </div>
                 <div className="col-6">
                   <div className="details-stat h-100 rounded-3 text-center p-3">
                     <i className="fa-regular fa-calendar text-hero mb-2"></i>
                     <div className="fw-bold text-white">{shortDate}</div>
                     <div className="details-stat-label">تاريخ النشر</div>
                   </div>
                 </div>
               </div>
             </div>

             <div className="details-cta rounded-4 p-4 text-center">
               <span className="details-cta-icon d-inline-flex align-items-center justify-content-center rounded-3 mb-3">
                 <i className="fa-solid fa-envelope"></i>
               </span>
               <h3 className="details-box-title fw-bold text-white mb-2">لا تفوّت جديدنا</h3>
               <p className="details-stat-label mb-4">اشترك للحصول على أحدث المقالات</p>
               <Link to="/blog" className="btn details-cta-btn w-100 fw-bold">تصفح المزيد</Link>
             </div>
           </div>
         </div>
       </div>
     </div>
   </section>

   {relatedPosts.length > 0 && (
     <section className="related-section pb-5">
       <div className="container">
         <div className="related-inner pt-5">
           <div className="d-flex align-items-center justify-content-between mb-5">
             <div className="d-flex align-items-center gap-3">
               <span className="details-box-icon related-icon d-inline-flex align-items-center justify-content-center rounded-3">
                 <i className="fa-solid fa-images"></i>
               </span>
               <div>
                 <h2 className="related-title fw-bold text-white mb-1">مقالات قد تعجبك</h2>
                 <p className="related-text mb-0">استكشف المزيد من المحتوى المميز</p>
               </div>
             </div>
             <Link to="/blog" className="related-all d-inline-flex align-items-center gap-2">
               عرض الكل
               <i className="fa-solid fa-arrow-left"></i>
             </Link>
           </div>

           <div className="row g-4">
             {relatedPosts.map((item) => (
               <div className="col-md-6 col-lg-4" key={item.id}>
                 <Link
                   to={`/blog/${item.slug}`}
                   className="related-card d-flex flex-column h-100 rounded-4 overflow-hidden text-decoration-none"
                   onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
                 >
                   <div className="related-img-wrap position-relative overflow-hidden">
                     <img src={item.image} alt={item.title} className="related-img w-100 h-100" />
                     <span className="related-category position-absolute top-0 start-0 m-3 rounded-pill px-3 py-1 fw-bold">
                       {item.category}
                     </span>
                   </div>

                   <div className="d-flex flex-column flex-grow-1 p-4">
                     <h3 className="related-card-title fw-bold text-white mb-3">{item.title}</h3>
                     <div className="related-meta d-flex align-items-center justify-content-between mt-auto">
                       <span className="d-inline-flex align-items-center gap-2">
                         <img
                           src={item.author.avatar}
                           alt={item.author.name}
                           className="related-avatar rounded-circle"
                         />
                         {item.author.name}
                       </span>
                       <span>{item.readTime}</span>
                     </div>
                   </div>
                 </Link>
               </div>
             ))}
           </div>
         </div>
       </div>
     </section>
   )}

   <Footer/>
   </>
  )
}
