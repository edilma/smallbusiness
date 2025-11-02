// Form elements
const form = document.getElementById('downloadForm');
const submitBtn = document.getElementById('submitBtn');
const btnLoading = document.getElementById('btnLoading');
const btnText = document.querySelector('.btn-text');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');

// Input fields
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const email = document.getElementById('email');
const country = document.getElementById('country');
const companyName = document.getElementById('companyName');
const profession = document.getElementById('profession');

// Error message elements
const firstNameError = document.getElementById('firstNameError');
const lastNameError = document.getElementById('lastNameError');
const emailError = document.getElementById('emailError');
const countryError = document.getElementById('countryError');
const professionError = document.getElementById('professionError');

// API endpoint
const API_URL = window.location.origin.includes('localhost') 
    ? 'http://localhost:3000' 
    : window.location.origin;

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Clear all error messages
function clearErrors() {
    firstNameError.textContent = '';
    lastNameError.textContent = '';
    emailError.textContent = '';
    countryError.textContent = '';
    professionError.textContent = '';
    errorMessage.style.display = 'none';
    successMessage.style.display = 'none';
}

// Validate individual field
function validateField(field, errorElement, fieldName) {
    const value = field.value.trim();
    
    if (field.required && !value) {
        errorElement.textContent = `${fieldName} es requerido`;
        field.style.borderColor = '#F47B5B';
        return false;
    }
    
    if (field.type === 'email' && value && !emailRegex.test(value)) {
        errorElement.textContent = 'Ingresa un email válido';
        field.style.borderColor = '#F47B5B';
        return false;
    }
    
    errorElement.textContent = '';
    field.style.borderColor = '#E0E0E0';
    return true;
}

// Validate entire form
function validateForm() {
    let isValid = true;
    
    isValid = validateField(firstName, firstNameError, 'Nombre') && isValid;
    isValid = validateField(lastName, lastNameError, 'Apellido') && isValid;
    isValid = validateField(email, emailError, 'Email') && isValid;
    isValid = validateField(country, countryError, 'País') && isValid;
    isValid = validateField(profession, professionError, 'Actividad o Profesión') && isValid;
    
    return isValid;
}

// Real-time validation
firstName.addEventListener('blur', () => validateField(firstName, firstNameError, 'Nombre'));
lastName.addEventListener('blur', () => validateField(lastName, lastNameError, 'Apellido'));
email.addEventListener('blur', () => validateField(email, emailError, 'Email'));
country.addEventListener('blur', () => validateField(country, countryError, 'País'));
profession.addEventListener('blur', () => validateField(profession, professionError, 'Actividad o Profesión'));

// Reset field styles on input
[firstName, lastName, email, country, profession].forEach(field => {
    field.addEventListener('input', () => {
        if (field.style.borderColor === 'rgb(244, 123, 91)') {
            field.style.borderColor = '#E0E0E0';
        }
    });
});

// Submit form
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    clearErrors();
    
    if (!validateForm()) {
        errorMessage.style.display = 'block';
        errorText.textContent = 'Por favor, completa todos los campos requeridos correctamente.';
        return;
    }
    
    // Disable submit button
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';
    
    // Prepare form data
    const formData = {
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        email: email.value.trim().toLowerCase(),
        country: country.value.trim(),
        companyName: companyName.value.trim() || null,
        profession: profession.value.trim()
    };
    
    try {
        // Submit data to backend
        const response = await fetch(`${API_URL}/api/submit`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        if (!response.ok) {
            throw new Error(result.error || 'Error al procesar el formulario');
        }
        
        // Show success message
        successMessage.style.display = 'block';
        
        // Download PDF
        const pdfUrl = `${API_URL}/api/download`;
        const link = document.createElement('a');
        link.href = pdfUrl;
        link.download = 'guia_ia_pequenos_negocios.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Redirect to Rianos Group after download
        setTimeout(() => {
            window.location.href = 'https://rianosgroup.com/';
        }, 2000);
        
    } catch (error) {
        console.error('Error:', error);
        errorMessage.style.display = 'block';
        errorText.textContent = error.message || 'Error al enviar el formulario. Por favor, intenta de nuevo.';
    } finally {
        // Re-enable submit button
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
    }
});

