import axios from "axios";
import apis from "./index";

export const getPostsByCategoryApi = async (slug) => {
  const res = await axios.get(
    `${apis.post.getByCategory}/${slug}`
  );
  return res.data;
};
