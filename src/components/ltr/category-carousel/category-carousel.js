"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import { getPublicCategoryApi } from "@/services/apis/categoryAPi";

if (typeof window !== "undefined") {
  window.$ = window.jQuery = require("jquery");
}

const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
  ssr: false,
});

const CategoryCarousel = () => {
  const [categories, setCategories] = useState([]);

  const fetchCategories = async () => {
    try {
      const res = await getPublicCategoryApi();
      if (res?.success && Array.isArray(res.data)) {
        setCategories(res.data);
      }
    } catch (error) {
      console.error("Category fetch failed", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  if (!categories.length) return null;

  return (
    <div className="category-carousel-wrapper mb-3">
      <OwlCarousel
        className="owl-theme category-carousel"
        loop={true}
        margin={10}
        nav={true}
        dots={false}
        autoWidth={true}

        autoplay={true}               // ▶️ start auto slide
        autoplayTimeout={2500}        // ⏱ slide interval
        autoplayHoverPause={true}     // ✋ stop on hover
        smartSpeed={800}              // 🎯 smooth animation

        navText={[
          "<span class='cat-arrow left'>&#10094;</span>",
          "<span class='cat-arrow right'>&#10095;</span>",
        ]}
      >

        {categories.map((cat) => (
          <div className="item" key={cat._id}>
            <Link
              href={`/category/${cat.categorySlug}`}
              className="category-chip"
            >
              {cat.categoryName}
            </Link>
          </div>
        ))}
      </OwlCarousel>
    </div>
  );
};

export default CategoryCarousel;
