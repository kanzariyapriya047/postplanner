const express = require("express");

const {
    addClient,
    getAllClients,
    getClientById,
    updateClient,
    deleteClient
} = require("../controllers/clientController");

const router = express.Router();

router.post("/add", addClient);
router.get("/", getAllClients);
router.get("/:id", getClientById);
router.put("/:id", updateClient);
router.delete("/:id", deleteClient);

module.exports = router;