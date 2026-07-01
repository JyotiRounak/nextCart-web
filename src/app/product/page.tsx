import ProductList from "./ProductList";



export default async function ProductPage() {
  const response = await fetch("https://dummyjson.com/products", {
    next: { revalidate: 60 }, });
  const products = await response.json();


  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <ProductList products={products.products}/>
    </main>
  );
}