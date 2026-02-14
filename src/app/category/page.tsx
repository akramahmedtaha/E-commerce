import React from "react";
import { CategoryItem } from "@/types/categoryInterface";
import { CategoryCard } from "../_component/CategoryCard/CategoryCard";


export default async function Category() {
  const resp = await fetch("https://ecommerce.routemisr.com/api/v1/categories");
  const {data: allCategory}:{data: CategoryItem[]} = await resp.json();
  console.log(allCategory);

  return (
    <>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-4">
      {allCategory?.map((category) => <CategoryCard key={category._id} category={category} />)}
    </div>
     
    </>
  );
}
