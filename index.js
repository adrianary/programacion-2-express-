const express = require('express');
const app = express();

app.use(express.json());

// Ruta simple de prueba
app.get('/saludar', (req, res) => {
    res.send('¡Hola!');
});

// Datos iniciales
let productos = [
    { id: 1, name: "Tablet", price: "2000" },
    { id: 2, name: "Celular", price: "1500" },
    { id: 3, name: "Notebook", price: "5000" },
    { id: 4, name: "Monitor", price: "3000" },
];

// Obtener todos los productos
app.get("/productos", (req, res) => {
    res.json(productos);
});

// Obtener un producto por ID
app.get("/productos/:id", (req, res) => {
    const idProducto = parseInt(req.params.id);
    const producto = productos.find((prod) => prod.id === idProducto);

    if (!producto) {
        return res.status(404).json({ msg: "Producto no encontrado" });
    }

    res.json(producto);
});

// Middleware para validar que el body tenga nombre y precio
function validarNombreYPrecio(req, res, next) {
    const { name, price } = req.body;

    if (!name || !price) {
        return res.status(400).json({ msg: "Falta nombre o precio" });
    }

    next();
}

// Agregar un producto
app.post("/producto", validarNombreYPrecio, (req, res) => {
    const nuevoProducto = {
        id: productos.length + 1,
        name: req.body.name,
        price: req.body.price,
    };

    productos.push(nuevoProducto);
    res.status(201).json(nuevoProducto);
});

// Actualizar un producto
app.put("/producto/:id", validarNombreYPrecio, (req, res) => {
    const idProducto = parseInt(req.params.id);
    const producto = productos.find((prod) => prod.id === idProducto);

    if (!producto) {
        return res.status(404).json({ msg: "Producto no encontrado" });
    }

    producto.name = req.body.name;
    producto.price = req.body.price;

    res.json(producto);
});

// Eliminar un producto
app.delete("/producto/:id", (req, res) => {
    const idProducto = parseInt(req.params.id);
    const index = productos.findIndex((prod) => prod.id === idProducto);

    if (index === -1) {
        return res.status(404).json({ msg: "Producto no encontrado" });
    }

    const eliminado = productos.splice(index, 1);
    res.json({ msg: "Producto eliminado", producto: eliminado[0] });
});

app.listen(3000, () => {
    console.log('Servidor escuchando en el puerto 3000');
});

