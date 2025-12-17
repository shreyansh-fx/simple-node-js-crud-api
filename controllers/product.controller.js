const mongoose = require("mongoose");
const express = require("express");
const Product = require("../models/products.model.js");

//*CREATE-->
const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(200).json({
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//*READ-->
const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json({
      products,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getProduct = async (req, res) => {
  try {
    const { id } = req.params; // req.params.id
    const product = await Product.findById(id); //*this is working for id but for for name

    res.status(200).json({ product });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//*UPDATE-->
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndUpdate(id, req.body); //by default mongoose returns the old data

    if (!product) return res.status(404).json({ message: "Product not found" });
    //if the product doesnt exist

    const updatedProduct = await Product.findById(id);
    res.status(200).json({ updatedProduct });
  } catch (error) {
    res.status(500).json({
      message: "smthin tripin",
    });
  }
};

//*DELETE-->
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product) return res.status(404).json({ message: "product not found" });

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
};
