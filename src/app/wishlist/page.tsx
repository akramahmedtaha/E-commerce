"use client";
import { WishlistResponse } from "@/types/wishlist-response";
import React from "react";
import { deleteWishlistItem } from "@/services/wishlist/delete-wishlist-item";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Image from "next/image";
import heartImg from "../../assets/images/heart.png";

export default function WishList() {
  const {
    data: wishlistData, isLoading, error,isError,} = useQuery<WishlistResponse>({
    queryKey: ["get-wishlist"],
    queryFn: async () => {
      const resp = await fetch("/api/wishlist");
      const payload = await resp.json();
      return payload;
    },
  });
  console.log(wishlistData, isLoading, error, isError);

  const queryClient = useQueryClient();

  const { mutate: delWishlistItem } = useMutation({
    mutationKey: ["delete-wishlist-item"],
    mutationFn: deleteWishlistItem,
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: ["get-wishlist"] });
    },
    onError: (data) => {
      toast.error(data instanceof Error ? data.message : "Unknown error");
    },
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (isError) {
    return (
      <div>
        Error: {error instanceof Error ? error.message : "Unknown error"}
      </div>
    );
  }

  return (
    <>
      {(wishlistData?.count ?? 0) > 0 ? (
        <div>
          <div>
            <h1 className="text-2xl font-bold text-center mt-2 underline">
              Wish List
            </h1>
          </div>
          <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default container mx-auto my-10">
            <table className="w-full text-sm text-left rtl:text-right text-body">
              <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
                <tr>
                  <th scope="col" className="px-20 py-3">
                    <span className="sr-only">Image</span>
                  </th>
                  <th scope="col" className="px-15 py-3 font-medium">
                    Product
                  </th>
                  <th scope="col" className="px-15 py-3 font-medium">
                    Price
                  </th>
                  <th scope="col" className="px-50 py-3 font-medium">
                    Description
                  </th>
                  <th scope="col" className="px-15 py-3 font-medium">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {wishlistData?.data.map((prod) => (
                  <tr
                    key={prod._id}
                    className="px-20 bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium"
                  >
                    <td className="p-4">
                      <Image
                        src={prod.imageCover}
                        className="w-16 md:w-24 max-w-full max-h-full"
                        alt={prod.title}
                        width={100}
                        height={100}
                      />
                    </td>
                    <td className="px-15 py-4 font-semibold text-heading">
                      {prod.title}
                    </td>
                    <td className="px-10 py-4 font-semibold text-heading">
                      {prod.price} EGP
                    </td>
                    <td className="px-20 py-4 font-semibold text-heading">
                      {prod.description}
                    </td>
                    <td className="px-15 py-4">
                      <span
                        onClick={() => delWishlistItem(prod._id)}
                        className="font-medium text-fg-danger hover:underline cursor-pointer"
                      >
                        Remove
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <Image
          src={heartImg}
          alt="empty wishlist"
          className="w-100 h-100 mx-auto my-10"
        />
      )}
    </>
  );
}
