const express = require('express');
const fs = require('fs').promises; // For async file operations
const app = express();
const PORT = 3000;

/* --------- HELPER FUNCTION --------- */
// Simulate a delay in ms
function simulateDelay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/* --------- ROOT ROUTE --------- */
app.get('/', (req, res) => {
    res.send({
        message: "Welcome! Use the following endpoints: /callback, /promise, /async, /file, /chain"
    });
});

/* --------- CALLBACK EXAMPLE --------- */
function fetchDataCallback(callback) {
    setTimeout(() => {
        try {
            const data = { id: 1, name: 'Knight' };
            callback(null, data);
        } catch (err) {
            callback(err);
        }
    }, 1000);
}

app.get('/callback', (req, res) => {
    fetchDataCallback((err, data) => {
        if (err) return res.status(500).send({ error: 'Something went wrong in callback' });
        res.send({ message: 'Callback Data', data });
    });
});

/* --------- PROMISE EXAMPLE --------- */
function fetchDataPromise() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const data = { id: 2, name: 'Knight' };
                resolve(data);
            } catch (err) {
                reject(err);
            }
        }, 1000);
    });
}

app.get('/promise', (req, res) => {
    fetchDataPromise()
        .then(data => res.send({ message: 'Promise Data', data }))
        .catch(err => res.status(500).send({ error: 'Something went wrong in promise' }));
});

/* --------- ASYNC/AWAIT EXAMPLE --------- */
async function fetchDataAsync() {
    await simulateDelay(1000);
    return { id: 3, name: 'Knight' };
}

app.get('/async', async(req, res) => {
    try {
        const data = await fetchDataAsync();
        res.send({ message: 'Async/Await Data', data });
    } catch (err) {
        res.status(500).send({ error: 'Something went wrong in async/await' });
    }
});

/* --------- FILE READ EXAMPLE --------- */
app.get('/file', async(req, res) => {
    try {
        const content = await fs.readFile('sample.txt', 'utf8'); // Ensure sample.txt exists
        res.send({ message: 'File Content', content });
    } catch (err) {
        res.status(500).send({ error: 'Failed to read file', details: err.message });
    }
});

/* --------- CHAINING MULTIPLE DELAYS --------- */
async function login() {
    await simulateDelay(500);
    console.log('Logged in');
    return 'User';
}

async function fetchData() {
    await simulateDelay(1000);
    console.log('Data fetched');
    return { id: 4, name: 'Knight' };
}

async function render() {
    await simulateDelay(700);
    console.log('Rendered successfully');
    return 'Render Complete';
}

app.get('/chain', async(req, res) => {
    try {
        const user = await login();
        const data = await fetchData();
        const renderStatus = await render();
        res.send({ user, data, renderStatus });
    } catch (err) {
        res.status(500).send({ error: 'Error in chain process', details: err.message });
    }
});

/* --------- START SERVER --------- */
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));