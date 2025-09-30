
document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');
    const successMessage = document.getElementById('successMessage');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const phoneError = document.getElementById('phoneError');
    const messageError = document.getElementById('messageError');

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const isFormValid = validateForm();

        if (isFormValid) {
            successMessage.style.display = 'block';
            form.style.display = 'none';
            console.log('Form submitted successfully!');
        }
    });

    function validateForm() {
        let isValid = true;
        
        resetErrors();

        const nameValue = nameInput.value.trim();
        const emailValue = emailInput.value.trim();
        const phoneValue = phoneInput.value.trim();
        const messageValue = messageInput.value.trim();

        if (nameValue === '') {
            setError(nameError, 'Name is required.');
            isValid = false;

        }else if (!isValidName(nameValue)) {
            setError(nameError, 'Please enter a valid Name.');
            isValid = false;}

        if (emailValue === '') {
            setError(emailError, 'Email is required.');
            isValid = false;
        } else if (!isValidEmail(emailValue)) {
            setError(emailError, 'Please enter a valid email address.');
            isValid = false;
        }

        if (phoneValue === '') {
            setError(phoneError, 'Phone number is required.');
            isValid = false;
        } else if (!isValidPhone(phoneValue)) {
            setError(phoneError, 'Please enter a valid phone number (digits only).');
            isValid = false;
        }

        if (messageValue === '') {
            setError(messageError, 'Message is required.');
            isValid = false;
        }

        return isValid;
    }


    function setError(errorElement, message) {
        errorElement.textContent = message;
    }
    function resetErrors() {
        nameError.textContent = '';
        emailError.textContent = '';
        phoneError.textContent = '';
        messageError.textContent = '';
    }

    function isValidEmail(email) {
        const emailRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return emailRegex.test(String(email).toLowerCase());
    }
    function isValidName(name) {
        const nameRegex = /^[a-zA-Z _]+$/;
        return nameRegex.test(name);
    }
    function isValidPhone(phone) {
        const phoneRegex = /^[0-9]+$/;
        return phoneRegex.test(phone);
    }
});