import React from "react";
import { Category } from "../../../types/productInterface";
import Slider from "../Slider/Slider";

export default async function CategorySlider() {
  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/categories`,
  );
  const payload = await response.json();
  const Categories: Category[] = payload.data;
  console.log(payload.data);

  return (
    <>
      <Slider categories={Categories}/>
    </>
  );
}
