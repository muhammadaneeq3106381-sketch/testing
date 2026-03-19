const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

// Mock data for vehicles
const vehicles = [
    { id: 'alsvin', name: 'Alsvin', type: 'Sedan', fuel: 'Petrol', price: 'From $12,000', image: '/img/alsvin.jpg', description: 'Experience the perfect blend of style and efficiency.' },
    { id: 'eado', name: 'Eado Plus', type: 'Sedan', fuel: 'Petrol', price: 'From $15,000', image: '/img/eado.jpg', description: 'Advanced technology meets sophisticated design.' },
    { id: 'cs35', name: 'CS35 Plus', type: 'SUV', fuel: 'Petrol', price: 'From $18,000', image: '/img/cs35.jpg', description: 'Unleash your adventurous spirit with compact agility.' },
    { id: 'cs75', name: 'CS75 Plus', type: 'SUV', fuel: 'Petrol', price: 'From $25,000', image: '/img/cs75.jpg', description: 'The ultimate luxury SUV for the modern family.' },
    { id: 'eado-ev', name: 'Eado EV', type: 'Sedan', fuel: 'Electric', price: 'From $22,000', image: '/img/eado-ev.jpg', description: 'Eco-friendly performance without compromise.' },
    { id: 'cs55-ev', name: 'CS55 EV', type: 'SUV', fuel: 'Electric', price: 'From $28,000', image: '/img/cs55-ev.jpg', description: 'Commanding presence with zero emissions.' }
];

// Routes
app.get('/', (req, res) => {
    res.render('index', { title: 'Home | Changan Motors', vehicles: vehicles.slice(0, 3) });
});

app.get('/models', (req, res) => {
    res.render('models', { title: 'Models | Changan Motors', vehicles });
});

app.get('/model/:id', (req, res) => {
    const vehicle = vehicles.find(v => v.id === req.params.id);
    if (!vehicle) return res.status(404).send('Vehicle not found');
    res.render('model-detail', { title: `${vehicle.name} | Changan Motors`, vehicle });
});

app.get('/dealers', (req, res) => {
    res.render('dealers', { title: 'Find a Dealer | Changan Motors' });
});

app.get('/contact', (req, res) => {
    res.render('contact', { title: 'Contact Us | Changan Motors' });
});

app.get('/about', (req, res) => {
    res.render('about', { title: 'About Us | Changan Motors' });
});

app.get('/configurator', (req, res) => {
    res.render('configurator', { title: 'Design Your Changan | Configurator', vehicles });
});

app.get('/virtual-test-drive', (req, res) => {
    res.render('test-drive', { title: 'Virtual Test Drive | Changan Motors' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
