const express = require('express');
const router = express.Router();
const controller = require('../Controllers/orderController');

router.get("/", controller.findAll);
router.get("/:id", controller.getById);
router.post("/create", controller.createOrder);
router.put("/update/:id", controller.updateOrder);
router.put("/status/:id", controller.updateStatus);
router.delete("/:id", controller.deleteOrder);

module.exports = router;