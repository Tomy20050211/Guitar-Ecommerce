import { NextResponse } from "next/server";
import { connectDB } from "@/src/database/mongoDB";
import GuitarModel from "@/src/models/GuitarModel";

export async function GET() {
    try {
        await connectDB()

        const data = await GuitarModel.find()

        return NextResponse.json(data)
        
    } catch (error) {
        return NextResponse.json({message: "error", status: 500})
    }
}