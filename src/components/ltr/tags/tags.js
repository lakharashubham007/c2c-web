import { useEffect, useState } from "react";
import { getPublicSubCategoryApi } from "@/services/apis/subCategoryApi";

const Tags = () => {
  const [tags, setTags] = useState([]);

  const fetchTags = async () => {
    try {
      const res = await getPublicSubCategoryApi();

      if (res?.success && Array.isArray(res.data)) {
        setTags(res.data);
      }
    } catch (error) {
      console.error("Failed to fetch tags", error);
    }
  };

  useEffect(() => {
    fetchTags();
  }, []);

  return (
    <div className="panel_inner mb-0">
      <div className="panel_header">
        <h4>
          <strong>Tags </strong>
        </h4>
      </div>

      <div className="panel_body">
        <div className="tags-inner d-flex flex-wrap gap-2">
          {tags.map((tag) => (
            <a
              key={tag._id}
              href={`/sub-category/${tag.subCategorySlug}`}
              className="ui tag text-uppercase fw-semibold border"
            >
              {tag.subCategoryName}
            </a>
          ))}

          {/* fallback */}
          {tags.length === 0 && (
            <span className="text-muted fs-14">
              No tags available
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Tags;
