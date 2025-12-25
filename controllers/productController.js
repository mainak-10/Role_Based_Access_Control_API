const Product = require("../models/productSchema");

/**
 * @desc    Create product (ADMIN only)
 * @route   POST /api/products
 * @access  Admin
 */
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price } = req.body;

    if (!name || !price) {
      return res.status(400).json({ msg: "Name and price are required" });
    }

    const product = await Product.create({
      name,
      description,
      price,
      createdBy: req.user.id // comes from JWT
    });

    res.status(201).json({
      msg: "Product created successfully",
      product:product
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * @desc    Get all products
 * @route   GET /api/products
 * @access  Admin, Moderator, User
 */
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("createdBy", "name email role");

    res.status(200).json(products);

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * @desc    Get single product
 * @route   GET /api/products/:id
 * @access  Admin, Moderator, User
 */
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("createdBy", "name email");

    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }

    res.status(200).json(product);

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * @desc    Update product
 * @route   PUT /api/products/:id
 * @access  Admin, Moderator
 */
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }

    product.name = req.body.name || product.name;
    product.description = req.body.description || product.description;
    product.price = req.body.price || product.price;

    const updatedProduct = await product.save();

    res.status(200).json({
      msg: "Product updated successfully",
      updatedProduct:updatedProduct
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * @desc    Delete product
 * @route   DELETE /api/products/:id
 * @access  Admin
 */
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }

    await product.deleteOne();

    res.status(200).json({ msg: "Product deleted successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};
