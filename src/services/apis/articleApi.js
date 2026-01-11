import axios from "axios";
import apis from "./index";

export const getPublicArticleApi = async () => {
  try {
    const response = await axios.get(apis.article.getArticle);
    return response.data;
  } catch (error) {
    console.error("Error fetching public stories:", error);
    throw error;
  }
};

export const getArticleBySlugApi = async (slug) => {
  try {
    const response = await axios.get(
      `${apis.article.getArticleBySlug}/${slug}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching public article by slug:", error);
    throw error;
  }
};