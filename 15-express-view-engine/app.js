const express = require('express');
const app = express();
const port = 3000;
const expressLayouts = require('express-ejs-layouts');

// gunakan ejs
app.set('view engine', 'ejs');
app.use(expressLayouts);

app.get('/', (req, res) => {
    const mahasiswa = [
        {
            nama: 'Darmawan',
            email: 'darmawan@gmail.com',
        },
        {
            nama: 'Erik',
            email: 'erik@gmail.com',
        },
        {
            nama: 'Budi',
            email: 'budi@gmail.com',
        },
    ];

    res.render('index', {
        nama: 'Darmawan',
        title: 'home page',
        mahasiswa,
    });
});

app.get('/about', (req, res) => {
    res.render('about', {
        layout: 'layouts/main-layout',
        title: 'Halaman About',
    });
});

app.get('/contact', (req, res) => {
    res.render('contact', {
        layout: 'layouts/main-layout',
        title: 'Halaman Contact',
    });
});

app.get('/product/:id', (req, res) => {
    res.send(
        `Product ID : ${req.params.id} <br> Category : ${req.query.category}`
    );
});

app.use('/', (req, res) => {
    res.status(404);
    res.send('<h1>404</h1>');
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost${port}`);
});
