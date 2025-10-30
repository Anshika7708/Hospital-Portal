// signup.js

document.addEventListener('DOMContentLoaded', () => {
    const signupButton = document.getElementById('signupButton');

    signupButton.addEventListener('click', async () => {
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;

        const signupData = {
            name: name,
            email: email,
            password: password
        };

        try {
            const response = await fetch('/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(signupData)
            });

            if (response.ok) {
                console.log('Signup successful!');
                alert('Signup successful!');
                // Optionally redirect to another page or perform other actions upon successful signup
            } else {
                console.error('Signup failed:', response.statusText);
                alert('Signup failed. Please try again later.');
            }
        } catch (error) {
            console.error('Error during signup:', error);
            alert('An error occurred during signup. Please try again later.');
        }
    });
});
