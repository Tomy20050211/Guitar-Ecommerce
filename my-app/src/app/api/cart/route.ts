// app/api/cart/route.js

import { NextResponse } from "next/server";
import ShoppinModel from "@/src/models/ShoppinModel";
import { connectDB } from "@/src/database/mongoDB";

export async function POST(req: Request) {
  try {
    await connectDB();

    const { productId } = await req.json();

    const item = await ShoppinModel.create({
      product: productId,
      quantity: 1,
      type: "cart",
    });

    return NextResponse.json(item);
  } catch (error) {
    return NextResponse.json(
      { error: "error"},
      { status: 500 }
    );
  }
}