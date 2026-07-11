const express = require('express');
const mysql = require('mysql2');

const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));

// Database Connection
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'RP738964$',
    database: 'c237_supermarketapp'
});

connection.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);
        return;
    }
    console.log('Connected to MySQL Database');
});

// Home Page - Display All Products
app.get('/', (req, res) => {
    const sql = 'SELECT * FROM products';

    connection.query(sql, (error, results) => {
        if (error) {
            console.error(error);
            return res.send('Error retrieving products');
        }

        res.render('index', {
            products: results
        });
    });
});

// View Single Product
app.get('/product/:id', (req, res) => {
    const productId = req.params.id;

    const sql = 'SELECT * FROM products WHERE productId = ?';

    connection.query(sql, [productId], (error, results) => {
        if (error) {
            console.error(error);
            return res.send('Error retrieving product');
        }

        if (results.length > 0) {
            res.render('product', {
                product: results[0]
            });
        } else {
            res.send('Product not found');
        }
    });
});

// Add Product Page
app.get('/addProduct', (req, res) => {
    res.render('addProduct');
});

// Add Product
app.post('/addProduct', (req, res) => {
    const { name, quantity, price, image } = req.body;

    const sql = `
        INSERT INTO products
        (productName, quantity, price, image)
        VALUES (?, ?, ?, ?)
    `;

    connection.query(
        sql,
        [name, quantity, price, image],
        (error, results) => {
            if (error) {
                console.error(error);
                return res.send('Error adding product');
            }

            res.redirect('/');
        }
    );
});

// Edit Product Page
app.get('/editProduct/:id', (req, res) => {
    const productId = req.params.id;

    const sql = 'SELECT * FROM products WHERE productId = ?';

    connection.query(sql, [productId], (error, results) => {
        if (error) {
            console.error(error);
            return res.send('Error retrieving product');
        }

        if (results.length > 0) {
            res.render('editProduct', {
                product: results[0]
            });
        } else {
            res.send('Product not found');
        }
    });
});

// Update Product
app.post('/editProduct/:id', (req, res) => {
    const productId = req.params.id;
    //Extract the updated product details from the request body
    const { name, quantity, price} = req.body;
    const sql = 'UPDATE products SET productName = ?, quantity = ?, price = ? WHERE productId = ?';

    //Insert the new product into the database
    connection.query(sql,[name, quantity, price,productId],(error, results) => {
            if (error) {
                //Handle any error that occurs during the database operation
                console.error("Error updating product:",error);
                res.send('Error updating product');
            }else{
                //Send a sucess response 
            res.redirect('/');
        }
    });
});


app.get('/deleteProduct/:id', (req, res) => {
    const productId = req.params.id;
    const sql = 'DELETE FROM products WHERE productId = ?';
    connection.query(sql, [productId], (error, results) => {
        if (error) {
            //Handle any error that occurs during the database operation
            console.error("Error deleting product:", error);
            return res.send('Error deleting product');
        }else{}
        //Send a success response
        res.redirect('/');
    });
});


app.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});