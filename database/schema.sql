-- Crear base de datos
CREATE DATABASE IF NOT EXISTS comprobantes_db;
USE comprobantes_db;

-- Tabla de clientes
CREATE TABLE clientes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    direccion TEXT,
    telefono VARCHAR(20),
    departamento VARCHAR(50),
    provincia VARCHAR(50),
    distrito VARCHAR(50),
    referencia TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabla de compras
CREATE TABLE compras (
    id INT PRIMARY KEY AUTO_INCREMENT,
    id_cliente INT NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    estado ENUM('pendiente', 'completada', 'cancelada') DEFAULT 'pendiente',
    FOREIGN KEY (id_cliente) REFERENCES clientes(id) ON DELETE CASCADE,
    INDEX idx_cliente_fecha (id_cliente, fecha)
);

-- Tabla de comprobantes
CREATE TABLE comprobantes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    id_compra INT NOT NULL,
    tipo ENUM('factura', 'boleta') NOT NULL,
    nro VARCHAR(20) UNIQUE NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    estado_envio ENUM('pendiente', 'enviado', 'recibido') DEFAULT 'pendiente',
    fecha_emision TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_envio TIMESTAMP NULL,
    fecha_recepcion TIMESTAMP NULL,
    FOREIGN KEY (id_compra) REFERENCES compras(id) ON DELETE CASCADE,
    INDEX idx_compra (id_compra),
    INDEX idx_estado_envio (estado_envio),
    INDEX idx_fecha_emision (fecha_emision)
);

-- Insertar datos de prueba
INSERT INTO clientes (nombre, correo, password, direccion, telefono, departamento, provincia, distrito) VALUES 
('Juan Pérez', 'cliente@ejemplo.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye.KB4s7e6/.c.B.gmT.7Qv7Z7GTpP/OW', 'Av. Ejemplo 123', '+51 987 654 321', 'Lima', 'Lima', 'Miraflores'),
('María García', 'maria@ejemplo.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye.KB4s7e6/.c.B.gmT.7Qv7Z7GTpP/OW', 'Jr. Demo 456', '+51 987 654 322', 'Arequipa', 'Arequipa', 'Yanahuara');

INSERT INTO compras (id_cliente, total, estado) VALUES
(1, 150.75, 'completada'),
(1, 89.99, 'completada'),
(1, 245.50, 'completada'),
(2, 75.25, 'completada');

INSERT INTO comprobantes (id_compra, tipo, nro, total, estado_envio, fecha_envio) VALUES
(1, 'factura', 'F001-00000001', 150.75, 'enviado', NOW() - INTERVAL 2 DAY),
(2, 'boleta', 'B001-00000001', 89.99, 'pendiente', NULL),
(3, 'factura', 'F001-00000002', 245.50, 'recibido', NOW() - INTERVAL 5 DAY),
(4, 'boleta', 'B001-00000002', 75.25, 'enviado', NOW() - INTERVAL 1 DAY);