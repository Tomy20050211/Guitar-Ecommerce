import { NextResponse } from "next/server";
import ShoppinModel from "@/src/models/ShoppinModel";
import { connectDB } from "@/src/database/mongoDB";

// GET: lista favoritos
export async function GET() {
  try {
    await connectDB();

    const favorites = await ShoppinModel.find({ type: "favorite" })
      .populate("product")
      .lean();

    // Devolvemos el producto (y opcionalmente quantity)
    return NextResponse.json(
      favorites.map((f) => ({
        _id: (f.product as any)?._id ?? f.product,
        name: (f.product as any)?.name,
        stock: (f.product as any)?.stock,
        price: (f.product as any)?.price,
        imageUrl: (f.product as any)?.imageUrl,
        quantity: f.quantity,
      }))
    );
  } catch (error) {
    return NextResponse.json(
      { error: "error" },
      { status: 500 }
    );
  }
}

// POST: agregar favorito
export async function POST(req: Request) {
  try {
    await connectDB();

    const { productId } = await req.json();

    const item = await ShoppinModel.create({
      product: productId,
      quantity: 1,
      type: "favorite",
    });

    return NextResponse.json(item);
  } catch (error) {
    return NextResponse.json(
      { error: "error" },
      { status: 500 }
    );
  }
}

// DELETE: quitar favorito
export async function DELETE(req: Request) {
  try {
    await connectDB();

    const { productId } = await req.json();

    await ShoppinModel.deleteOne({
      product: productId,
      type: "favorite",
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: "error" },
      { status: 500 }
    );
  }
}

