const express = require('express');
const router = express.Router();
const controller = require('../Controllers/productController');

router.get("/", controller.findAll);
router.get("/:id", controller.getById);
router.post("/create", controller.createProduct);
router.put("/update/:id", controller.updateProduct);
router.delete("/:id", controller.deleteProduct);
module.exports = router;