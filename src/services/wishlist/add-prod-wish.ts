'use server'
import { getAccessToken } from "@/schema/access-token";


export async function addToWishlist(productId:string) {
     const token= await getAccessToken()
        
        if (!token) {
            throw new Error ('unauthorized...')
        }

    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`, {
        method:'POST',
        headers:{  
            token:token,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            productId: productId
        })
    })
    const payload=await response.json()
    console.log(payload);
    return payload
}