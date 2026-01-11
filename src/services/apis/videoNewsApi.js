import axios from "axios";
import apis from "./index";

export const getPublicVideoNewsApi = async () => {
  try {
    const response = await axios.get(apis.videoNews.getVideoNews);
    return response.data;
  } catch (error) {
    console.error("Error fetching public stories:", error);
    throw error;
  }
};