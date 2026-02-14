"use client";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

import toast from "react-hot-toast";
import { payCashOrder } from "@/services/cart/pay-cash";
import { shipping } from "@/types/cart-response";
import { payOnlineOrder } from "@/services/cart/pay-online";



export default function CheckoutForm({cartId}:{cartId:string}) {
  const [isOnline, setisOnline]=useState(true)
  const router = useRouter();
  
  async function payCash(cartId: string, shippingAddress: shipping) {
    const response = await payCashOrder(cartId, shippingAddress);
    console.log(response);
    if (response.status=='success') {
      toast.success ('Order sent and will deliver')
      router.push('/')
    }else{
      toast.error ('error')
    }
  }

  async function payOnline(cartId: string, shippingAddress: shipping) {
    const response = await payOnlineOrder(cartId, shippingAddress);
    console.log(response);
    if (response.status=='success') {
      window.location.href=response.session.url
    }else{
      toast.error ('error')
    }
  }
  
  const[isLoding ,setisLoding]=useState(false)
  const form = useForm({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },

  });
  async function submitForm(values:shipping) {
    setisLoding(true)
    const shippingAddress = {
      ...values
    }
    if (isOnline) {
      payOnline (cartId, shippingAddress)
    }else {
      payCash (cartId, shippingAddress)
    }
    console.log(values); 
    setisLoding(false)
  }

  return (
    <>
      <div className="w-1/2 mx-auto p-15 mt-2 min-h-96 border-2 rounded-2xl">
        <h2 className=" font-bold underline text-2xl font-mono text-center text-green-600">
          shipping Address
        </h2>
        <form onSubmit={form.handleSubmit(submitForm)}>
          <div className="mt-2">
            <Controller
              name="details"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>details:</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your details"
                    type="details"
                    autoComplete="off"
                  />
                </Field>
              )}
            />
          </div>
          <div className="mt-2">
            <Controller
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>phone:</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your phone name"
                    type="number"
                    autoComplete="off"
                  />
                </Field>
              )}
            />
          </div>

          <div className="mt-2">
            <Controller
              name="city"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>City:</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your city name"
                    type="text"
                    autoComplete="off"
                  />
                </Field>
              )}
            />
          </div>

          <div className="mt-2">
            <Controller
              name="postalCode"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>postalCode:</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your postalCode"
                    type="number"
                    autoComplete="off"
                  />
                </Field>
              )}
            />
          </div>


          <Button onClick={()=>{setisOnline(false)}} disabled={isLoding} type="submit" className="my-5 w-full bg-green-600">
            {isLoding? 
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 animate-spin">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
            :'Pay Cash'}
          </Button>

          <Button onClick={()=>{setisOnline(true)}} disabled={isLoding} type="submit" className="my-5 w-full bg-blue-600">
            {isLoding? 
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 animate-spin">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
            :'Pay Online'}
          </Button>




        </form>
      </div>
    </>
  );
}
