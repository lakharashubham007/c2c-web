"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getPublicNewsApi } from "@/services/apis/newsApi";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";

if (typeof window !== "undefined") {
  window.$ = window.jQuery = require("jquery");
}

const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
  ssr: false,
});

const NewsTicker = () => {
  const [breakingNews, setBreakingNews] = useState([]);
  const [visible, setVisible] = useState(true);

  const fetchBreakingNews = async () => {
    try {
      const res = await getPublicNewsApi();
      if (res?.success && Array.isArray(res.news)) {
        const filtered = res.news.filter(
          (n) => n.isBreaking && n.isPublished
        );
        setBreakingNews(filtered);
      }
    } catch (err) {
      console.error("Breaking news fetch failed", err);
    }
  };

  useEffect(() => {
    fetchBreakingNews();
  }, []);

  if (!visible || !breakingNews.length) return null;

  return (
    <div className="container">
      <div className="breaking-bar">
        {/* LABEL */}
        <span className="label">BREAKING NEWS</span>
        <span className="divider"></span>
        {/* TICKER */}
        <div className="ticker">
          <OwlCarousel
            items={1}
            loop
            autoplay
            autoplayTimeout={4000}
            dots={false}
            nav={false}
            animateOut="fadeOut"
            animateIn="fadeIn"
          >
            {breakingNews.map((item) => (
              <div className="item" key={item._id}>
                <Link href={`/news/${item.slug}`}>
                  {item.breakingShortTitle || item.title}
                </Link>
              </div>
            ))}
          </OwlCarousel>
        </div>

        {/* CLOSE */}
        <button className="close" onClick={() => setVisible(false)}>
          ✕
        </button>
      </div>

      {/* 🔥 INLINE CSS (NO GLOBAL FILE) */}
      <style jsx>{`
/* ===============================
   BREAKING NEWS BAR
================================ */

.breaking-bar {
  display: flex;
  align-items: center;
  background: #e60000;
  border-radius: 30px;
  padding: 10px 18px;
  margin: 10px 0;
  color: #ffffff;
  overflow: hidden;
}

/* LABEL */
.label {
  color: #ffffff;
  font-weight: 900;
  font-size: 15px;
  white-space: nowrap;
  letter-spacing: 0.6px;
  font-style: italic;
  transform: skewX(-10deg);
  flex-shrink: 0;
}

/* DIVIDER */
.divider {
  width: 2px;
  height: 22px;
  background: rgba(255, 255, 255, 0.95);
  margin: 0 14px;
  border-radius: 2px;
  flex-shrink: 0;
}

/* TICKER */
.ticker {
  flex: 1;
  min-width: 0; /* 🔥 VERY IMPORTANT FOR FLEX */
  overflow: hidden;
}

/* OWL TEXT */
:global(.breaking-bar .owl-item a) {
  color: #ffffff !important;
  font-size: 15px;
  font-weight: 900;
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
}

/* REMOVE OWL SPACING */
:global(.breaking-bar .owl-stage-outer),
:global(.breaking-bar .owl-item),
:global(.breaking-bar .item) {
  padding: 0 !important;
  margin: 0 !important;
}

/* CLOSE BUTTON */
.close {
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 18px;
  font-weight: 900;
  cursor: pointer;
  margin-left: 14px;
  flex-shrink: 0;
}

/* ===============================
   MOBILE RESPONSIVE (NO DESIGN CHANGE)
================================ */
@media (max-width: 768px) {
  .breaking-bar {
    border-radius: 14px;
    padding: 8px 10px;
  }

  .label {
    font-size: 12px;
  }

  .divider {
    height: 16px;
    margin: 0 8px;
  }

  :global(.breaking-bar .owl-item a) {
    font-size: 13px;
    white-space: normal;   /* 🔥 ALLOW WRAP ON MOBILE */
    line-height: 1.4;
  }

  .close {
    font-size: 16px;
    margin-left: 8px;
  }
}

/* ===============================
   VERY SMALL DEVICES
================================ */
@media (max-width: 480px) {
  .breaking-bar {
    padding: 6px 8px;
  }

  .label {
    font-size: 11px;
  }

  :global(.breaking-bar .owl-item a) {
    font-size: 12px;
  }
}
`}</style>




    </div>
  );
};

export default NewsTicker;
