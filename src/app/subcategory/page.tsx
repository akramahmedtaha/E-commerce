import React from "react";
import type { Subcategory } from "@/types/productInterface";
import { SubCategoryCard } from "../_component/SubcategoryCard/SubcategoryCard";


export default async function Subcategory() {
  const resp = await fetch("https://ecommerce.routemisr.com/api/v1/subcategories");
  const {data: allCategory}:{data: Subcategory[]} = await resp.json();
  console.log(allCategory);

  return (
    <>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-4">
      {allCategory?.map((subcategory) => <SubCategoryCard key={subcategory._id} subcategory={Subcategory} />)}
    </div>
     
    </>
  );
}
