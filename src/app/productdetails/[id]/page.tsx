import ProductImg from "@/app/_component/productImg/ProductImg";
import { ProductItem } from "@/types/productInterface";
import React from "react";
import AddBtn from "../../_component/addBtn/addBtn";

const myProps = {
  params: {
    id: String,
  },
};

export default async function Productdetails(props: typeof myProps) {
  const { id } = await props.params;
  console.log(id);
  const responce = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products/${id}`,
  );
  const { data: singlProduct }: { data: ProductItem } = await responce.json();
  console.log(singlProduct);

  return (
    <>
      <div className=" grid md:grid-cols-3 gap-0 p-4 items-center">
        <div className="col-span-1 w-96 border-2 ps-10 pe-10 rounded-2xl">
          <ProductImg images={singlProduct.images}></ProductImg>
        </div>
        <div className="col-span-2 border-2 p-2 rounded-2xl">
          <h2 className="text-xl font-bold">{singlProduct.title}</h2>
          <p>{singlProduct.description}</p>
          <p>Price: {singlProduct.price} EGP</p>
          <p>Brand: {singlProduct.brand.name}</p>
          <p>Category: {singlProduct.category.name}</p>
          <p>Colors:{singlProduct.availableColors}</p>
          <p>Description:{singlProduct.description}</p>
          <span className="flex">
            {singlProduct.ratingsAverage}
          </span>
          <AddBtn productId={singlProduct._id} />
        </div>
      </div>
    </>
  );
}
