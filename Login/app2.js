const express = require('express');
const bodyParser = require('body-parser');
const { BigQuery } = require('@google-cloud/bigquery');
const path = require('path');

const app = express();
const port = process.env.PORT || 3001;

// Initialize BigQuery client
const bigquery = new BigQuery({
    projectId: 'modular-visitor-426611-u6',
    keyFilename: path.join(__dirname, '../modular-visitor-426611-u6-e5451116b58d.json')
});

// Middleware to parse JSON bodies
app.use(bodyParser.json());

// Endpoint to handle signup data
app.post('/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // BigQuery dataset and table information
        const datasetId = 'REGISTRATION_FORM';
        const tableId = 'SIGNUP_TABLE';

        // Insert data into BigQuery table
        const rows = [
            {
                Name: name,
                Email: email,
                Password: password
            }
        ];

        await bigquery.dataset(datasetId).table(tableId).insert(rows);

        console.log('Data inserted into BigQuery successfully');
        res.status(200).send('Signup successful');
    } catch (error) {
        console.error('Error inserting data into BigQuery:', error);
        res.status(500).send('Error inserting data into BigQuery');
    }
});

// Serve the static HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname,'login.html'));
});
// Start server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

