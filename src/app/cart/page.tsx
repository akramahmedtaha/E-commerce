"use client";

import { CartResponse } from "@/types/cart-response";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { deleteCartItem } from "@/services/cart/delete-cart-item";
import toast from "react-hot-toast";
import { updateCartItem } from "@/services/cart/update-cart";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { clearCart } from "@/services/cart/clearcart";
import cartImge from "../../assets/images/cart.png";
import Link from "next/link";

export default function Cart() {
  const queryClient = useQueryClient();
  const {
    data: cartData,
    isLoading,
    error,
    isError,
  } = useQuery<CartResponse>({
    queryKey: ["get-cart"],
    queryFn: async () => {
      const resp = await fetch("/api/cart");
      const payload = await resp.json();
      return payload;
    },
  });
  console.log(cartData, isLoading, error, isError);

  const { mutate: delCartItem, isPending } = useMutation({
    mutationKey: ["delete-cart-item"],
    mutationFn: deleteCartItem,
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: ["get-cart"] });
    },
    onError: (data) => {
      toast.error(data instanceof Error ? data.message : "Unknown error");
    },
  });

  const { mutate: updateCart } = useMutation({
    mutationKey: ["update-cart-item"],
    mutationFn: updateCartItem,
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: ["get-cart"] });
    },
    onError: (data) => {
      toast.error(data instanceof Error ? data.message : "Unknown error");
    },
  });
  const { mutate: removeCart } = useMutation({
    mutationKey: ["clear-cart"],
    mutationFn: clearCart,
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: ["get-cart"] });
    },
    onError: (data) => {
      toast.error(data instanceof Error ? data.message : "Unknown error");
    },
  });

  function handelupdate(productId: string, count: number) {
    updateCart({ productId, count });
  }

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
      {cartData?.data?.products && cartData.data.products.length > 0 ? (
        <div>
          <div>
            <h1 className="text-2xl font-bold text-center mt-2 underline">
              Shopping Cart
            </h1>
          </div>
          <div className="flex w-[95%] mx-auto">
            <div className="w-3/4">
              <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-2xl border border-default container mx-auto my-5">
                <table className="w-full text-sm text-left rtl:text-right text-body">
                  <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
                    <tr>
                      <th scope="col" className="px-16 py-3">
                        <span className="sr-only">Image</span>
                      </th>
                      <th scope="col" className="px-6 py-3 font-medium">
                        Product
                      </th>
                      <th scope="col" className="px-12 py-3 font-medium">
                        Qty
                      </th>
                      <th scope="col" className="px-6 py-3 font-medium">
                        Price
                      </th>
                      <th scope="col" className="px-6 py-3 font-medium">
                        Total
                      </th>
                      <th scope="col" className="px-6 py-3 font-medium">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartData?.data?.products.map((prod) => (
                      <tr
                        key={prod.product._id}
                        className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium"
                      >
                        <td className="p-4">
                          <Image
                            src={prod.product.imageCover}
                            className="w-16 md:w-24 max-w-full max-h-full"
                            alt={prod.product.title}
                            width={96}
                            height={96}
                          />
                        </td>
                        <td className="px-6 py-4 font-semibold text-heading">
                          {prod.product.title}
                        </td>
                        <td className="px-6 py-4">
                          <form className="max-w-xs mx-auto">
                            <label
                              htmlFor="counter-input-1"
                              className="sr-only"
                            >
                              Choose quantity:
                            </label>

                            <div className="relative flex items-center">
                              <button
                                onClick={() => {
                                  handelupdate(
                                    prod.product._id,
                                    prod.count - 1,
                                  );
                                }}
                                type="button"
                                id="decrement-button-1"
                                data-input-counter-decrement="counter-input-1"
                                className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6"
                              >
                                <svg
                                  className="w-3 h-3 text-heading"
                                  aria-hidden="true"
                                  xmlns="http://www.w3.org/2000/svg"
                                  width={24}
                                  height={24}
                                  fill="none"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M5 12h14"
                                  />
                                </svg>
                              </button>
                              <span
                                id="counter-input-1"
                                data-input-counter
                                className="mx-3 shrink-0 text-heading border-0 bg-transparent text-sm font-normal focus:outline-none focus:ring-0 max-w-[2.5rem] text-center"
                              >
                                {prod.count}
                              </span>
                              <button
                                onClick={() => {
                                  handelupdate(
                                    prod.product._id,
                                    prod.count + 1,
                                  );
                                }}
                                type="button"
                                id="increment-button-1"
                                data-input-counter-increment="counter-input-1"
                                className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6"
                              >
                                <svg
                                  className="w-3 h-3 text-heading"
                                  aria-hidden="true"
                                  xmlns="http://www.w3.org/2000/svg"
                                  width={24}
                                  height={24}
                                  fill="none"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M5 12h14m-7 7V5"
                                  />
                                </svg>
                              </button>
                            </div>
                          </form>
                        </td>
                        <td className="px-6 py-4 font-semibold text-heading">
                          {prod.price}
                        </td>
                        <td className="px-6 py-4 font-semibold text-heading">
                          {prod.price * prod.count}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            onClick={() => delCartItem(prod.product._id)}
                            className="font-medium text-fg-danger hover:underline cursor-pointer"
                          >
                            Remove
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <Button
                  className="w-full mt-4 bg-blue-500 hover:bg-red-600"
                  onClick={() => removeCart()}
                >
                  Clear Cart
                </Button>
              </div>
            </div>

            <div className="w-1/4 my-5 mx-5 pt-5">
              <div className="border-2 border-default-medium rounded-lg p-5">
                <h2 className="text-lg font-semibold mb-4 bg-green-500 rounded-xl text-center">
                  Order Summary
                </h2>
                <div className="flex justify-between mb-2">
                  <span className="font-light underline">Products in cart</span>
                  <span className="font-semibold">
                    {" "}
                    {cartData?.data?.products.length}
                  </span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="font-bold">Subtotal</span>
                  <span className="font-semibold">
                    EGP {cartData?.data?.totalCartPrice}
                  </span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="underline font-bold">Tax</span>
                  <span className="font-semibold underline">
                    EGP {cartData?.data?.totalCartPrice * 0.15}
                  </span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="font-extrabold underline text-green-500">
                    Total
                  </span>
                  <span className="font-semibold underline text-green-600">
                    EGP{" "}
                    {cartData?.data?.totalCartPrice +
                      cartData?.data?.totalCartPrice * 0.15}
                  </span>
                </div>
              </div>
              <Button className="w-full mt-4 bg-green-600">
                <Link href={`/checkout/${cartData?.cartId}`} className="w-full h-full">Checkout</Link>
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <Image
          src={cartImge}
          alt="empty cart"
          className="w-100 h-100 mx-auto my-10"
          width={300}
          height={300}
        />
      )}
    </>
  );
}
