const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { BigQuery } = require('@google-cloud/bigquery');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Initialize BigQuery client
const bigquery = new BigQuery({
    projectId: 'modular-visitor-426611-u6',
    keyFilename: path.join(__dirname, '../modular-visitor-426611-u6-e5451116b58d.json')
});

// Middleware to parse JSON bodies and enable CORS
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());

// Function to generate a random patient ID



// Endpoint to receive data and insert into BigQuery
app.post('/submitData', async (req, res) => {
    console.log('Received request:', req.body);

    try {
        const {
            patientName,
            age,
            maritalStatus,
            patientHistory,
            dob,
            previousClinicVisited,
            gender,
            phoneNumber,
            email,
            address,
            emergencyContact,
            medicalHistory,
            continuingMedication,
            allergies,
            notes,
        } = req.body;

        function generatePatientId() {
            const prefix = 'PAT';
            const randomPart = Math.random().toString(36).substr(2, 9).toUpperCase();
            return `${prefix}${randomPart}`;
        }
        

        // Generate patient ID
        const patientId = generatePatientId();

        // BigQuery insertion logic
        const datasetId = 'REGISTRATION_FORM'; // Replace with your BigQuery dataset ID
        const tableId = 'REGISTRATION_FORM_TABLE'; // Replace with your BigQuery table ID

        const rows = [
            {
                Patient_id: patientId,
                Patient_name: patientName,
                Age: parseInt(age),
                Marital_Status: maritalStatus === 'True', // Ensure boolean conversion
                Patient_History: patientHistory,
                Date_Of_Birth: dob,
                Previous_clinic_visited: previousClinicVisited,
                Gender: gender,
                Phone_number: phoneNumber,
                email_id: email,
                Address: address,
                Emergency_Contact: emergencyContact,
                Medical_history: medicalHistory,
                Ongoing_medication: continuingMedication,
                Allergies: allergies,
                Notes: notes,
            }
        ];

        console.log('Inserting rows into BigQuery:', rows);

        // Insert data into BigQuery table
        await bigquery.dataset(datasetId).table(tableId).insert(rows);

        console.log('Data inserted successfully');
        res.status(200).send('Data inserted successfully');
    } catch (error) {
        console.error('Error inserting data:', error);

        if (error.name === 'PartialFailureError') {
            console.error('Partial errors:', error.errors);
            error.errors.forEach((err) => {
                console.error('Failed row:', err.row);
                console.error('Error details:', err.errors);
            });
        }

        res.status(500).send('Error inserting data');
    }
});

// Add a route to serve registeration form.html at the root URL
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'registration form.html'));
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
