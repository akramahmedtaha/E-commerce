import Image from "next/image";
import React from "react";

type myProps = {
  params: {
    id: string;
  };
};

export default async function Categorydetails(prpos: myProps) {
  const { id } = await prpos.params;
  console.log(id);
  const resp = await fetch(
    `https://ecommerce.routemisr.com/api/v1/categories/${id}`,
    {
      cache: "no-store",
      method: "GET",
    },
  );
  const { data: singleCategory } = await resp.json();
  console.log(singleCategory);

  return (
    <>
      <div className=" grid md:grid-cols-3 gap-0 p-4 items-center h-[75vh]">
              <div className="col-span-1 w-96 border-2 ps-10 pe-10 rounded-2xl h-full">
                <Image
                  src={singleCategory.image}
                  alt={singleCategory.name}
                  className="relative z-20 aspect-video w-full h-full object-cover py-2"
                  width={300}
                  height={300}
                />
              </div>
              <div className="col-span-2 border-2 p-2 rounded-2xl">
                <h2 className="text-xl font-bold">{singleCategory.name}</h2>
                <p>{singleCategory.slug}</p>
                <span className="flex">
                  {singleCategory.ratingsAverage}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-6 text-yellow-400"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
                    />
                  </svg>
                </span>
              </div>
            </div>
    </>
  );
}
