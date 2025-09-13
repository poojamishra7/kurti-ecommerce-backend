import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    productId: { type: String, unique: true },
    name: { type: String, required: true },
    images: { type: [String], default: [] },
    originalPrice: { type: Number, required: true },
    salePrice: { type: Number, required: true },
    discount: {
      type: Number,
      default: function () {
        if (this.originalPrice && this.salePrice) {
          return Math.round(
            ((this.originalPrice - this.salePrice) / this.originalPrice) * 100
          );
        }
        return 0;
      },
    },
    rating: { type: Number, default: 0 }, 
    reviews: { type: Number, default: 0 },
    sizes: { type: [String], default: [] },
    colors: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    category: { type: String, required: true },
    stock: { type: Number, default: 0 },
    slug: { type: String, unique: true },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

// 🔑 Auto-generate slug
productSchema.pre("save", function (next) {
  if (!this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
  }
  next();
});

// 🔑 Auto-increment productId (P0001, P0002...)
productSchema.pre("save", async function (next) {
  if (this.isNew) {
    const lastProduct = await mongoose
      .model("Product", productSchema)
      .findOne({})
      .sort({ createdAt: -1 });

    let nextId = 1;
    if (lastProduct?.productId) {
      nextId = parseInt(lastProduct.productId.replace("P", "")) + 1;
    }
    this.productId = "P" + nextId.toString().padStart(4, "0");
  }
  next();
});

export default mongoose.model("Product", productSchema);