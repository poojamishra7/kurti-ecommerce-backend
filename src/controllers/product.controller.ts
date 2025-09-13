import { Request, Response } from "express";
import Product from "../models/Product";

// Create Product
export const createProduct = async (req: Request, res: Response) => {
  try {
    const {
      name,
      images,
      originalPrice,
      salePrice,
      sizes,
      colors,
      featured,
      category,
      stock,
      tags,
    } = req.body;

    const product = new Product({
      name,
      images,
      originalPrice,
      salePrice,
      sizes,
      colors,
      featured,
      category,
      stock,
      tags,
    });

    await product.save();
    res.status(201).json(product);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

// Get All Products
export const getProducts = async (req: Request, res: Response) => {
  try {
    const { category, featured, search } = req.query;

    let filter: any = {};
    if (category) filter.category = category;
    if (featured) filter.featured = featured === "true";
    if (search) filter.name = { $regex: search as string, $options: "i" };

    const products = await Product.find(filter).sort({ createdAt: -1 });

    res.json(products);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

// Get Product by productId
export const getProductById = async (req: Request, res: Response) => {
  try {
    const product = await Product.findOne({ productId: req.params.id });
    if (!product) return res.status(404).json({ msg: "Product not found" });
    res.json(product);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

// Update Product
export const updateProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.findOneAndUpdate(
      { productId: req.params.id },
      req.body,
      { new: true }
    );
    if (!product) return res.status(404).json({ msg: "Product not found" });
    res.json(product);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

// Delete Product
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.findOneAndDelete({ productId: req.params.id });
    if (!product) return res.status(404).json({ msg: "Product not found" });
    res.json({ msg: "Product deleted successfully" });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
