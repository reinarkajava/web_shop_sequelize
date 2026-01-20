const experss = require("express");
const router = experss.Router();
const orderController = require("../controllers/order");


router.post("/create", orderController.createOrder);


router.get("/", orderController.getOrders);

module.exports = router;