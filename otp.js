const otpInputs = document.querySelectorAll('.otp-container input');

otpInputs[0].addEventListener('keyup', function() {
  if (this.value.length === 1) {
    otpInputs[1].focus(); // Move focus to next input on entering 1 digit
  }
  else if (this.value === '') {
    otpInputs[0].focus(); // Move focus back to previous input on backspace
  }
});

otpInputs[1].addEventListener('keyup', function() {
  if (this.value.length === 1) {
    otpInputs[2].focus();
  } else if (this.value === '') {
    otpInputs[0].focus(); // Move focus back to previous input on backspace
  }
});
otpInputs[2].addEventListener('keyup', function() {
    if (this.value.length === 1) {
      otpInputs[3].focus();
    } else if (this.value === '') {
      otpInputs[1].focus(); // Move focus back to previous input on backspace
    }
  });
  otpInputs[3].addEventListener('keyup', function() {
    if (this.value.length === 1) {
      otpInputs[4].focus();
    } else if (this.value === '') {
      otpInputs[2].focus(); // Move focus back to previous input on backspace
    }
  });
  const input = document.getElementById('textInput');

input.addEventListener('input', function() {
    const text = input.value;
    if (text.includes('blue')) {
        input.style.color = 'blue'; // Change color to blue if text contains 'blue'
    } else {
        input.style.color = 'black'; // Reset to default color
    }
});


// Repeat similar event listeners for other inputs, adjusting indices

// Additional logic for handling form submission, validation, etc.
