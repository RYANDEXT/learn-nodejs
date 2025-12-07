const express = require('express');
const app = express();
const port = 3000;
const expressLayouts = require('express-ejs-layouts');
const morgan = require('morgan');

app.set('view engine', 'ejs');

// Third party middleware
app.use(expressLayouts);
app.use(morgan('dev'));

// Built in middleware
app.use(express.static('public'));

// Aplication
app.use((req, res, next) => {
    console.log('Time: ', Date.now());
    next();
});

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
        layout: 'layouts/main-layout',
        nama: 'Darmawan',
        mahasiswa,
        title: 'home page',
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
