const {getDatabase} = require('../database');
const db = getDatabase();

// Get all stock-out records
const getAllStockOuts = (callback) => {
    const query = 'SELECT * FROM stock_out';
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching stock-out records:', err);
            callback(err, null);
            return;
        }
        callback(null, results);
    });
};

const getStockOutById = (id, callback) => {
    const query = 'SELECT * FROM stock_out WHERE stockout_id = ?';
    db.query(query, [id], (err, results) => {
        if (err) {
            console.error('Error fetching stock-out record:', err);
            callback(err, null);
            return;
        }
        if (results.length === 0) {
            callback(new Error('Stock-out record not found'), null);
            return;
        }
        callback(null, results[0]);
    });
};
const createStockOut = (stockOutData, callback) => {
    const query = 'INSERT INTO stock_out (stockout_id, sparepart_id, stockoutQuantity,stockoutUnitPrice,stockoutTotalPrice, stockoutDate) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(query, [stockOutData.stockout_id, stockOutData.sparepart_id, stockOutData.stockoutQuantity, stockOutData.stockoutUnitPrice, stockOutData.stockoutTotalPrice, stockOutData.stockoutDate], (err, result) => {
        if (err) {
            console.error('Error creating stock-out record:', err);
            callback(err, null);
            return;
        }
        callback(null, result);
    });
};

const updateStockOut = (id, stockOutData, callback) => {
    const query = 'UPDATE stock_out SET stockout_id = ?, sparepart_id = ?, stockoutQuantity = ?, stockoutUnitPrice = ?, stockoutTotalPrice = ?, stockoutDate = ? WHERE stockout_id = ?';
    db.query(query, [stockOutData.stockout_id, stockOutData.sparepart_id, stockOutData.stockoutQuantity, stockOutData.stockoutUnitPrice, stockOutData.stockoutTotalPrice, stockOutData.stockoutDate, id], (err, result) => {
        if (err) {
            console.error('Error updating stock-out record:', err);
            callback(err, null);
            return;
        }
        callback(null, result);
    });
};

const deleteStockOut = (id, callback) => {
    const query = 'DELETE FROM stock_out WHERE stockout_id = ?';
    db.query(query, [id], (err, result) => {
        if (err) {
            console.error('Error deleting stock-out record:', err);
            callback(err, null);
            return;
        }
        callback(null, result);
    });
};

module.exports = {
    getAllStockOuts,
    getStockOutById,
    createStockOut,
    updateStockOut,
    deleteStockOut
};