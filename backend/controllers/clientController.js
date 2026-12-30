const Client = require("../models/Client");

// Add Client
const addClient = async (req, res) => {
    try {
        const client = new Client(req.body);
        const savedClient = await client.save();

        res.status(201).json({
            message: "Client Added Successfully",
            data: savedClient
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Clients
const getAllClients = async (req, res) => {
    try {
        const clients = await Client.find();

        res.status(200).json({
            message: "Clients Fetched Successfully",
            data: clients
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Client By ID
const getClientById = async (req, res) => {
    try {
        const client = await Client.findById(req.params.id);

        if (!client) {
            return res.status(404).json({
                message: "Client Not Found"
            });
        }

        res.status(200).json({ data: client });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Client
const updateClient = async (req, res) => {
    try {
        const client = await Client.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!client) {
            return res.status(404).json({
                message: "Client Not Found"
            });
        }

        res.status(200).json({
            message: "Client Updated Successfully",
            data: client
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Client
const deleteClient = async (req, res) => {
    try {
        const client = await Client.findByIdAndDelete(req.params.id);

        if (!client) {
            return res.status(404).json({
                message: "Client Not Found"
            });
        }

        res.status(200).json({
            message: "Client Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addClient,
    getAllClients,
    getClientById,
    updateClient,
    deleteClient
};