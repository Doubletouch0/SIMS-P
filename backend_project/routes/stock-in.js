const express = require('express');
const router = express.Router();

const {
    getAllStockIns,
    getStockInById,
    createStockIn,
    updateStockIn,
    deleteStockIn
} = require('../repositories/Stock-in');

// Get all stock-in records
router.get('/', (req, res) => {
    getAllStockIns((err, results) => {
        if (err) {
            console.error('Error fetching stock-in records:', err);
            res.status(500).json({ error: 'Failed to fetch stock-in records' });
            return;
        }
        res.json(results);
    });
});

// Get a specific stock-in record by ID
router.get('/:id', (req, res) => {
    const { id } = req.params;
    getStockInById(id, (err, result) => {
        if (err) {
            console.error('Error fetching stock-in record:', err);
            res.status(500).json({ error: 'Failed to fetch stock-in record' });
            return;
        }
        if (!result) {
            res.status(404).json({ error: 'Stock-in record not found' });
            return;
        }
        res.json(result);
    });
});

// Create a new stock-in record
router.post('/', (req, res) => {
    const stockInData = req.body;
    createStockIn(stockInData, (err, result) => {
        if (err) {
            console.error('Error creating stock-in record:', err);
            res.status(500).json({ error: 'Failed to create stock-in record' });
            return;
        }
        res.status(201).json(result);
    });
});

// Update a stock-in record
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const stockInData = req.body;
    updateStockIn(id, stockInData, (err, result) => {
        if (err) {
            console.error('Error updating stock-in record:', err);
            res.status(500).json({ error: 'Failed to update stock-in record' });
            return;
        }
        res.json(result);
    });
});

// Delete a stock-in record
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    deleteStockIn(id, (err, result) => {
        if (err) {
            console.error('Error deleting stock-in record:', err);
            res.status(500).json({ error: 'Failed to delete stock-in record' });
            return;
        }
        res.json(result);
    });
});

module.exports = router;