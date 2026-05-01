const express=require('express');
const router = express.Router();

const {
    getAllSpareParts,
    getSparePartById,
    createSparePart,
    updateSparePart,
    deleteSparePart
} = require('../repositories/spare-parts');

// Get all spare parts
router.get('/', (req, res) => {
    getAllSpareParts((err, results) => {
        if (err) {
            res.status(500).json({ error: 'Failed to fetch spare parts' });
            return;
        }
        res.json(results);
    });
});

// Get a spare part by ID
router.get('/:id', (req, res) => {
    const id = req.params.id;
    getSparePartById(id, (err, result) => {
        if (err) {
            res.status(500).json({ error: 'Failed to fetch spare part' });
            return;
        }
        if (!result) {
            res.status(404).json({ error: 'Spare part not found' });
            return;
        }
        res.json(result);
    });
});

// Create a new spare part
router.post('/', (req, res) => {
    const sparePartData = req.body;
    createSparePart(sparePartData, (err, result) => {
        if (err) {
            res.status(500).json({ error: 'Failed to create spare part' });
            return;
        }
        res.status(201).json(result);
    });
});

// Update a spare part
router.put('/:id', (req, res) => {
    const id = req.params.id;
    const sparePartData = req.body;
    updateSparePart(id, sparePartData, (err, result) => {
        if (err) {
            res.status(500).json({ error: 'Failed to update spare part' });
            return;
        }
        res.json(result);
    });
});

// Delete a spare part
router.delete('/:id', (req, res) => {
    const id = req.params.id;
    deleteSparePart(id, (err, result) => {
        if (err) {
            res.status(500).json({ error: 'Failed to delete spare part' });
            return;
        }
        res.json(result);
    });
});

module.exports = router;