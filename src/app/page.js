"use client"
import StickyBox from "react-sticky-box";
import './globals.css'
import NewsTicker from "@/components/ltr/news-ticker-carousal/page";
import SunnyWeather from "@/components/ltr/sunny-wether/sunny-weather";
import { useBackgroundImageLoader } from "@/components/ltr/use-background-image/use-background-image";
import Layout from "@/components/ltr/layout/layout";
import YoutubeVideo from "@/components/ltr/youtube-video/youtube-video";
import useRemoveBodyClass from "@/components/ltr/useEffect-hook/useEffect-hook";
import DatePickerComponents from "@/components/ltr/date-picker/date-picker";
import PollWidget from "@/components/ltr/poll-widget/poll";
import HomeFeatureCarousal from "@/components/ltr/home-feature-carousal/home-feature-carousal";
import HomeCenterSlider from "@/components/ltr/home-center-slider/home-center-slider";
import Tags from "@/components/ltr/tags/tags";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getPublicNewsApi } from './../services/apis/newsApi';
import apis from "@/services/apis";
import CategoryCarousel from "@/components/ltr/category-carousel/category-carousel";
import ShortNewsSection from "@/components/ltr/short-video-carousel/short-news";
import { getPublicCategoryApi } from "@/services/apis/categoryAPi";
import { getPublicLatestReviewApi } from "@/services/apis/latestReviewApi";
import { getPublicArticleApi } from './../services/apis/articleApi';

