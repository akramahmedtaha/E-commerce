import { ProductItem } from "@/types/productInterface";
import Image from "next/image";
import { ProductCard } from "./_component/ProductCard/ProductCard";
import MinSlider from "./_component/MinSlider/MinSlider";
import CategorySlider from "./_component/CategorySlider/CategorySlider";

export default async function Home() {
  const responce = await fetch(
    "https://ecommerce.routemisr.com/api/v1/products",
  );
  const { data: allProducts }: { data: ProductItem[] } = await responce.json();
  console.log();

  return (
    <>
      <div className="w-[100%]">
        <MinSlider />
        <CategorySlider/>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5 p-4">
          {allProducts?.map((product) => (
            <ProductCard key={product._id} prod={product} />
          ))}
        </div>
      </div>
    </>
  );
}
