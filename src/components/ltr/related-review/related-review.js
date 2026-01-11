"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import apis from "@/services/apis";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import "animate.css/animate.css";

if (typeof window !== "undefined") {
  window.$ = window.jQuery = require("jquery");
}

const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
  ssr: false,
});

/* ================= HELPERS ================= */

const chunkArray = (arr = [], size = 3) => {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
};

const formatDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "";

/* ================= COMPONENT ================= */

const RelatedReviews = ({ relatedReview = [] }) => {
  if (!relatedReview.length) return null;

  const slides = chunkArray(relatedReview, 3);

  const optionThree = {
    items: 1,
    loop: slides.length > 1,
    dots: false,
    nav: true,
    animateOut: "fadeOut",
    animateIn: "fadeIn",
    navText: [
      "<i class='ti ti-angle-left'></i>",
      "<i class='ti ti-angle-right'></i>",
    ],
  };

  const getImage = (item) =>
    item?.thumbnail
      ? `${apis.baseurl.Baseimageurl}${item.thumbnail}`
      : "/assets/images/default-news.jpg";

  return (
    <OwlCarousel className="post-slider owl-theme" {...optionThree}>
      {slides.map((group, index) => (
        <div className="item" key={index}>
          <div className="news-grid-2">
            <div className="row row-margin">
              {group.map((item) => (
                <div
                  className="col-xs-6 col-sm-4 col-md-4 col-padding"
                  key={item._id}
                >
                  <div className="grid-item">
                    {/* IMAGE */}
                    <div className="grid-item-img">
  <Link href={`/review/${item.slug}`}>
    <img
      src={getImage(item)}
      className="img-fluid fixed-review-img"
      alt={item.title}
    />
  </Link>
</div>


                    {/* TITLE */}
                    <h5>
                      <Link href={`/review/${item.slug}`} className="title">
                        {item.title}
                      </Link>
                    </h5>

                    {/* META */}
                    <ul className="authar-info d-flex flex-wrap">
                      <li>{formatDate(item.publishDate)}</li>

                      {item.categoryId?.categoryName && (
                        <li className="hidden-sm">
                          <span className="link">
                            {item.categoryId.categoryName}
                          </span>
                        </li>
                      )}
                    </ul>

                    {/* RATING */}
                    {item.rating && (
                      <div className="reatting-2">
                        <i className="fas fa-star" />
                        <span className="ms-1">{item.rating}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
       <style>
   {`/* ===== FIXED REVIEW IMAGE SIZE ===== */

.grid-item-img {
  position: relative;
  width: 100%;
  height: 200px;        /* 🔥 FIX HEIGHT (change if needed) */
  overflow: hidden;    /* 🔥 hide extra image */
  border-radius: 6px;
}

.grid-item-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;   /* 🔥 crop image properly */
  object-position: center;
  display: block;
}

@media (max-width: 768px) {
  .grid-item-img {
    height: 160px;
  }
}

`}
 </style>
    </OwlCarousel>
  
  );
};

export default RelatedReviews;