export default function Home() {
  const [news, setNews] = useState([]);
  const [categoryWise, setCategoryWise] = useState([]);
  const leftNews = news.slice(0, 3);   // LEFT
  const centerNews = news.slice(3, 7); // CENTER SLIDER (4)
  const rightNews = news.slice(7, 10); // RIGHT
  const [topStories, setTopStories] = useState([]);
  const [mostViewed, setMostViewed] = useState([]);
  const [popularNews, setPopularNews] = useState([]);
  const [categories, setCategories] = useState([]);
  const [latestReview, setLatestReview] = useState([]);
  const [trendingCategories, setTrendingCategories] = useState([]);
  const [midFeatured, setMidFeatured] = useState(null);
  const [midGrid, setMidGrid] = useState([]);
  const [politicsNews, setPoliticsNews] = useState([]);
  const [articles, setArticles] = useState([]);
  const [crimeNews, setCrimeNews] = useState([]);
  const [weather, setWeather] = useState(null);
  const [weatherError, setWeatherError] = useState(false);
  const city = "Udaipur";

  const shuffleArray = (arr = []) => [...arr].sort(() => Math.random() - 0.5);

  const fetchNews = async () => {
    try {
      const res = await getPublicNewsApi();
      if (!res?.success || !Array.isArray(res.news)) return;

      const allNews = res.news;

      // ---------------- CATEGORY WISE (RAW) ----------------
      setCategoryWise(allNews);

      // ---------------- SHUFFLED BASE ----------------
      const shuffledNews = shuffleArray(allNews);

      // ---------------- FIRST 10 (MAIN NEWS) ----------------
      const firstTen = shuffledNews.slice(0, 10);
      setNews(firstTen);

      // ---------------- NEXT 7 (MID SECTION) ----------------
      const midSectionRaw = shuffledNews.slice(10, 17); // exactly 7
      const midShuffled = shuffleArray(midSectionRaw);

      setMidFeatured(midShuffled[0] || null); // BIG
      setMidGrid(midShuffled.slice(1));       // 6 GRID

      // ---------------- VALID (PUBLISHED + NOT EXPIRED) ----------------
      const validNews = allNews.filter(
        (n) =>
          n.isPublished === true &&
          (!n.expireDateTime || new Date(n.expireDateTime) > new Date())
      );

      // ---------------- TOP STORIES ----------------
      const topStories = validNews
        .filter(
          (n) =>
            n.isTopStory === true &&
            (!n.topStoryExpireAt ||
              new Date(n.topStoryExpireAt) > new Date())
        )
        .sort((a, b) => (a.topStoryOrder ?? 0) - (b.topStoryOrder ?? 0))
        .slice(0, 5);

      setTopStories(topStories);

      // ---------------- MOST VIEWED ----------------
      const mostViewed = [...validNews]
        .sort((a, b) => (b.viewCount ?? 0) - (a.viewCount ?? 0))
        .slice(0, 5);

      setMostViewed(mostViewed);

      // ---------------- POPULAR (LATEST) ----------------
      const popularLatest = [...validNews]
        .sort(
          (a, b) =>
            new Date(b.publishDateTime) -
            new Date(a.publishDateTime)
        )
        .slice(0, 3);

      setPopularNews(popularLatest);

      // ---------------- POLITICS (LATEST 4) ----------------
      const politicsLatest = validNews
        .filter(
          (n) =>
            n.categoryId?.slug === "politics" ||
            n.categoryId?.categoryName?.toLowerCase() === "politics"
        )
        .sort(
          (a, b) =>
            new Date(b.publishDateTime) -
            new Date(a.publishDateTime)
        )
        .slice(0, 4);

      setPoliticsNews(politicsLatest);

      // ---------------- CRIME (LATEST 4) ----------------
      const crimeLatest = validNews
        .filter(
          (n) =>
            n.categoryId?.slug === "crime-news" ||
            n.categoryId?.categoryName?.toLowerCase() === "crime news"
        )
        .sort(
          (a, b) =>
            new Date(b.publishDateTime) -
            new Date(a.publishDateTime)
        )
        .slice(0, 4);

      setCrimeNews(crimeLatest);

    } catch (err) {
      console.error("News fetch failed", err);
    }
  };
  const fetchArticles = async () => {
    try {
      const res = await getPublicArticleApi();
      
      setArticles(res?.articles || []);
    } catch (err) {
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchCategoriesTopic = async () => {
    try {
      const res = await getPublicCategoryApi();
      if (res?.success && Array.isArray(res.data)) {
        setCategories(res.data);

        // 🔥 RANDOMIZE ON EVERY RELOADF
        const shuffled = [...res.data].sort(() => 0.5 - Math.random());
        // 🔥 ONLY 5 TRENDING TOPICS
        setTrendingCategories(shuffled.slice(0, 5));
      }
    } catch (error) {
      console.error("Category fetch failed", error);
    }
  };

  const fetchLatestReview = async () => {
    try {
      const res = await getPublicLatestReviewApi();
      if (res?.success && Array.isArray(res.reviews)) {
        setLatestReview(res.reviews);
      }
    } catch (error) {
      console.error("Category fetch failed", error);
    }
  };

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch(
          `https://api.weatherapi.com/v1/forecast.json?key=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}&q=${city}&days=7&aqi=no&alerts=no`
        );

        const data = await res.json();

        if (!data.current) throw new Error("Weather API failed");

        setWeather(data);
        setWeatherError(false);
      } catch (err) {
        console.error("Weather API Error:", err);
        setWeatherError(true);
      }
    };

    fetchWeather();
  }, []);

  const currentWeather = weather?.current || null;
  const today = weather?.current;
  const condition = weather?.current?.condition?.text || "";
  const weatherMap = {
    Clear: {
      icon: "wi-day-sunny",
      bg: "sunny-bg",
      text: "Sunny",
    },
    Clouds: {
      icon: "wi-day-cloudy",
      bg: "cloudy-bg",
      text: "Cloudy",
    },
    Rain: {
      icon: "wi-rain",
      bg: "rain-bg",
      text: "Rainy",
    },
    Drizzle: {
      icon: "wi-sprinkle",
      bg: "rain-bg",
      text: "Drizzle",
    },
    Thunderstorm: {
      icon: "wi-thunderstorm",
      bg: "storm-bg",
      text: "Storm",
    },
    Snow: {
      icon: "wi-snow",
      bg: "snow-bg",
      text: "Snow",
    },
    Mist: {
      icon: "wi-fog",
      bg: "fog-bg",
      text: "Fog",
    },
  };

  const getWeatherIcon = (text = "") => {
    const c = text.toLowerCase();
    if (c.includes("cloud")) return "wi-day-cloudy";
    if (c.includes("rain")) return "wi-rain";
    if (c.includes("storm") || c.includes("thunder")) return "wi-thunderstorm";
    if (c.includes("snow")) return "wi-snow";
    if (c.includes("fog") || c.includes("mist")) return "wi-fog";
    return "wi-day-sunny";
  };

  const normalized = condition.toLowerCase();

  let weatherUI = weatherMap.Clear;

  if (normalized.includes("cloud")) weatherUI = weatherMap.Clouds;
  if (normalized.includes("rain")) weatherUI = weatherMap.Rain;
  if (normalized.includes("drizzle")) weatherUI = weatherMap.Drizzle;
  if (normalized.includes("storm") || normalized.includes("thunder"))
    weatherUI = weatherMap.Thunderstorm;
  if (normalized.includes("snow")) weatherUI = weatherMap.Snow;
  if (normalized.includes("mist") || normalized.includes("fog"))
    weatherUI = weatherMap.Mist;

  useEffect(() => {
    fetchNews();
    fetchCategoriesTopic();
    fetchLatestReview();
  }, []);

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

  const renderStars = (rating) => {
    const safeRating = Number(rating);

    if (isNaN(safeRating) || safeRating <= 0) {
      return (
        <>
          {[...Array(5)].map((_, i) => (
            <i key={i} className="fa fa-star-o" />
          ))}
        </>
      );
    }

    const fullStars = Math.floor(safeRating);
    const halfStar = safeRating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
      <>
        {[...Array(fullStars)].map((_, i) => (
          <i key={`f-${i}`} className="fa fa-star" />
        ))}

        {halfStar && <i className="fa fa-star-half-o" />}

        {[...Array(emptyStars)].map((_, i) => (
          <i key={`e-${i}`} className="fa fa-star-o" />
        ))}
      </>
    );
  };
  const trimText = (text, words = 25) => {
    if (!text) return "";
    const arr = text.split(" ");
    return arr.length > words
      ? arr.slice(0, words).join(" ") + "..."
      : text;
  };

  const formatRank = (index) =>
    String(index + 1).padStart(2, "0");


  useEffect(() => {
    // Your logic for setting dir attribute using JavaScript
    // For example:
    document.documentElement.removeAttribute('dir', 'rtl');
  }, []);
  {/* *** ADD AND REMOVE CLASS ON BODY TAG *** */ }
  useRemoveBodyClass(['home-nine'], ['home-six', 'home-seven', 'home-two', 'boxed-layout', 'layout-rtl']);
  {/* *** IMPORT BACKGROUND IMAGE *** */ }
  useBackgroundImageLoader()
  return (
    <Layout>
      {/* *** START PAGE MAIN CONTENT *** */}
      <main className="page_main_wrapper">
        {/* START NEWSTRICKER */}

        {/* Tranding News */}
        <NewsTicker />
        {/*  END OF /. NEWSTRICKER */}

        <div className="container">
          <CategoryCarousel />
        </div>

        {/* START FEATURE SECTION */}
        {/* categorywise  news */}
        <div
          className="bg-img feature-section py-4 py-lg-3 py-xl-4"
          data-image-src="assets/images/bg-shape.png"
        >
          <div className="container">
            <HomeFeatureCarousal data={categoryWise} />
          </div>
        </div>


        {/* END OF /. FEATURE SECTION */}
        {/* START POST BLOCK SECTION */}
        <section className="slider-inner">
          <div className="container-fluid p-0">
            <div className="row thm-margin">
              {/* left side */}
              <div className="col-md-4 col-xxl-4 thm-padding d-md-none d-xxl-block">
                <div className="row slider-right-post thm-margin">

                  {leftNews.map((item, i) => (
                    <div
                      key={item._id}
                      className={`col-${i < 2 ? "6" : "12"} thm-padding`}
                    >
                      <div className="slider-post post-height-4">
                        <Link href={`/news/${item.slug}`} className="news-image">
                          <img src={getImage(item)} className="img-fluid" />
                        </Link>

                        <div className="post-text">
                          <span className="post-category">
                            {item?.categoryId?.name}
                          </span>

                          <h4>
                            <Link href={`/news/${item.slug}`}>
                              {item.title}
                            </Link>
                          </h4>

                          <ul className="authar-info d-flex gap-1">
                            <li>By <span>{getAuthor(item)}</span></li>
                            <li>{formatDate(item.publishDateTime)}</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}

                </div>
              </div>


              {/* mid */}
              <div className="col-md-6 col-xxl-4 thm-padding">
                <div className="slider-wrapper">
                  <HomeCenterSlider data={centerNews} />
                </div>
              </div>


              {/* right side  */}
              <div className="col-md-6 col-xxl-4 thm-padding">
                <div className="row slider-right-post thm-margin">

                  {rightNews.map((item, i) => (
                    <div
                      key={item._id}
                      className={`col-${i === 0 ? "12" : "6"} thm-padding`}
                    >
                      <div className="slider-post post-height-2">
                        <Link href={`/news/${item.slug}`} className="news-image">
                          <img src={getImage(item)} className="img-fluid" />
                        </Link>

                        <div className="post-text">
                          <span className="post-category">
                            {item?.categoryId?.name}
                          </span>

                          <h4>
                            <Link href={`/news/${item.slug}`}>
                              {item.title}
                            </Link>
                          </h4>

                          <ul className="authar-info d-flex gap-1">
                            <li>By {getAuthor(item)}</li>
                            <li>{formatDate(item.publishDateTime)}</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}

                </div>
              </div>


            </div>
          </div>
        </section>

        <div className="container">
          <ShortNewsSection />
        </div>


        {/* END OF /. POST BLOCK SECTION */}
        <div className="container">
          <div className="row gx-lg-5">
            {/* START MAIN CONTENT */}
            <div className="col-md-3 leftSidebar d-none d-xl-block">
              <StickyBox >

                <div className="panel_header">
                  <h4>
                    <strong>Top </strong> Stories
                  </h4>
                </div>
                <div className="border-bottom posts">
                  <ul>
                    {topStories.map((item, index) => (
                      <li
                        key={item._id}
                        className={`post-grid ${index === 2 ? "d-none d-xl-block" : ""
                          }`}
                      >
                        <div className="posts-inner px-0">
                          <h3
                            className="posts-title"
                            style={{
                              fontSize: "20px",     // ⬆ bigger
                              fontWeight: "700",    // ⬆ bold
                              lineHeight: "1.4",
                            }}
                          >
                            <a
                              href={`/news/${item.slug}`}
                              style={{ fontWeight: "700" }}
                            >
                              {item.title}
                            </a>
                          </h3>


                          <ul className="align-items-center authar-info d-flex flex-wrap gap-1">
                            <li>
                              <span className="post-category">
                                {item.categoryId.categoryName || "National"}
                              </span>
                            </li>
                            <li>{formatDate(item.publishDateTime)}</li>
                          </ul>

                          <p>
                            {item.description?.length > 120
                              ? item.description.slice(0, 120) + "..."
                              : item.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* START NAV TABS */}
                <div className="tabs-wrapper">
                  <ul className="nav nav-tabs" id="myTab" role="tablist">
                    <li className="nav-item" role="presentation">
                      <button
                        className="nav-link border-0 active"
                        id="most-viewed"
                        data-bs-toggle="tab"
                        data-bs-target="#most-viewed-pane"
                        type="button"
                        role="tab"
                        aria-controls="most-viewed-pane"
                        aria-selected="true"
                      >
                        Most Viewed
                      </button>
                    </li>
                    <li className="nav-item" role="presentation">
                      <button
                        className="nav-link border-0"
                        id="popular-news"
                        data-bs-toggle="tab"
                        data-bs-target="#popular-news-pane"
                        type="button"
                        role="tab"
                        aria-controls="popular-news-pane"
                        aria-selected="false"
                      >
                        Popular news
                      </button>
                    </li>
                  </ul>
                  <div className="tab-content" id="myTabContent">
                    <div
                      className="tab-pane fade show active"
                      id="most-viewed-pane"
                      role="tabpanel"
                      aria-labelledby="most-viewed"
                      tabIndex={0}
                    >
                      <div className="most-viewed">
                        <ul id="most-today" className="content tabs-content">
                          {mostViewed.map((item, index) => (
                            <li key={item._id}>
                              <span className="count">
                                {formatRank(index)}
                              </span>
                              <span className="text">
                                <a href={`/news/${item.slug}`}>
                                  {item.title}
                                </a>
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>
                    <div
                      className="tab-pane fade"
                      id="popular-news-pane"
                      role="tabpanel"
                      aria-labelledby="popular-news"
                      tabIndex={0}
                    >
                      <div className="popular-news">
                        {popularNews.map((item) => (
                          <div className="p-post" key={item._id}>
                            <h4>
                              <a href={`/news/${item.slug}`}>
                                {item.title}
                              </a>
                            </h4>

                            <ul className="authar-info d-flex flex-wrap justify-content-center">
                              <li className="date">
                                <i className="ti ti-timer" />{" "}
                                {formatDate(item.publishDateTime)}
                              </li>
                              <li className="like">
                                <i className="ti ti-thumb-up" />{" "}
                                {item.viewCount ?? 0} views
                              </li>
                            </ul>
                          </div>
                        ))}
                      </div>

                    </div>
                  </div>
                </div>
                {/* END OF /. NAV TABS */}
              </StickyBox>
            </div>
            <div className="col-sm-7 col-md-8 col-xl-6 border-start border-end main-content">
              <StickyBox>
                {/* START POST CATEGORY STYLE ONE (Popular news) */}
                {midFeatured && (
                  <div className="post-inner">
                    <div className="post-body py-0">
                      <article>
                        <figure>
                          <a href={`/news/${midFeatured.slug}`}>
                            <img
                              src={getImage(midFeatured)}
                              alt={midFeatured.title}
                              className="img-fluid"
                            />
                          </a>
                        </figure>

                        <div className="post-info">
                          <h3 className="fs-4 fw-bold">
                            <a href={`/news/${midFeatured.slug}`}>
                              {midFeatured.title}
                            </a>
                          </h3>

                          <ul className="align-items-center authar-info d-flex flex-wrap gap-1">
                            <li>
                              <span className="post-category mb-0">
                                {midFeatured.categoryName || "News"}
                              </span>
                            </li>
                            <li>{formatDate(midFeatured.publishDateTime)}</li>
                          </ul>

                          <p>
                            {midFeatured.description?.slice(0, 150)}...
                          </p>
                        </div>
                      </article>
                    </div>
                  </div>
                )}

                {/* END OF /. POST CATEGORY STYLE ONE (Popular news) */}
                <div className="news-grid-2 border-top pt-4 mb-4">
                  <div className="row gx-3 gx-lg-4 gy-4">
                    {midGrid.map((item) => (
                      <div
                        className="col-6 col-md-4 col-sm-6"
                        key={item._id}
                      >
                        <div className="grid-item mb-0">
                          <div className="grid-item-img">
                            <a href={`/news/${item.slug}`}>
                              <img
                                src={getImage(item)}
                                className="img-fluid"
                                alt={item.title}
                              />
                            </a>
                          </div>

                          <h5>
                            <a href={`/news/${item.slug}`} className="title fw-semibold">
                              {item.title.length > 60
                                ? item.title.slice(0, 60) + "…"
                                : item.title}
                            </a>
                          </h5>

                          <ul className="align-items-center authar-info d-flex flex-wrap gap-1 mb-0">
                            <li>{formatDate(item.publishDateTime)}</li>
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* START ADVERTISEMENT */}
                <div className="add-inner">
                  <img
                    src="assets/images/add728x90-1.jpg"
                    className="img-fluid"
                    alt=""
                  />
                </div>
                {/* END OF /. ADVERTISEMENT */}
              </StickyBox>
            </div>
            {/* END OF /. MAIN CONTENT */}
            {/* START SIDE CONTENT */}
            <div className="col-sm-5 col-md-4 col-xl-3 rightSidebar">
              <StickyBox>
                {/* START SOCIAL COUNTER TEXT */}
                <div className="align-items-center d-flex fs-6 justify-content-center mb-1 text-center social-counter-total">
                  <i className="fa-solid fa-heart text-primary me-1" /> Join{" "}
                  <span className="fw-bold mx-1">2.5M</span> Followers
                </div>
                {/* END OF /. SOCIAL COUNTER TEXT */}
                {/* START SOCIAL ICON */}
                <div className="social-media-inner">
                  <ul className="g-1 row social-media">
                    <li className="col-4">
                      <a href="#" className="rss">
                        <i className="fas fa-rss" />
                        <div>2,035</div>
                        <p>Subscribers</p>
                      </a>
                    </li>
                    <li className="col-4">
                      <a href="#" className="fb">
                        <i className="fab fa-facebook-f" />
                        <div>3,794</div>
                        <p>Fans</p>
                      </a>
                    </li>
                    <li className="col-4">
                      <a href="#" className="insta">
                        <i className="fab fa-instagram" />
                        <div>941</div>
                        <p>Followers</p>
                      </a>
                    </li>
                    <li className="col-4">
                      <a href="#" className="you_tube">
                        <i className="fab fa-youtube" />
                        <div>7,820</div>
                        <p>Subscribers</p>
                      </a>
                    </li>
                    <li className="col-4">
                      <a href="#" className="twitter">
                        <i className="fab fa-twitter" />
                        <div>1,562</div>
                        <p>Followers</p>
                      </a>
                    </li>
                    <li className="col-4">
                      <a href="#" className="pint">
                        <i className="fab fa-pinterest-p" />
                        <div>1,310</div>
                        <p>Followers</p>
                      </a>
                    </li>
                  </ul>{" "}
                  {/* /.social icon */}
                </div>
                {/* END OF /. SOCIAL ICON */}
                {/* START TRENDING TOPICS */}
                <div className="panel_inner review-inner">
                  <div className="panel_header">
                    <h4>
                      <strong>Trending</strong> topics
                    </h4>
                  </div>

                  <div className="panel_body">
                    {trendingCategories.map((cat, index) => (
                      <div
                        key={cat._id || index}
                        className="text-center mb-2"
                      >
                        <a
                          href={`/category/${cat.categorySlug}`}
                          className="btn-link text-decoration-none"
                          style={{
                            display: "inline-block",
                            padding: "10px 20px",
                            borderRadius: "999px",            // fully rounded
                            border: "2px solid #000",         // black stroke
                            color: "#000",
                            width: "220px",                  // black text
                            fontWeight: 600,
                            backgroundColor: "transparent",
                            transition: "all 0.25s ease",
                            transform: "scale(1)",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = "#d71920"; // red
                            e.currentTarget.style.color = "#fff";               // white text
                            e.currentTarget.style.transform = "scale(1.08)";    // pop up
                            e.currentTarget.style.boxShadow =
                              "0 8px 20px rgba(0,0,0,0.25)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "transparent";
                            e.currentTarget.style.color = "#000";
                            e.currentTarget.style.transform = "scale(1)";
                            e.currentTarget.style.boxShadow = "none";
                          }}
                        >
                          {cat.categoryName}
                        </a>
                      </div>

                    ))}

                    {/* VIEW ALL → DO NOTHING */}
                    <div className="text-center mt-3">
                      <a href="#" className="fw-bold text-primary-hover">
                        <u>View all categories</u>
                      </a>
                    </div>
                  </div>
                </div>

                {/* END OF /. TRENDING TOPICS */}
                {/* START LATEST REVIEWS */}
                <div className="panel_inner review-inner">
                  <div className="panel_header">
                    <h4>
                      <strong>Latest</strong> Reviews
                    </h4>
                  </div>

                  <div className="panel_body">
                    {/* ===== Featured Review ===== */}
                    <div className="more-post">
                      {latestReview?.[0]?.slug && (
                        <Link
                          href={`/review/${latestReview[0].slug}`}
                          className="news-image"
                        >
                          <img
                            src={`${apis.baseurl.Baseimageurl}${latestReview[0].thumbnail}`}
                            alt={latestReview[0].title}
                            className="img-fluid w-100"
                          />
                        </Link>
                      )}
                      <div className="reatting">
                        {renderStars(latestReview[0]?.rating)}
                      </div>

                      <div className="post-text">
                        <ul className="authar-info d-flex flex-wrap gap-1 mb-1">
                          <li>
                            <span className="post-category mb-0">
                              {latestReview[0]?.categoryId?.categoryName}
                            </span>
                          </li>
                          <li>
                            {new Date(latestReview[0]?.publishDate).toLocaleDateString()}
                          </li>
                        </ul>

                        <h4 className="mb-0">
                          {latestReview?.[0]?.slug ? (
                            <Link href={`/review/${latestReview[0].slug}`}>
                              {latestReview[0].title}
                            </Link>
                          ) : (
                            latestReview[0]?.title
                          )}
                        </h4>

                      </div>
                    </div>

                    {/* ===== Other Reviews ===== */}
                    <div className="mt-4 news-list">
                      {latestReview.slice(1, 4).map((item) => (
                        <div key={item?._id} className="news-list-item p-0 mb-4">
                          <div className="img-wrapper">
                            <Link href={`/review/${item?.slug}`} className="thumb">
                              <img
                                src={`${apis.baseurl.Baseimageurl}${item?.thumbnail}`}
                                alt={item?.title}
                                className="img-fluid"
                              />
                              <div className="link-icon">
                                <i className="fa fa-camera" />
                              </div>
                            </Link>
                          </div>

                          <div className="post-info-2">
                            <h5>
                              <Link href={`/review/${item?.slug}`} className="title">
                                {item.title}
                              </Link>
                            </h5>

                            <div className="reviews-reatting">
                              {renderStars(item?.rating)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* END OF /. LATEST REVIEWS */}
              </StickyBox>
            </div>
            {/* END OF /. SIDE CONTENT */}
          </div>
        </div>
        {/* START YOUTUBE VIDEO */}
        <div className="mb-4 py-5 position-relative video-section">
          <div className="container">
            <div className="row justify-content-center mb-5">
              <div className="col-md-6 text-center">
                <h3 className="text-white">Latest Video News</h3>
                <p className="text-white mb-0">
                  It is a long established fact that a reader will be distracted by
                  the readable content of a page when looking at its layout.{" "}
                </p>
              </div>
            </div>
            <YoutubeVideo />
          </div>
        </div>
        {/* END OF /. YOUTUBE VIDEO */}
        <section className="articles-wrapper">
          <div className="container">
            <div className="row gx-lg-5">
              <div className="col-md-3 leftSidebar d-none d-xl-block">
                <StickyBox>
                  {/* Politics  News */}
                  <div className="panel_inner">
                    <div className="panel_header">
                      <h4>
                        <strong>{politicsNews?.[0]?.categoryId?.categoryName || "POLITICS"}</strong>
                      </h4>
                    </div>

                    <div className="panel_body">
                      {politicsNews?.length > 0 && (
                        <>
                          {/* ===== FEATURED ===== */}
                          <div className="border-bottom">
                            {politicsNews[0]?.slug && (
                              <Link
                                href={`/news/${politicsNews[0].slug}`}
                                className="d-block mb-3"
                              >
                                <img
                                  src={`${apis.baseurl.Baseimageurl}${politicsNews[0].thumbnail}`}
                                  alt={politicsNews[0].title}
                                  className="img-fluid w-100"
                                />
                              </Link>
                            )}

                            <h5>
                              {politicsNews[0]?.slug ? (
                                <Link href={`/news/${politicsNews[0].slug}`}>
                                  {politicsNews[0].title}
                                </Link>
                              ) : (
                                politicsNews[0]?.title
                              )}
                            </h5>

                            <ul className="authar-info d-flex gap-1">
                              <li>
                                <span className="post-category mb-0">
                                  {politicsNews[0]?.categoryId?.categoryName}
                                </span>
                              </li>
                              <li>
                                {new Date(
                                  politicsNews[0]?.publishDateTime
                                ).toLocaleDateString()}
                              </li>
                            </ul>

                            <p>{politicsNews[0]?.shortDescription}</p>
                          </div>

                          {/* ===== LIST ===== */}
                          {politicsNews.slice(1, 4).map((item) => (
                            item?.slug && (
                              <div key={item._id} className="border-bottom py-3">
                                <h6 className="posts-title">
                                  <Link href={`/news/${item.slug}`}>{item.title}</Link>
                                </h6>
                                <ul className="authar-info d-flex gap-1 mb-0">
                                  <li>
                                    {new Date(item.publishDateTime).toLocaleDateString()}
                                  </li>
                                </ul>
                              </div>
                            )
                          ))}
                        </>
                      )}
                    </div>
                  </div>

                  {/* END OF /. TECH & INNOVATION */}
                  {/* Crime News */}
                  <div className="panel_inner mb-0">
                    <div className="panel_header">
                      <h4>
                        <strong>{crimeNews?.[0]?.categoryId?.categoryName || "CRIME"}</strong>
                      </h4>
                    </div>

                    <div className="panel_body">
                      {crimeNews?.length > 0 && (
                        <>
                          {/* ===== FEATURED ===== */}
                          <div className="border-bottom">
                            {crimeNews[0]?.slug && (
                              <Link
                                href={`/news/${crimeNews[0].slug}`}
                                className="d-block mb-3"
                              >
                                <img
                                  src={`${apis.baseurl.Baseimageurl}${crimeNews[0].thumbnail}`}
                                  alt={crimeNews[0].title}
                                  className="img-fluid"
                                />
                              </Link>
                            )}

                            <h5>
                              {crimeNews[0]?.slug ? (
                                <Link href={`/news/${crimeNews[0].slug}`}>
                                  {crimeNews[0].title}
                                </Link>
                              ) : (
                                crimeNews[0]?.title
                              )}
                            </h5>

                            <ul className="authar-info d-flex gap-1">
                              <li>
                                <span className="post-category mb-0">
                                  {crimeNews[0]?.categoryId?.categoryName}
                                </span>
                              </li>
                              <li>
                                {new Date(
                                  crimeNews[0]?.publishDateTime
                                ).toLocaleDateString()}
                              </li>
                            </ul>

                            <p>{crimeNews[0]?.shortDescription}</p>
                          </div>

                          {/* ===== LIST ===== */}
                          {crimeNews.slice(1, 4).map((item) => (
                            item?.slug && (
                              <div key={item._id} className="border-bottom py-3">
                                <h6 className="posts-title">
                                  <Link href={`/news/${item.slug}`}>{item.title}</Link>
                                </h6>
                                <ul className="authar-info d-flex gap-1 mb-0">
                                  <li>
                                    {new Date(item.publishDateTime).toLocaleDateString()}
                                  </li>
                                </ul>
                              </div>
                            )
                          ))}
                        </>
                      )}
                    </div>
                  </div>

                  {/* END OF /. EDITOR'S PICKS */}
                </StickyBox>
              </div>
              <div className="col-sm-7 col-md-8 col-xl-6 border-start border-end main-content">
                <StickyBox>
                  {/* START POST CATEGORY STYLE FOUR (Latest articles ) */}
                  <div className="post-inner">
                    {/*post header*/}
                    <div className="post-head">
                      <h2 className="title">
                        <strong>Latest</strong> articles
                      </h2>
                    </div>
                    {/* post body */}
                    <div className="post-body">
  {articles.map((item) => (
    <div className="news-list-item articles-list" key={item._id}>
      {/* IMAGE */}
      <div className="img-wrapper">
        <div className="align-items-center bg-primary d-flex justify-content-center position-absolute rounded-circle text-white trending-post z-1">
          <i className="fa-solid fa-bolt-lightning" />
        </div>

        <a href={`/article/${item.slug}`} className="thumb">
          <img
            src={
              item.thumbnail
                ? apis.baseurl.Baseimageurl + item.thumbnail
                : "/assets/images/placeholder.jpg"
            }
            alt={item.title}
            className="img-fluid w-100"
          />
        </a>
      </div>

      {/* CONTENT */}
      <div className="post-info-2">
        <h4>
          <a href={`/article/${item.slug}`} className="title">
            {item.title}
          </a>
        </h4>

        {/* META INFO */}
        <ul className="align-items-center authar-info d-flex flex-wrap gap-1">
          <li>
            <span className="post-category mb-0">
              {item.categoryId.categoryName}
            </span>
          </li>

          <li>
            By{" "}
            <span className="editor-name">
              {item.authorId.firstName || ""} {item.authorId.lastName || ""}
            </span>
          </li>

          <li>{formatDate(item.publishDate)}</li>
        </ul>

        {/* DESCRIPTION (ONLY DESKTOP) */}
        <p className="d-lg-block d-none">
          {trimText(item.shortDescription, 30)}
        </p>
      </div>
    </div>
  ))}
</div>

                    {/* /. post body */}
                    {/*Post footer*/}
                    <div className="post-footer">
                      <div className="row thm-margin">
                        <div className="col-md-8 thm-padding">
                          {/* pagination */}
                          <ul className="pagination">
                            <li className="disabled">
                              <span className="ti ti-angle-left" />
                            </li>
                            <li className="active">
                              <span>1</span>
                            </li>
                            <li>
                              <a href="#">2</a>
                            </li>
                            <li>
                              <a href="#">3</a>
                            </li>
                            <li className="disabled">
                              <span className="extend">...</span>
                            </li>
                            <li></li>
                            <li>
                              <a href="#">12</a>
                            </li>
                            <li>
                              <a href="#">
                                <i className="ti ti-angle-right" />
                              </a>
                            </li>
                          </ul>{" "}
                          {/* /.pagination */}
                        </div>
                        <div className="col-md-4 d-md-block d-none thm-padding">
                          <div className="social">
                            <ul>
                              <li>
                                <div className="share transition">
                                  <a href="#" target="_blank" className="ico fb">
                                    <i className="fab fa-facebook-f" />
                                  </a>
                                  <a href="#" target="_blank" className="ico tw">
                                    <i className="fab fa-twitter" />
                                  </a>
                                  <a href="#" target="_blank" className="ico rs">
                                    <i className="fas fa-rss" />
                                  </a>
                                  <a href="#" target="_blank" className="ico pin">
                                    <i className="fab fa-pinterest-p" />
                                  </a>
                                  <i className="ti ti-share ico-share" />
                                </div>
                              </li>
                              <li>
                                <a href="#">
                                  <i className="ti ti-heart" />
                                </a>
                              </li>
                              <li>
                                <a href="#">
                                  <i className="ti ti-twitter" />
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>{" "}
                    {/* /.Post footer*/}
                  </div>
                  {/* END OF /. POST CATEGORY STYLE FOUR (Latest articles ) */}
                  {/* START ADVERTISEMENT */}
                  <div className="add-inner mb-0">
                    <img
                      src="assets/images/add728x90-2.jpg"
                      className="img-fluid"
                      alt=""
                    />
                  </div>
                  {/* END OF /. ADVERTISEMENT */}
                </StickyBox>
              </div>
              <div className="col-sm-5 col-md-4 col-xl-3 rightSidebar">
                <StickyBox>
                  {/* <SideSliderAds /> ✅ RIGHT AD */}
                  {/* START WEATHER */}
                  <div
                    className={`weather-wrapper-2 weather-bg-2 ${weatherUI.bg}`}
                  >
                    <div className="weather-temperature">
                      <div className="weather-now">
                        <span className="big-degrees">
                          {currentWeather?.temp_c !== undefined
                            ? Math.round(currentWeather.temp_c)
                            : "--"}
                        </span>

                        <span className="circle">°</span>
                        <span className="weather-unit">C</span>
                      </div>
                      <div className="weather-icon-2">
                        <i className={`wi ${weatherUI.icon} fs-1 text-white`} />
                      </div>
                    </div>
                    <div className="weather-info">
                      <div className="weather-name">{weatherUI.text}</div>
                      <span>
                        Real Feel:{" "}
                        {currentWeather?.feelslike_c !== undefined
                          ? Math.round(currentWeather?.feelslike_c) + "°"
                          : "--"}
                      </span>

                      <span>
                        Rain:{" "}
                        {weather?.forecast?.forecastday?.[0]?.day
                          ?.daily_chance_of_rain || 0}
                        %
                      </span>
                    </div>
                    {/* <div className="weather-week-2">
                      {weather?.forecast?.forecastday.map((day, i) => (
                        <div className="weather-days" key={i}>
                          <div className={`day-${i}`}>
                            {new Date(day.date).toLocaleDateString("en-US", {
                              weekday: "short",
                            })}
                          </div>

                          <div className="day-icon">
                           <i className={`wi ${icon}`} />
                          </div>

                          <div className="day-degrees">
                            <span className={`degrees-${i}`}>
                              {Math.round(day.day.avgtemp_c)}
                            </span>
                            <span className="circle">°</span>
                          </div>
                        </div>
                      ))}
                    </div> */}

                    <div className="weather-week-2">
                      {weather?.forecast?.forecastday.map((day, i) => (
                        <div className="weather-days" key={i}>
                          <div className={`day-${i}`}>
                            {new Date(day.date).toLocaleDateString("en-US", {
                              weekday: "short",
                            })}
                          </div>

                          <div className="day-icon">
                            <i
                              className={`wi ${getWeatherIcon(
                                day.day.condition.text
                              )}`}
                            />
                          </div>

                          <div className="day-degrees">
                            <span className={`degrees-${i}`}>
                              {Math.round(day.day.avgtemp_c)}
                            </span>
                            <span className="circle">°</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="weather-footer">
                      <div className="weather-date">
                        {new Date().toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>

                      <div className="weather-city">
                        {weather?.location?.name}
                      </div>
                    </div>
                  </div>
                  {/* END OF /. WEATHER */}
                  {/* START ADVERTISEMENT */}
                  <div className="add-inner">
                    <img
                      src="assets/images/add320x270-1.jpg"
                      className="img-fluid"
                      alt=""
                    />
                  </div>
                  {/* END OF /. ADVERTISEMENT */}
                  {/* START ARCHIVE */}
                  <div className="archive-wrapper">
                    <DatePickerComponents />
                  </div>
                  {/* END OF /. ARCHIVE */}
                  {/* START POLL WIDGET */}
                  <PollWidget />
                  {/* END OF /. POLL WIDGET */}
                  {/* START TAGS */}
                  <Tags />
                  {/* END OF /. TAGS */}
                </StickyBox>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* *** END OF /. PAGE MAIN CONTENT *** */}

    </Layout>

  )
}
