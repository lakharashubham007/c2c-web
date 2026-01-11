"use client"
import LayoutTwo from "@/components/ltr/layout/layout-two";
import useRemoveBodyClass from "@/components/ltr/useEffect-hook/useEffect-hook";
import Link from "next/link";
import { useEffect, useState } from "react";
import StickyBox from "react-sticky-box";
import apis from "@/services/apis";
import { getArticleBySlugApi } from "@/services/apis/articleApi";
import RelatedArticles from './../../../components/ltr/article-related/related-articles';
import { getPublicNewsApi } from "@/services/apis/newsApi";

const page = ({ slug }) => {
    const slugValue = slug?.slug;
    const [article, setArticle] = useState(null);
    const [relatedArticle, setRelatedArticle] = useState([]);
    const [mostViewed, setMostViewed] = useState([]);
    const [popularNews, setPopularNews] = useState([]);
   
    const fetchNews = async () => {
      try {
        const res = await getPublicNewsApi();
        if (!res?.success || !Array.isArray(res.news)) return;
  
        const allNews = res.news;
        const validNews = allNews.filter(
          (n) =>
            n.isPublished === true &&
            (!n.expireDateTime || new Date(n.expireDateTime) > new Date())
        );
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
  
      } catch (err) {
        console.error("News fetch failed", err);
      }
    };
    const formatRank = (index) =>
        String(index + 1).padStart(2, "0");
    const formatDate = (date) =>
        new Date(date).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        });
        

    useEffect(() => {
        if (slugValue) fetchArticle();
        fetchNews();
    }, [slugValue]);

    const fetchArticle = async () => {
        try {
            const res = await getArticleBySlugApi(slugValue);
            if (res?.success) {
                setArticle(res.article.article);
                setRelatedArticle(res.article.relatedArticle)
            }
        } catch (err) {
            console.error(err);
        }
    };



    const mergeGalleryWithContent = (html = "", images = []) => {
        if (!html) return "";

        const paragraphs = html.split("</p>");
        let imageIndex = 0;
        const output = [];

        paragraphs.forEach((p, i) => {
            if (!p.trim()) return;

            output.push(p + "</p>");

            if ((i + 1) % 2 === 0 && images[imageIndex]) {
                output.push(`
          <div class="article-inline-image">
            <img 
              src="${apis.baseurl.Baseimageurl}${images[imageIndex]}"
              alt="article image"
            />
          </div>
        `);
                imageIndex++;
            }
        });

        return output.join("");
    };


    useRemoveBodyClass(['None'], ['home-seven', 'home-nine', 'boxed-layout', 'home-six', 'home-two']);
    return (
        <LayoutTwo>
            {/* *** START PAGE MAIN CONTENT *** */}
            <main className="page_main_wrapper">
                {/* START PAGE TITLE */}
                <div className="page-title">
                    <div className="container">
                        <div className="align-items-center row">
                            <div className="col">
                                <h1 className="mb-sm-0">
                                    <strong>Article</strong>
                                </h1>
                            </div>
                            <div className="col-12 col-sm-auto">
                                <nav aria-label="breadcrumb">
                                    <ol className="breadcrumb d-inline-block">
                                        <li className="breadcrumb-item">
                                            <Link href="/">Home</Link>
                                        </li>
                                        <li className="breadcrumb-item active" aria-current="page">
                                            Article
                                        </li>
                                    </ol>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
                {/* END OF /. PAGE TITLE */}
                <div className="container">
                    <div className="row row-m">
                        {/* START MAIN CONTENT */}
                        <div className="col-md-8 col-p main-content">
                            <StickyBox>
                                <div className="post_details_inner">
                                    <div className="post_details_block">

                                        {/* TITLE */}
                                        {/* SOURCE NAME */}
                                        {article?.sourceName && (
                                            <div className="article-source mb-2">
                                                <span className="badge bg-primary">
                                                    Source: {article.sourceName}
                                                </span>
                                            </div>
                                        )}

                                        {/* TITLE */}
                                        <h2>{article?.title}</h2>

                                        {/* META */}
                                        <ul className="authar-info d-flex flex-wrap">
                                            <li>
                                                {new Date(article?.publishDate).toLocaleDateString("en-IN", {
                                                    day: "2-digit",
                                                    month: "long",
                                                    year: "numeric",
                                                })}
                                            </li>
                                            <li>{article?.views || 0} views</li>
                                        </ul>

                                        {/* SHORT DESCRIPTION */}
                                        {article?.shortDescription && (
                                            <p className="lead">{article.shortDescription}</p>
                                        )}

                                        {/* MAIN IMAGE */}
                                        <figure className="social-icon">
                                            <img
                                                src={`${apis.baseurl.Baseimageurl}${article?.thumbnail}`}
                                                className="img-fluid"
                                                alt={article?.title}
                                            />
                                            <div>
                                                <Link href="#"><i className="fab fa-facebook-f" /></Link>
                                                <Link href="#"><i className="fab fa-twitter" /></Link>
                                                <Link href="#"><i className="fab fa-instagram" /></Link>
                                                <Link href="#" className="d-md-block d-none">
                                                    <i className="fab fa-linkedin-in" />
                                                </Link>
                                                <Link href="#" className="d-md-block d-none">
                                                    <i className="fab fa-pinterest-p" />
                                                </Link>
                                            </div>
                                        </figure>

                                        {/* CONTENT + GALLERY */}
                                        <div
                                            className="article-content"
                                            dangerouslySetInnerHTML={{
                                                __html: mergeGalleryWithContent(
                                                    article?.content,
                                                    article?.gallery_images
                                                ),
                                            }}
                                        />

                                        {/* TAGS */}
                                        {article?.tags?.length > 0 && (
                                            <div className="post-tags mt-4">
                                                <strong>Tags:</strong>
                                                <ul className="list-inline d-inline-block ms-2">
                                                    {article.tags.map((tag, index) => (
                                                        <li key={index} className="list-inline-item">
                                                            <Link href={`/tag/${tag}`} className="tag-link">
                                                                #{tag}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </div>


                                    {/* POST FOOTER (KEEP AS IS) */}
                                    {/* <div className="post-footer">
                    <div className="row thm-margin">
                      <div className="col-xs-12 col-sm-12 col-md-12 thm-padding">
                        <ul className="pagination">
                          <li className="disabled">
                            <span className="ti ti-angle-left" />
                          </li>
                          <li className="active">
                            <span>1</span>
                          </li>
                          <li><Link href="#">2</Link></li>
                          <li><Link href="#">3</Link></li>
                          <li className="disabled">
                            <span className="extend">...</span>
                          </li>
                          <li><Link href="#">12</Link></li>
                          <li>
                            <Link href="#"><i className="ti ti-angle-right" /></Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div> */}
                                </div>

                                {/* START RELATED ARTICLES */}
                                <div className="post-inner post-inner-2">
                                    {/*post header*/}
                                    <div className="post-head">
                                        <h2 className="title">
                                            <strong>Related </strong> Article
                                        </h2>
                                    </div>
                                    {/* post body */}
                                    <div className="post-body">
                                        <RelatedArticles relatedArticle={relatedArticle} />
                                    </div>
                                    {/* Post footer */}
                                    <div className="post-footer">
                                        <div className="row thm-margin">
                                            <div className="col-md-8 thm-padding">
                                                <Link href="#" className="more-btn">
                                                    More popular posts
                                                </Link>
                                            </div>
                                            <div className="col-md-4 d-md-block d-none thm-padding">
                                                <div className="social">
                                                    <ul>
                                                        <li>
                                                            <div className="share transition">
                                                                <Link href="#" target="_blank" className="ico fb">
                                                                    <i className="fab fa-facebook-f" />
                                                                </Link>
                                                                <Link href="#" target="_blank" className="ico tw">
                                                                    <i className="fab fa-twitter" />
                                                                </Link>
                                                                <Link href="#" target="_blank" className="ico rs">
                                                                    <i className="fas fa-rss" />
                                                                </Link>
                                                                <Link href="#" target="_blank" className="ico pin">
                                                                    <i className="fab fa-pinterest-p" />
                                                                </Link>
                                                                <i className="ti ti-share ico-share" />
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <Link href="#">
                                                                <i className="ti ti-heart" />
                                                            </Link>
                                                        </li>
                                                        <li>
                                                            <Link href="#">
                                                                <i className="ti ti-twitter" />
                                                            </Link>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* END OF /. RELATED ARTICLES */}
                                {/* START COMMENT */}
                                {/* <div className="comments-container">
                  <h3>Comments (3)</h3>
                  <ul className="comments-list">
                    <li>
                      <div className="comment-main-level">
                        Avatar
                        <div className="comment-avatar">
                          <img src="assets/images/avatar-1.jpg" alt="" />
                        </div>
                        <div className="comment-box">
                          <div className="comment-content">
                            <div className="comment-header">
                              {" "}
                              <cite className="comment-author">
                                - Mozammel Hoque
                              </cite>
                              <time
                                dateTime="2012-10-27"
                                className="comment-datetime"
                              >
                                25 October 2016 at 12.27 pm
                              </time>
                            </div>
                            <p>
                              Lorem ipsum dolor sit amet, consectetur adipisicing
                              elit. Velit omnis animi et iure laudantium vitae,
                              praesentium optio, sapiente distinctio illo?
                            </p>
                            <Link href="#" className="btn btn-news">
                              {" "}
                              Reply
                            </Link>
                          </div>
                        </div>
                      </div>
                      <ul className="comments-list reply-list">
                        <li>
                          Avatar
                          <div className="comment-avatar">
                            <img src="assets/images/avatar-1.jpg" alt="" />
                          </div>
                          <div className="comment-box">
                            <div className="comment-content">
                              <div className="comment-header">
                                {" "}
                                <cite className="comment-author">
                                  - Tahmina Akthr
                                </cite>
                                <time
                                  dateTime="2012-10-27"
                                  className="comment-datetime"
                                >
                                  25 October 2016 at 12.27 pm
                                </time>
                              </div>
                              <p>
                                Lorem ipsum dolor sit amet, consectetur adipisicing
                                elit. Velit omnis animi et iure laudantium vitae,
                                praesentium optio, sapiente distinctio illo?
                              </p>
                              <Link href="#" className="btn btn-news">
                                {" "}
                                Reply
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          Avatar
                          <div className="comment-avatar">
                            <img src="assets/images/avatar-1.jpg" alt="" />
                          </div>
                          <div className="comment-box">
                            <div className="comment-content">
                              <div className="comment-header">
                                {" "}
                                <cite className="comment-author">
                                  - Mozammel Hoque
                                </cite>
                                <time
                                  dateTime="2012-10-27"
                                  className="comment-datetime"
                                >
                                  25 October 2016 at 12.27 pm
                                </time>
                              </div>
                              <p>
                                Lorem ipsum dolor sit amet, consectetur adipisicing
                                elit. Velit omnis animi et iure laudantium vitae,
                                praesentium optio, sapiente distinctio illo?
                              </p>
                              <Link href="#" className="btn btn-news">
                                {" "}
                                Reply
                              </Link>
                            </div>
                          </div>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <div className="comment-main-level">
                        Avatar
                        <div className="comment-avatar">
                          <img src="assets/images/avatar-1.jpg" alt="" />
                        </div>
                        <div className="comment-box">
                          <div className="comment-content">
                            <div className="comment-header">
                              {" "}
                              <cite className="comment-author">
                                - Tahmina Akthr
                              </cite>
                              <time
                                dateTime="2012-10-27"
                                className="comment-datetime"
                              >
                                25 October 2016 at 12.27 pm
                              </time>
                            </div>
                            <p>
                              Lorem ipsum dolor sit amet, consectetur adipisicing
                              elit. Velit omnis animi et iure laudantium vitae,
                              praesentium optio, sapiente distinctio illo?
                            </p>
                            <Link href="#" className="btn btn-news">
                              {" "}
                              Reply
                            </Link>
                          </div>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div> */}
                                {/* END OF /. COMMENT */}
                                {/* START COMMENTS FORMS */}
                                {/* <form className="comment-form" action="#" method="post">
                  <h3>
                    <strong>Leave</strong> a Comment
                  </h3>
                  <div className="row">
                    <div className="col-sm-6">
                      <div className="form-group">
                        <label htmlFor="name">full name*</label>
                        <input
                          type="text"
                          className="form-control"
                          id="name"
                          name="name"
                          placeholder="Your name*"
                        />
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <label htmlFor="email">Email*</label>
                      <div className="form-group">
                        <input
                          type="text"
                          className="form-control"
                          id="email"
                          name="email"
                          placeholder="Your email address here"
                        />
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="form-group">
                        <label htmlFor="name">website</label>
                        <input
                          type="text"
                          className="form-control"
                          id="website"
                          name="website"
                          placeholder="Your website url"
                        />
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <label htmlFor="email">Subject</label>
                      <div className="form-group">
                        <input
                          type="text"
                          className="form-control"
                          id="subject"
                          name="subject"
                          placeholder="Write subject here"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">message</label>
                    <textarea
                      className="form-control"
                      id="message"
                      name="message"
                      placeholder="Your Comment*"
                      rows={5}
                      defaultValue={""}
                    />
                  </div>
                  <Link href="#" className="btn btn-news">
                    {" "}
                    Submit
                  </Link>
                </form> */}
                                {/* END OF /. COMMENTS FORMS */}
                            </StickyBox>
                        </div>
                        {/* END OF /. MAIN CONTENT */}
                        {/* START SIDE CONTENT */}
                        <div className="col-md-4 col-md-4 col-p rightSidebar">
                            <StickyBox>
                                {/* START ADVERTISEMENT */}
                                <div className="add-inner">
                                    <img
                                        src="assets/images/add320x270-1.jpg"
                                        className="img-fluid"
                                        alt=""
                                    />
                                </div>
                                {/* END OF /. ADVERTISEMENT */}
                                {/* START SOCIAL COUNTER TEXT */}
                                <div className="align-items-center d-flex fs-6 justify-content-center mb-1 text-center social-counter-total">
                                    <i className="fa-solid fa-heart text-primary me-1" /> Join{" "}
                                    <span className="fw-bold mx-1">2.5M</span> Followers
                                </div>
                                {/* END OF /. SOCIAL COUNTER TEXT */}
                                {/* START SOCIAL ICON */}
                                <div className="social-media-inner mb-2">
                                    <ul className="g-1 row social-media">
                                        <li className="col-4">
                                            <Link href="#" className="rss">
                                                <i className="fas fa-rss" />
                                                <div>2,035</div>
                                                <p>Subscribers</p>
                                            </Link>
                                        </li>
                                        <li className="col-4">
                                            <Link href="#" className="fb">
                                                <i className="fab fa-facebook-f" />
                                                <div>3,794</div>
                                                <p>Fans</p>
                                            </Link>
                                        </li>
                                        <li className="col-4">
                                            <Link href="#" className="insta">
                                                <i className="fab fa-instagram" />
                                                <div>941</div>
                                                <p>Followers</p>
                                            </Link>
                                        </li>
                                        <li className="col-4">
                                            <Link href="#" className="you_tube">
                                                <i className="fab fa-youtube" />
                                                <div>7,820</div>
                                                <p>Subscribers</p>
                                            </Link>
                                        </li>
                                        <li className="col-4">
                                            <Link href="#" className="twitter">
                                                <i className="fab fa-twitter" />
                                                <div>1,562</div>
                                                <p>Followers</p>
                                            </Link>
                                        </li>
                                        <li className="col-4">
                                            <Link href="#" className="pint">
                                                <i className="fab fa-pinterest-p" />
                                                <div>1,310</div>
                                                <p>Followers</p>
                                            </Link>
                                        </li>
                                    </ul>{" "}
                                    {/* /.social icon */}
                                </div>
                                {/* END OF /. SOCIAL ICON */}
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
                        {/* END OF /. SIDE CONTENT */}
                    </div>
                </div>
            </main>
            <style>{`.article-inline-image {
  margin: 20px 0;
  width: 100%;
  height: 350px;
  overflow: hidden;
  border-radius: 6px;
}

.article-inline-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
`}</style>
            {/* *** END OF /. PAGE MAIN CONTENT *** */}
        </LayoutTwo>

    );
};

export default page;