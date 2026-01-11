    // website/services/index.js

// Define the base URL for the API (website will only use public APIs)
// const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8087/v1';
// const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://10.20.50.70:8087/v1';
const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://api.cut2cut.live/v1';



// Define the endpoints
const apis = {
  baseurl: {
    Baseimageurl: `${BASE_URL}/public/get-Images/image/`,
    Basevideourl :`${BASE_URL}/public/get-Videos/video/`
  },

  category: {    
    getCategories: `${BASE_URL}/public/category/category-list`,
  },
  subCategory: {    
    getSubCategories: `${BASE_URL}/public/sub-category/sub-category-list`,
  },
 
  news: {
    getNews: `${BASE_URL}/public/news/news-list`,
    getNewsBySlug: `${BASE_URL}/public/news/news-by-slug`,
  },
 shortNews: {
    getShortNews: `${BASE_URL}/public/shortNews/short-news-list`,
  },
  latestReview: {
    getLatestReview: `${BASE_URL}/public/latestReview/published-latest-reviews`,
    getReviewBySlug: `${BASE_URL}/public/latestReview/review-by-slug`,
  },
  article: {
    getArticle: `${BASE_URL}/public/article/article-list`,
    getArticleBySlug: `${BASE_URL}/public/article/article-by-slug`,

  },
  post: {
    getByCategory: `${BASE_URL}/public/post/by-category`,
  },
  videoNews: {
    getVideoNews: `${BASE_URL}/public/videoNews/video-news`,
  },
};

export default apis;

