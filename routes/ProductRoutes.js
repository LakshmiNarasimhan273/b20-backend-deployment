const express = require("express");
const { createProduct, getProducts, updateProduct, deleteProduct } = require("../controller/ProductController");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/", authMiddleware(["seller"]), createProduct); // only accessible by seller
// router.get("/", authMiddleware(), getProducts); -> Need to login for accessing this API
router.get("/", getProducts); // -> No authorization needed
router.put("/:id", authMiddleware(["seller"]), updateProduct); // only accessible by seller
router.delete("/:id", authMiddleware(["seller"]), deleteProduct); // only accessible by seller

module.exports = router;