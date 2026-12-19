import { Router } from "express";
import { authenticate, adminOnly } from "../middleware/auth.js";

import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

const router = Router();

router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", authenticate, adminOnly, createProduct);
router.patch("/:id", authenticate, adminOnly, updateProduct);
router.delete("/:id", authenticate, adminOnly, deleteProduct);

export default router;
