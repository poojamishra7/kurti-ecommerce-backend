import { connectDB } from "../config/db";
import { Category } from "../models/Category";
import Product from "../models/Product";

async function run() {
  await connectDB();
  await Category.deleteMany({});
  await Product.deleteMany({});

  const cat = await Category.create({ name: "Kurtis", slug: "kurtis", description: "All kurtis" });
  await Product.create({
    title: "Classic Cotton Kurti",
    slug: "classic-cotton-kurti",
    description: "Breathable cotton kurti perfect for daily wear",
    category: cat._id,
    images: [],
    basePrice: 799,
    mrp: 999,
    variants: [
      { size: "S", stock: 20, price: 799, sku: "CCK-S" },
      { size: "M", stock: 20, price: 799, sku: "CCK-M" },
      { size: "L", stock: 20, price: 799, sku: "CCK-L" }
    ]
  });

  console.log("Seeded categories and products");
  process.exit(0);
}

run();
