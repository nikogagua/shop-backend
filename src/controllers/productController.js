import mongoose from "mongoose";
import Product from "../models/Product.js";

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

export const getProducts = async (req, res) => {
  try {
    const { category, minPrice, maxPrice } = req.query;
    const filter = {};

    if (typeof category === "string" && category.trim() !== "") {
      filter.category = category.trim();
    }

    if (minPrice !== undefined && minPrice !== "") {
      const parsedMin = Number(minPrice);
      if (Number.isNaN(parsedMin)) {
        return res
          .status(400)
          .json({ message: "minPrice must be a valid number" });
      }
      filter.price = filter.price || {};
      filter.price.$gte = parsedMin;
    }

    if (maxPrice !== undefined && maxPrice !== "") {
      const parsedMax = Number(maxPrice);
      if (Number.isNaN(parsedMax)) {
        return res
          .status(400)
          .json({ message: "maxPrice must be a valid number" });
      }
      filter.price = filter.price || {};
      filter.price.$lte = parsedMax;
    }

    const products = await Product.find(filter);
    res.status(200).json(products);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch products", error: err.message });
  }
};

export const getProductById = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).json({ message: "Invalid product ID" });
  }

  try {
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch product", error: err.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res
      .status(400)
      .json({ message: "Failed to create product", error: err.message });
  }
};

export const updateProduct = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).json({ message: "Invalid product ID" });
  }
  try {
    const updated = await Product.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(updated);
  } catch (err) {
    res
      .status(400)
      .json({ message: "Failed to update product", error: err.message });
  }
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).json({ message: "Invalid product ID" });
  }

  try {
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted", id: deleted._id });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to delete product", error: err.message });
  }
};
