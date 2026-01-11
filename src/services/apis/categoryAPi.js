import axios from "axios";
import apis from "./index";

export const getPublicCategoryApi = async () => {
  try {
    const response = await axios.get(apis.category.getCategories);
    return response.data;
  } catch (error) {
    console.error("Error fetching public stories:", error);
    throw error;
  }
};


export const getPublicNewsBySlugApi = async (slug) => {
  try {
    const res = await axios.get(`${apis.news.getNewsBySlug}/${slug}`);
    return res.data;
  } catch (error) {
    console.error("News by slug fetch failed", error);
    throw error;
  }
};