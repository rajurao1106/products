import express from "express";
import {
  deleteProduct,
  getProduct,
  sendProduct,
  updateProduct,
} from "../controllers/productControllers.js";
import { upload } from "../controllers/productControllers.js";

const productRouter = express.Router();

productRouter.get("/get", getProduct);
productRouter.post("/send", upload.single("image"), sendProduct);
productRouter.put("/update/:id", updateProduct);
productRouter.delete("/delete/:id", deleteProduct);

export default productRouter;