
import { Cart } from "../models/Cart";
import { Request, Response } from "express";
import Product from "../models/Product";

export const addToCart = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || req.body.userId;
    const { productId, selectedSize, selectedColor, quantity } = req.body;

    if (!userId || !productId || !selectedSize || !quantity) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (quantity < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }
    if (product.stock < quantity) {
      return res.status(400).json({ message: "Not enough stock available" });
    }

    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
    }

    // ✅ match by product + size + color
    const existingItem = cart.items.find(
      (i) =>
        i.product.toString() === productId &&
        i.selectedSize === selectedSize &&
        (i.selectedColor || "") === (selectedColor || "")
    );

    if (existingItem) {
      existingItem.quantity += quantity;
      if (existingItem.quantity > product.stock) {
        return res.status(400).json({ message: "Exceeds available stock" });
      }
    } else {
      cart.items.push({
        product: productId,
        selectedSize,
        selectedColor,
        quantity,
        priceAtAdd: product.salePrice,
      });
    }

    await cart.save();
    res.json(cart);
  } catch (err: any) {
    res.status(500).json({ message: "Error adding to cart", error: err.message });
  }
};


export const updateCart = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || req.body.userId;
    const { productId, selectedSize, selectedColor, quantity } = req.body;

    let cart = await Cart.findOne({ user: userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.find(
      (i) =>
        i.product.toString() === productId &&
        i.selectedSize === selectedSize &&
        (i.selectedColor || "") === (selectedColor || "")
    );
    if (!item) return res.status(404).json({ message: "Item not found" });

    if (quantity < 1) {
      cart.items = cart.items.filter(
        (i) =>
          !(
            i.product.toString() === productId &&
            i.selectedSize === selectedSize &&
            (i.selectedColor || "") === (selectedColor || "")
          )
      );
    } else {
      item.quantity = quantity;
    }

    await cart.save();
    res.json(cart);
  } catch (err: any) {
    res.status(500).json({ message: "Error updating cart", error: err.message });
  }
};

export const removeFromCart = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || req.body.userId;
    const { productId, selectedSize, selectedColor } = req.body;

    let cart = await Cart.findOne({ user: userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter(
      (i) =>
        !(
          i.product.toString() === productId &&
          i.selectedSize === selectedSize &&
          (i.selectedColor || "") === (selectedColor || "")
        )
    );

    await cart.save();
    res.json(cart);
  } catch (err: any) {
    res.status(500).json({ message: "Error removing from cart", error: err.message });
  }
};

export const getCart = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Login required" });
    }

    const cart = await Cart.findOne({ user: userId }).populate("items.product");

    if (!cart) {
      return res.json({ items: [] });
    }

    res.json(cart);
  } catch (err: any) {
    res.status(500).json({ message: "Error fetching cart", error: err.message });
  }
};

export const mergeCart = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    const { items } = req.body; // guest cart items from localStorage

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "No items to merge" });
    }

    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
    }

    for (const guestItem of items) {
      const { productId, selectedSize, selectedColor, quantity, priceAtAdd } = guestItem;

      const product = await Product.findById(productId);
      if (!product) continue;

      // ✅ check existing entry by product + size + color
      const existingItem = cart.items.find(
        (i) =>
          i.product.toString() === productId &&
          i.selectedSize === selectedSize &&
          (i.selectedColor || "") === (selectedColor || "")
      );

      if (existingItem) {
        existingItem.quantity += quantity;
        if (existingItem.quantity > product.stock) {
          existingItem.quantity = product.stock; // cap to available stock
        }
      } else {
        cart.items.push({
          product: productId,
          selectedSize,
          selectedColor,
          quantity: Math.min(quantity, product.stock),
          priceAtAdd: priceAtAdd || product.salePrice,
        });
      }
    }

    await cart.save();
    res.json({ message: "Cart merged successfully", cart });
  } catch (err: any) {
    res.status(500).json({ message: "Error merging cart", error: err.message });
  }
};

