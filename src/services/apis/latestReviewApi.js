import axios from "axios";
import apis from "./index";

export const getPublicLatestReviewApi = async () => {
  try {
    const response = await axios.get(apis.latestReview.getLatestReview);
    return response.data;
  } catch (error) {
    console.error("Error fetching public stories:", error);
    throw error;
  }
};

// Get public Review by slug
export const getPublicReviewBySlugApi = async (slug) => {
  console.log(slug)
  try {
    const response = await axios.get(
      `${apis.latestReview.getReviewBySlug}/${slug}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching public review by slug:", error);
    throw error;
  }
};
