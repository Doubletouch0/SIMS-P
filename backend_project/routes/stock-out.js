const express = require('express');
const router = express.Router();
const {
    getAllStockOuts,
    getStockOutById,
    createStockOut,
    updateStockOut,
    deleteStockOut
} = require('../repositories/stock-out');
// Get all stock-out records
router.get('/', (req, res) => {
    getAllStockOuts((err, results) => {
        if (err) {
            console.error('Error fetching stock-out records:', err);
            res.status(500).json({ error: 'Internal Server Error' });
            return;
        }
        res.json(results);
    });
});

// Get a specific stock-out record by ID
router.get('/:id', (req, res) => {
    const { id } = req.params;
    getStockOutById(id, (err, result) => {
        if (err) {
            console.error('Error fetching stock-out record:', err);
            res.status(500).json({ error: 'Internal Server Error' });
            return;
        }
        if (!result) {
            res.status(404).json({ error: 'Stock-out record not found' });
            return;
        }
        res.json(result);
    });
});

// Create a new stock-out record
router.post('/', (req, res) => {
    const stockOutData = req.body;
    createStockOut(stockOutData, (err, result) => {
        if (err) {
            console.error('Error creating stock-out record:', err);
            res.status(500).json({ error: 'Internal Server Error' });
            return;
        }
        res.status(201).json(result);
    });
});

// Update a stock-out record
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const stockOutData = req.body;
    updateStockOut(id, stockOutData, (err, result) => {
        if (err) {
            console.error('Error updating stock-out record:', err);
            res.status(500).json({ error: 'Internal Server Error' });
            return;
        }
        res.json(result);
    });
});

// Delete a stock-out record
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    deleteStockOut(id, (err, result) => {
        if (err) {
            console.error('Error deleting stock-out record:', err);
            res.status(500).json({ error: 'Internal Server Error' });
            return;
        }
        res.json(result);
    });
});

module.exports = router;