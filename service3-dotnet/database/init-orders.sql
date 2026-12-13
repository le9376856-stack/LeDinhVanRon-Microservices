
-- ======================================================
-- LeDinhVanRon - SQL Server OrdersDB Initialization
-- Create database, table and sample orders if missing
-- ======================================================

IF DB_ID(N'OrdersDB') IS NULL
BEGIN
    CREATE DATABASE OrdersDB;
END;
GO

USE OrdersDB;
GO

IF OBJECT_ID(N'dbo.orders', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.orders
    (
        user_id INT NOT NULL,
        product_id INT NOT NULL,
        quantity INT NOT NULL
    );
END;
GO

-- Insert sample orders only if the table is empty.
IF NOT EXISTS (SELECT 1 FROM dbo.orders)
BEGIN
    INSERT INTO dbo.orders (user_id, product_id, quantity)
    VALUES
        (1, 1, 2),
        (1, 4, 1),
        (2, 3, 1),
        (2, 5, 3),
        (3, 2, 2);
END;
GO

SELECT user_id, product_id, quantity
FROM dbo.orders
ORDER BY user_id, product_id;
GO
