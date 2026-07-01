"use client";
import { memo, useMemo } from "react";
function ProductReviews({ reviews }: { reviews: string[] }) {
  const filtered = useMemo(
    () => reviews.filter((_, i) => i % 2 === 0).slice(0, 20),
    [reviews]
  );
  

  return (
    <div>
      {filtered.map((review) => (
        <p key={review}>{review}</p>
      ))}
    </div>
  );
}
export default memo(ProductReviews);