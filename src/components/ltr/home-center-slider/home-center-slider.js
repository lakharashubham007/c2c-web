import dynamic from "next/dynamic";
import Link from "next/link";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import "animate.css/animate.css";
import apis from "@/services/apis";

if (typeof window !== "undefined") {
  window.$ = window.jQuery = require("jquery");
}

const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
  ssr: false,
});

const HomeCenterSlider = ({ data = [] }) => {
  const optionEight = {
    loop: true,
    items: 1,
    dots: true,
    animateOut: "fadeOut",
    animateIn: "fadeIn",
    autoplay: true,
    autoplayTimeout: 4000,
    autoplayHoverPause: true,
    nav: true,
    navText: [
      "<i class='ti ti-angle-left'></i>",
      "<i class='ti ti-angle-right'></i>",
    ],
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const getImage = (item) =>
    item?.cover_image
      ? `${apis.baseurl.Baseimageurl}${item.cover_image}`
      : "/assets/images/default-news.jpg";

  const getAuthor = (item) =>
    item?.authorId?.name || "Admin";

  if (!data.length) return null;

  return (
    <OwlCarousel id="owl-slider" className="owl-theme" {...optionEight}>
      {data.map((item) => (
        <div className="item" key={item._id}>
          <div className="slider-post post-height-1">
            <Link href={`/news/${item.slug}`} className="news-image">
              <img
                src={getImage(item)}
                alt={item.title}
                className="img-fluid"
              />
            </Link>

            <div className="post-text">
              <span className="post-category">
                {item?.categoryId?.name || "News"}
              </span>

              <h2>
                <Link href={`/news/${item.slug}`}>
                  {item.title}
                </Link>
              </h2>

              <ul className="align-items-center authar-info d-flex flex-wrap gap-1">
                <li>
                  By <span className="editor-name">{getAuthor(item)}</span>
                </li>
                <li>{formatDate(item.publishDateTime)}</li>
              </ul>
            </div>
          </div>
        </div>
      ))}
    </OwlCarousel>
  );
};

export default HomeCenterSlider;
