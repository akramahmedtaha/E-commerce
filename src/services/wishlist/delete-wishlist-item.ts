'use server'
import { getAccessToken } from "@/schema/access-token";



export async function deleteWishlistItem(productId:string) {
    const token= await getAccessToken()
    
    if (!token) {
        throw new Error ('unauthorized...')
    }
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
        method:'DELETE',
        headers:{
            token:token,
            'content-type':'application/json'
        },
        
    })
    const payload=await response.json()
    console.log(payload);
    return payload
    
}