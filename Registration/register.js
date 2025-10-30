// Example client-side JavaScript (register.js)

// Example function to handle form submission
document.getElementById('submitButton').addEventListener('click', async function(event) {
    event.preventDefault(); // Prevent form submission

    try {
        // Example data to send to server
        const formData = {
            patientName: document.getElementById('patientName').value,
            age: document.getElementById('age').value,
            maritalStatus: document.getElementById('maritalStatus').value,
            patientHistory: document.getElementById('patientHistory').value,
            dob: document.getElementById('dob').value,
            previousClinicVisited: document.getElementById('previousClinicVisited').value,
            gender: document.getElementById('gender').value,
            phoneNumber: document.getElementById('phoneNumber').value,
            email: document.getElementById('email').value,
            address: document.getElementById('address').value,
            emergencyContact: document.getElementById('emergencyContact').value,
            medicalHistory: document.getElementById('medicalHistory').value,
            continuingMedication: document.getElementById('continuingMedication').value,
            allergies: document.getElementById('allergies').value,
            notes: document.getElementById('notes').value
        };

        // Example fetch request to send form data to server
        const response = await fetch('/submitData', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (!response.ok) {
            throw new Error('Failed to submit data');
        }

        const result = await response.text();
        console.log('Server response:', result);

        // Optionally, show a success message or redirect to another page
        showSuccessMessage();
    } catch (error) {
        console.error('Error submitting data:', error);
        // Handle error scenario (e.g., display an error message)
    }
});

// Function to show a success message after submission
function showSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    successMessage.style.display = 'block';
}

