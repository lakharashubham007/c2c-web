import NewsDetails from "../page";

export default function NewsDetailPage({ params }) {
    const { slug } = params;
    return (
      <>
      <NewsDetails slug={params} />
    </>
    );
  }
  