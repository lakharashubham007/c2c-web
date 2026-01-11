
import ReviewDetils from "../page";

export default function ReviewDetailPage({ params }) {
    const { slug } = params;
    return (
      <>
      <ReviewDetils slug={params} />
    </>
    );
  }
  