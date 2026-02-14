import React from "react";
import { BrandItem } from "@/types/brandInterface";
import {BrandCard} from "../_component/BrandCard/BrandCard";

export default async function Brand() {
  const resp = await fetch("https://ecommerce.routemisr.com/api/v1/brands");
  const { data: allBrands }: { data: BrandItem[] } = await resp.json();
  console.log(allBrands);
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 p-4">
        {allBrands?.map((brand) => (<BrandCard key={brand._id} brand={brand} />
        ))}
      </div>
    </>
  );
}
