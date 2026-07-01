"use client";

import Image from "next/image";
import { List, AutoSizer } from "react-virtualized";
import "react-virtualized/styles.css";

interface Product {
  id: number;
  title: string;
  images: string[];
}

interface ProductListProps {
  products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
  const rowRenderer = ({
    key,
    index,
    style,
  }: {
    key: string;
    index: number;
    style: React.CSSProperties;
  }) => {
    const product = products[index];

    return (
      <div key={key} style={style} className="p-4 border">
        <Image
          src={product.images[0]}
          alt={product.title}
          width={200}
          height={200}
        />
        <p>{product.title}</p>
      </div>
    );
  };

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <AutoSizer>
        {({ width, height }) => (
          <List
            width={width}
            height={height}
            rowCount={products.length}
            rowHeight={250}
            rowRenderer={rowRenderer}
          />
        )}
      </AutoSizer>
    </div>
  );
}