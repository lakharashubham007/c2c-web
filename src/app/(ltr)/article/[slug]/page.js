import ArticleDetails from "../page";

export default function ArticleDetailPage({ params }) {
    const { slug } = params;
    return (
      <>
      <ArticleDetails slug={params} />
    </>
    );
  }
  