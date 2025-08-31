const express = require("express");
const router = express.Router();

const {
  postGrocery,
  getGroceries,
  getGroceryByName,
  updateGrocery,
  deleteGrocery
} = require("../controller/grocery.controller");

router.post("/postdata", postGrocery);
router.get("/getdata", getGroceries);
router.get("/getdata/:itemName", getGroceryByName);
router.put("/update/:id", updateGrocery);
router.delete("/delete/:id", deleteGrocery);

module.exports = router;
