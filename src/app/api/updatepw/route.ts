import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest) {
    const token =await getToken({req});
    if(!token) {
        return NextResponse.json("Unauthorized", { status: 401 });
    }
    const resp= await fetch(`https://ecommerce.routemisr.com/api/v1/users/changeMyPassword`, {
        method: "PUT",
        headers: {
            token: token.token,
            'Contact-Type': 'application/json',
        //   Authorization: `Bearer ${token.accessToken}`,
        },
      }) 
      const payload= await resp.json();
      return NextResponse.json(payload);
}