const express = require("express");
const router = express.Router();
const productController = require("../controllers/admin/products");

// POST /admin/products  Uus toode
router.post("/products", productController.createProduct);

// GET /admin/products Koik tooted
router.get("/products", productController.getProducts);

// GET /admin/products/:id ID jargi
router.get("/products/:id", productController.getProductById);

// PUT /admin/products/:id Uuendab toodet
router.put("/products/:id", productController.updateProduct);

// DELETE /admin/products/:id Kustutab ID jargi
router.delete("/products/:id", productController.deleteProduct);

module.exports = router;
