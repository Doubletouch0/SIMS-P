/**
 * Implementation of spar parts repository for interacting with mysql database using mysql2 package with CRUD operations
 */

const { getDatabase } = require('../database');
const db = getDatabase();

// Get all spare parts
const getAllSpareParts = (callback) => {
    const query = 'SELECT * FROM spare_parts';
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching spare parts:', err);
            callback(err, null);
            return;
        }
        callback(null, results);
    });
};

// Get a spare part by ID
const getSparePartById = (id, callback) => {
    const query = 'SELECT * FROM spare_parts WHERE sparepart_id = ?';
    db.query(query, [id], (err, results) => {
        if (err) {
            console.error('Error fetching spare part:', err);
            callback(err, null);
            return;
        }
        if (results.length === 0) {
            callback(new Error('Spare part not found'), null);
            return;
        }
        callback(null, results[0]);
    });
};

// Create a new spare part
const createSparePart = (sparePartData, callback) => {
    const query = 'INSERT INTO spare_parts (name, category, quantity, unitprice, totalprice) VALUES (?, ?, ?, ?, ?)';
    db.query(query, [sparePartData.name, sparePartData.category, sparePartData.quantity, sparePartData.unitprice, sparePartData.totalprice], (err, result) => {
        if (err) {
            console.error('Error creating spare part:', err);
            callback(err, null);
            return;
        }
        callback(null, result);
    });
};

// Update a spare part
const updateSparePart = (id, sparePartData, callback) => {
    const query = 'UPDATE spare_parts SET name = ?, category = ?, quantity = ?, unitprice = ?, totalprice = ? WHERE sparepart_id = ?';
    db.query(query, [sparePartData.name, sparePartData.category, sparePartData.quantity, sparePartData.unitprice, sparePartData.totalprice, id], (err, result) => {
        if (err) {
            console.error('Error updating spare part:', err);
            callback(err, null);
            return;
        }
        callback(null, result);
    });
};

// Delete a spare part
const deleteSparePart = (id, callback) => {
    const query = 'DELETE FROM spare_parts WHERE sparepart_id = ?';
    db.query(query, [id], (err, result) => {
        if (err) {
            console.error('Error deleting spare part:', err);
            callback(err, null);
            return;
        }
        callback(null, result);
    });
};

module.exports = {
    getAllSpareParts,
    getSparePartById,
    createSparePart,
    updateSparePart,
    deleteSparePart
};