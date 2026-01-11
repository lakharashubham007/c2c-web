import axios from "axios";
import apis from "./index";

export const getPublicNewsApi = async () => {
  try {
    const response = await axios.get(apis.news.getNews);
    return response.data;
  } catch (error) {
    console.error("Error fetching public stories:", error);
    throw error;
  }
};


// Get public news by slug
export const getPublicNewsBySlugApi = async (slug) => {
  try {
    const response = await axios.get(
      `${apis.news.getNewsBySlug}/${slug}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching public news by slug:", error);
    throw error;
  }
};
