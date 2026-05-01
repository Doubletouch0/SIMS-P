
CREATE TABLE IF NOT EXISTS Spare_Part (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    category VARCHAR(100),
    quantity INT,
    unitPrice DECIMAL(10,2),
    totalPrice DECIMAL(10,2)
);


CREATE TABLE IF NOT EXISTS Stock_In (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sparePartId INT,
    stockInQuantity INT,
    stockInDate DATE,
    FOREIGN KEY (sparePartId) REFERENCES Spare_Part(id)
);

CREATE TABLE IF NOT EXISTS Stock_Out (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sparePartId INT,
    stockOutQuantity INT,
    stockOutUnitPrice DECIMAL(10,2),
    stockOutTotalPrice DECIMAL(10,2),
    stockOutDate DATE,
    FOREIGN KEY (sparePartId) REFERENCES Spare_Part(id)
);

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);