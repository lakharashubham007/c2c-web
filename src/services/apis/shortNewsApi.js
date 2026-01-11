import axios from "axios";
import apis from "./index";

export const getPublicShortNewsApi = async () => {
  try {
    const response = await axios.get(apis.shortNews.getShortNews);
    return response.data;
  } catch (error) {
    console.error("Error fetching public stories:", error);
    throw error;
  }
};