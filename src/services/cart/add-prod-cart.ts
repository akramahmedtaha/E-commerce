'use server'
import { getAccessToken } from "@/schema/access-token";



export async function addToCart(productId:string) {
    const token= await getAccessToken()
    
    if (!token) {
        throw new Error ('unauthorized...')
    }
    const response = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
        cache: 'no-store',
        method:'POST',
        headers:{
            token:token,
            'content-type':'application/json'
        },
        body:JSON.stringify({
        productId
        })
    })
    const payload=await response.json()
    console.log(payload);
    return payload
    
}