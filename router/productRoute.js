const express = require("express");
const router = express.Router();

const auth = require("../config/jwt").jwtAuthMiddleware;
const permit = require("../middleware/permissionMiddleware");
const productCtrl = require("../controllers/productController");

// READ --> Admin, Moderator, User
router.get("/", auth, permit("product:read"), productCtrl.getAllProducts);
router.get("/:id", auth, permit("product:read"), productCtrl.getProductById);

// CREATE --> Admin only
router.post("/", auth, permit("product:create"), productCtrl.createProduct);

// UPDATE --> Admin, Moderator
router.put("/:id", auth, permit("product:update"), productCtrl.updateProduct);

// DELETE --> Admin only
router.delete("/:id", auth, permit("product:delete"), productCtrl.deleteProduct);

module.exports = router;
