

const groceries = require("../model/grocery.model");


const postGrocery = async (req, res) => {
  try {
    const newEntry = req.body;

    const existingItem = groceries.find(item => item.name === newEntry.name);
    if (existingItem) {
      return res.status(400).send({ message: "Item already exists" });
    }

    groceries.push(newEntry);
    res.status(201).send({ message: "Item Added", result: groceries });
  } catch (err) {
    res.status(500).send({ message: "Error Adding Item", result: err.message });
  }
};


const getGroceries = async (req, res) => {
  try {
    res.status(200).send({ message: "All Items Retrieved", result: groceries });
  } catch (err) {
    res.status(500).send({ message: "Failed to Retrieve", result: err.message });
  }
};


const getGroceryByName = async (req, res) => {
  try {
    const { itemName } = req.params;
    const result = groceries.filter((item) => item.name.toLowerCase() === itemName.toLowerCase());

    if (result.length === 0) {
      return res.status(404).send({ message: `No item found for '${itemName}'` });
    }

    res.status(200).send({ message: "Items Found", count: result.length, result });
  } catch (err) {
    res.status(500).send({ message: "Error", result: err.message });
  }
};

const updateGrocery = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;

    const index = groceries.findIndex(item => item.id === Number(id));
    if (index === -1) {
      return res.status(404).send({ message: "ID not found" });
    }

    groceries[index] = { ...groceries[index], ...updatedData };
    res.status(200).send({ message: "Item Updated", result: groceries });
  } catch (err) {
    res.status(500).send({ message: "Update Failed", result: err.message });
  }
};


const deleteGrocery = async (req, res) => {
  try {
    const { id } = req.params;

    const index = groceries.findIndex(item => item.id === Number(id));
    if (index === -1) {
      return res.status(404).send({ message: "ID not found" });
    }

    groceries.splice(index, 1);
    res.status(200).send({ message: "Item Deleted", result: groceries });
  } catch (err) {
    res.status(500).send({ message: "Delete Failed", result: err.message });
  }
};

module.exports = {
  postGrocery,
  getGroceries,
  getGroceryByName,
  updateGrocery,
  deleteGrocery
};
