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

const RelatedArticles = ({ relatedArticle = [] }) => {
  if (!relatedArticle.length) return null;

  const slides = chunkArray(relatedArticle, 3);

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
                      <Link href={`/article/${item.slug}`}>
                        <img
                          src={getImage(item)}
                          className="img-fluid fixed-review-img"
                          alt={item.title}
                        />
                      </Link>
                    </div>

                    {/* TITLE */}
                    <h5>
                      <Link
                        href={`/article/${item.slug}`}
                        className="title"
                      >
                        {item.title}
                      </Link>
                    </h5>

                    {/* META */}
                    <ul className="authar-info d-flex flex-wrap">
                      <li>{formatDate(item.publishDate)}</li>

                      {item.sourceName && (
                        <li className="hidden-sm">
                          <span className="link">
                            {item.sourceName}
                          </span>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </OwlCarousel>
  );
};

export default RelatedArticles;
