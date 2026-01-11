
// import dynamic from "next/dynamic";
// import "owl.carousel/dist/assets/owl.carousel.css";
// import "owl.carousel/dist/assets/owl.theme.default.css";
// import 'animate.css/animate.css'

// if (typeof window !== "undefined") {
//   window.$ = window.jQuery = require("jquery");
// }
// // This is for Next.js. On Rect JS remove this line
// const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
//   ssr: false,
// });



// const HomeFeatureCarousal = () => {
  
//   return (
//     <OwlCarousel className="owl-theme featured-carousel"
//       loop={true}
//       margin={10}
//       nav={false}
//       dots={false}
//       responsive={{
//         0: {
//           items: 1,
//           autoplay: true
//         },
//         576: {
//           items: 2
//         },
//         768: {
//           items: 2.5
//         },
//         992: {
//           items: 3.5
//         },
//         1200: {
//           items: 4
//         }
//       }}
//     >
//       <div className="news-list-item">
//         <div className="img-wrapper">
//           <a href="#" className="thumb">
//             <img
//               src="assets/images/115x85-8.jpg"
//               alt=""
//               className="img-fluid"
//             />
//             <div className="link-icon">
//               <i className="fa fa-camera" />
//             </div>
//           </a>
//         </div>
//         <div className="post-info-2">
//           <span className="post-category">Fashion</span>
//           <h5 className="mb-0">
//             <a href="#" className="title">
//               Lorem ipsum dolor sit amet, consectetur adipiscing.
//             </a>
//           </h5>
//         </div>
//       </div>
//       <div className="news-list-item">
//         <div className="img-wrapper">
//           <a href="#" className="thumb">
//             <img
//               src="assets/images/115x85-9.jpg"
//               alt=""
//               className="img-fluid"
//             />
//             <div className="link-icon">
//               <i className="fa fa-camera" />
//             </div>
//           </a>
//         </div>
//         <div className="post-info-2">
//           <span className="post-category">Sports</span>
//           <h5 className="mb-0">
//             <a href="#" className="title">
//               Proin quis massa tincidunt justo cursus dapibus.
//             </a>
//           </h5>
//         </div>
//       </div>
//       <div className="news-list-item">
//         <div className="img-wrapper">
//           <a href="#" className="thumb">
//             <img
//               src="assets/images/115x85-3.jpg"
//               alt=""
//               className="img-fluid"
//             />
//             <div className="link-icon">
//               <i className="fa fa-camera" />
//             </div>
//           </a>
//         </div>
//         <div className="post-info-2">
//           <span className="post-category">Travel</span>
//           <h5 className="mb-0">
//             <a href="#" className="title">
//               Nulla hendrerit dui in erat varius vestibulum.
//             </a>
//           </h5>
//         </div>
//       </div>
//       <div className="news-list-item">
//         <div className="img-wrapper">
//           <a href="#" className="thumb">
//             <img
//               src="assets/images/115x85-10.jpg"
//               alt=""
//               className="img-fluid"
//             />
//             <div className="link-icon">
//               <i className="fa fa-camera" />
//             </div>
//           </a>
//         </div>
//         <div className="post-info-2">
//           <span className="post-category">Business</span>
//           <h5 className="mb-0">
//             <a href="#" className="title">
//               Maecenas dictum lacus in bibendum commodo.
//             </a>
//           </h5>
//         </div>
//       </div>
//     </OwlCarousel>
//   );
// };

// export default HomeFeatureCarousal;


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

const HomeFeatureCarousal = ({ data = [] }) => {
  if (!data.length) return null;

  const getImage = (item) =>
    item?.thumbnail
      ? `${apis.baseurl.Baseimageurl}${item.thumbnail || item.cover_image}`
      : "/assets/images/default-news.jpg";

  return (
    <OwlCarousel
      className="owl-theme featured-carousel"
      loop
      margin={10}
      nav={false}
      dots={false}
      responsive={{
        0: { items: 1, autoplay: true },
        576: { items: 2 },
        768: { items: 2.5 },
        992: { items: 3.5 },
        1200: { items: 4 },
      }}
    >
      {data.map((item) => (
        <div className="news-list-item" key={item._id}>
          <div className="img-wrapper">
            <Link href={`/news/${item.slug}`} className="thumb">
              <img
                src={getImage(item)}
                alt={item.title}
                className="img-fluid"
              />
              <div className="link-icon">
                <i className="fa fa-camera" />
              </div>
            </Link>
          </div>

          <div className="post-info-2">
            <span className="post-category">
              {item?.categoryId?.categoryName}
            </span>

            <h5 className="mb-0">
              <Link href={`/news/${item.slug}`} className="title">
                {item.title}
              </Link>
            </h5>
          </div>
        </div>
      ))}
    </OwlCarousel>
  );
};

export default HomeFeatureCarousal;
