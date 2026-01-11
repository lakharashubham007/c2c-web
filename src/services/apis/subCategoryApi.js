import axios from "axios";
import apis from "./index";

export const getPublicSubCategoryApi = async () => {
  try {
    const response = await axios.get(apis.subCategory.getSubCategories);
    return response.data;
  } catch (error) {
    console.error("Error fetching public stories:", error);
    throw error;
  }
};
