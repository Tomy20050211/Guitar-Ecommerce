

import { NextResponse } from "next/server";
import { connectDB } from "@/src/database/mongoDB";
import UserModel from "@/src/models/UserModel";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    await connectDB();

    await UserModel.create({
      email,
      password,
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Error al registrar usuario" },
      { status: 500 }
    );
  }
}