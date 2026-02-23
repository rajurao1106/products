import productSchema from "../models/productSchema.js";
import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
import multer from "multer";
import fs from "fs";

dotenv.config();
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

const storage = multer.diskStorage({
  filename: (req, file, cd)=>{
    cd(null, Date.now() + "-" + file.originalname)
  }
})

export const upload = multer({ storage });

export const sendProduct = async (req, res) => {
  try {
    const { name, price, description } = req.body;

    let imageUrl = "";
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "products",
      });
      imageUrl = result.secure_url;
      fs.unlink(req.file.path, () => {});
    }

    const productData = await productSchema.create({
      name,
      price,
      description,
      image: imageUrl,
    });

    res.status(201).json({
      message: "product created successfully",
      productData,
    });
  } catch (error) {
    if (req.file?.path) fs.unlink(req.file.path, () => {});
    res.status(500).json({ error: error.message });
  }
};

export const getProduct = async (req, res) => {
  try {
    const productData = await productSchema.find();
    res.status(200).json({ message: "product get successfully", productData });
  } catch (error) {
    console.error(error);
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const productData = await productSchema.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res
      .status(200)
      .json({ message: "product updated successfully", productData });
  } catch (error) {
    console.error(error);
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const productData = await productSchema.findByIdAndDelete(id);
    res
      .status(200)
      .json({ message: "product deleted successfully", productData });
  } catch (error) {
    console.error(error);
  }
};

