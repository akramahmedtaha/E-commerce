"use client"
import { Button } from '@/components/ui/button'
import { CardFooter } from '@/components/ui/card'
import { addToCart } from '@/services/cart/add-prod-cart'
import { addToWishlist } from '@/services/wishlist/add-prod-wish'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Loader, ShoppingCart } from 'lucide-react'
import React from 'react'
import toast from 'react-hot-toast'

export default function AddBtn({productId}:{productId:string}) {
  const queryClient = useQueryClient();
    const{data,error,isError,isPending,mutate:addProductToCart} =useMutation({
        mutationFn:addToCart,
        onSuccess:(data)=>{
            toast.success(data?.message)
            queryClient.invalidateQueries({queryKey:["get-cart"]})
        },
        onError:()=>{
            toast.error('Failed to add product to cart.Login First')
        }   
      });
      // console.log("Mutation data:", data);
      const{mutate:addProductToWishList}=useMutation({
        mutationFn:addToWishlist,
        onSuccess:(data)=>{ 
            toast.success(data?.message)
        },
        onError:()=>{
            toast.error('Failed to add product to wishlist.Login First')
        }   
      });

      
  return (
    <>
    <CardFooter className="flex justify-between">
        <Button onClick={() => {addProductToCart(productId)}} className="w-3/4  bg-green-500">
          {isPending ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <ShoppingCart className="mr-2 h-4 w-4" />}
          
          Add to Cart
          </Button>
        <span onClick={() => {addProductToWishList(productId)}}>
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
        </span>
        
      </CardFooter>
      
    </>
  )
}
