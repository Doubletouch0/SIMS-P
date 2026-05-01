const {getDatabase} = require('../database');
const db = getDatabase();

// Get all stock-in records
const getAllStockIns = (callback) => {
    const query = 'SELECT * FROM stock_in';
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching stock-in records:', err);
            callback(err, null);
            return;
        }
        callback(null, results);
    });
};

const getStockInById = (id, callback) => {
    const query = 'SELECT * FROM stock_in WHERE stockin_id = ?';
    db.query(query, [id], (err, results) => {
        if (err) {
            console.error('Error fetching stock-in record:', err);
            callback(err, null);
            return;
        }
        if (results.length === 0) {
            callback(new Error('Stock-in record not found'), null);
            return;
        }
        callback(null, results[0]);
    });
};

const createStockIn = (stockInData, callback) => {
    const query = 'INSERT INTO stock_in (stockin_id, sparepart_id,stockinQuantity, stockinDate) VALUES (?, ?, ?, ?)';
    db.query(query, [stockInData.stockin_id, stockInData.sparepart_id, stockInData.stockinQuantity, stockInData.stockinDate], (err, result) => {
        if (err) {
            console.error('Error creating stock-in record:', err);
            callback(err, null);
            return;
        }
        callback(null, result);
    });
};

const updateStockIn = (id, stockInData, callback) => {
    const query = 'UPDATE stock_in SET stockin_id = ?, sparepart_id = ?, stockinQuantity = ?, stockinDate = ? WHERE stockin_id = ?';
    db.query(query, [stockInData.stockin_id, stockInData.sparepart_id, stockInData.stockinQuantity, stockInData.stockinDate, id], (err, result) => {
        if (err) {
            console.error('Error updating stock-in record:', err);
            callback(err, null);
            return;
        }
        callback(null, result);
    });
};

const deleteStockIn = (id, callback) => {
    const query = 'DELETE FROM stock_in WHERE stockin_id = ?';
    db.query(query, [id], (err, result) => {
        if (err) {
            console.error('Error deleting stock-in record:', err);
            callback(err, null);
            return;
        }
        callback(null, result);
    });
};

module.exports = {
    getAllStockIns,
    getStockInById,
    createStockIn,
    updateStockIn,
    deleteStockIn
};