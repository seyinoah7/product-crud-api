const express = require ('express')
const app = express()

app.use(express.json());

let products = [];
let nextId = 1;

app.post('/products', (req, res) => {
    const { name, price, color, quantity, description, category, quality, specifications, capacity, duration } = req.body;
   if (!name || !price || !color || !quantity || !description || !category || !quality || !specifications || !capacity || !duration) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    const product = { id: nextId++, name, price, color, quantity, description, category, quality, specifications, capacity, duration };
    products.push(product);
    res.status(201).json(product);
});


app.get('/products', (req, res) => {
    res.status(200).json(products);
});


app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }
    res.status(200).json(product);
});


app.put('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }
    const { name, price, color, quantity, description, category, quality, specifications, capacity, duration } = req.body;
    if (!name || !price || !color || !quantity || !description || !category || !quality || !specifications || !capacity || !duration) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    Object.assign(product, { name, price, color, quantity, description, category, quality, specifications, capacity, duration });
    res.status(200).json(product);
});

app.delete('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }
    products = products.filter(p => p.id !== parseInt(req.params.id));
    res.status(200).json({ message: 'Product deleted successfully' });
});

app.listen(3001, () => console.log('server is running on port 3001'));