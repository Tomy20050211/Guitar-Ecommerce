import mongoose, { Schema } from "mongoose";

const shoppingSchema = new Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "GuitarsDB",
      required: true,
    },

    quantity: {
      type: Number,
      default: 1,
    },

    // Comparten el mismo modelo/colección para carrito y favoritos
    type: {
      type: String,
      enum: ["cart", "favorite"],
      default: "cart",
      required: true,
    },
  },
  { timestamps: true }
);

// Evita duplicados en favoritos/cart por producto
shoppingSchema.index({ product: 1, type: 1 }, { unique: true });

// Import importante: asegura que el modelo "GuitarsDB" esté registrado antes de hacer populate.
import "@/src/models/GuitarModel";

export default mongoose.models.Cart || mongoose.model("Cart", shoppingSchema);



