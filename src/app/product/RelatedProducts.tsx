"use client";

import { useMemo } from "react";

export default function RelatedProducts() {
  const products = useMemo(()=>{
    return  Array.from({ length: 2000 }, (_, i) => ({
    id: i,
    name: `Product ${i}`,
  }))
  },[])
   

  return (
    <div>
      <h2 className="text-2xl font-bold">Related Products</h2>
      {products.slice(0,20).map((product) => (
        <p key={product.id}>{product.name}</p>
      ))}
    </div>
  );
}