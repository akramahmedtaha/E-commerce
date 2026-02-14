"use client";
import Link from "next/link";
import React, { useState } from "react";
import imgLogo from "../../../assets/images/freshcart-logo.svg";
import Image from "next/image";
import { signOut, useSession } from "next-auth/react";
import { CartResponse } from "@/types/cart-response";
import { useQuery } from "@tanstack/react-query";
import { count } from 'console';

export default function Navbar() {
  const {data: cartData,isLoading,error,isError,} = useQuery<CartResponse>({
    queryKey: ["get-cart"],
    queryFn: async () => {
      const resp = await fetch("/api/cart");
      const payload = await resp.json();
      return payload;
    },
  });

  const {data: wishlistData} = useQuery<CartResponse>({
    queryKey: ["get-wishlist"],
    queryFn: async () => {
      const resp = await fetch("/api/wishlist");
      const payload = await resp.json();
      return payload;
    },
  });


  const { status, data:session } = useSession();
  console.log(status);

  function logout() {
    signOut({
      callbackUrl: "/login",
    });
  }

  const [isOpen, setIsOpen] = useState(false);
  function toggleNav() {
    setIsOpen(!isOpen);
  }
  const path = [
    { name: "Home", href: "/" },
    { name: "Category", href: "/category" },
    { name: "Brand", href: "/brand" },
    // { name: "Cart", href: "/cart" },
    // { name: "WishList", href: "/wishlist" },
    { name: "Subcategory", href:"/subcategory"}
  ];
  const authPath = [
    { name: "Login", href: "/login" },
    { name: "Register", href: "/register" },
  ];

  return (
    <>
      <nav className="bg-gray-100 w-full">
        <div className="max-w-full flex flex-wrap md:flex-nowrap md:gap-5 items-center justify-between mx-10 p-2 text-xs">
          <Link
            href={"/"}
            // href="https://flowbite.com/"
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <Image
              quality={100}
              src={imgLogo}
              alt="Freshcart Logo"
              width={150}
              height={50}
            />
          </Link>
          <button
            data-collapse-toggle="navbar-default"
            onClick={toggleNav}
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary"
            aria-controls="navbar-default"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-6 h-6"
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
                strokeWidth={2}
                d="M5 7h14M5 12h14M5 17h14"
              />
            </svg>
          </button>
          <div
            className={`${!isOpen && "hidden"} w-full md:flex justify-between`}
            id="navbar-default"
          >
            <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
              {path.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="block py-2 px-3 text-black bg-brand rounded md:bg-transparent md:text-fg-brand md:p-0"
                    aria-current="page">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
              
              {status == "authenticated" ? (
                <>
                  <li className="relative">
                    {cartData?.numOfCartItems>0 && <span className=" absolute bottom-3.5 start-2 p-1 rounded-full text-center">{cartData?.numOfCartItems}</span>
                     }
                    <Link href={"/cart"}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-6">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"/>
                    </svg>
                    </Link>
                  </li>
                  <li className="relative">
                    {wishlistData?.count>0 && <span className=" absolute bottom-3.5 start-1 p-1 rounded-full text-center">{wishlistData?.count}</span>
                     }
                    <Link href={"/wishlist"}>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="size-6"
                    >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                    />
        </svg>
                    </Link>
                  </li>
                  <li>Hi , {session?.user?.name}</li>
                  <li onClick={logout} className="cursor-pointer">
                    Logout
                  </li>
                </>
              ) : (
                authPath.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href}
                      className="block py-2 px-3 text-black bg-brand rounded md:bg-transparent md:text-fg-brand md:p-0"
                      aria-current="page">
                      {item.name}
                    </Link>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
