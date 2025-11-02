const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

// Paths
const SUBMISSIONS_FILE = path.join(__dirname, '..', 'data', 'submissions.json');
const PDF_FILE = path.join(__dirname, '..', 'data', 'guia_ia_pequenos_negocios.pdf');

// Helper function to read submissions
async function readSubmissions() {
    try {
        const data = await fs.readFile(SUBMISSIONS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            return [];
        }
        throw error;
    }
}

// Helper function to write submissions
async function writeSubmissions(submissions) {
    await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(submissions, null, 2), 'utf8');
}

// Validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate submission data
function validateSubmission(data) {
    const errors = [];
    
    if (!data.firstName || data.firstName.trim().length === 0) {
        errors.push('Nombre es requerido');
    }
    
    if (!data.lastName || data.lastName.trim().length === 0) {
        errors.push('Apellido es requerido');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Email válido es requerido');
    }
    
    if (!data.country || data.country.trim().length === 0) {
        errors.push('País es requerido');
    }
    
    if (!data.profession || data.profession.trim().length === 0) {
        errors.push('Actividad o Profesión es requerida');
    }
    
    return errors;
}

// API Endpoint: Submit form data
app.post('/api/submit', async (req, res) => {
    try {
        const data = req.body;
        
        // Validate data
        const errors = validateSubmission(data);
        if (errors.length > 0) {
            return res.status(400).json({ 
                error: errors.join(', ') 
            });
        }
        
        // Read existing submissions
        const submissions = await readSubmissions();
        
        // Add new submission with timestamp
        const newSubmission = {
            firstName: data.firstName.trim(),
            lastName: data.lastName.trim(),
            email: data.email.trim().toLowerCase(),
            country: data.country.trim(),
            companyName: data.companyName ? data.companyName.trim() : null,
            profession: data.profession.trim(),
            submittedAt: new Date().toISOString()
        };
        
        submissions.push(newSubmission);
        
        // Save submissions
        await writeSubmissions(submissions);
        
        // Return success
        res.json({ 
            success: true, 
            message: 'Datos guardados exitosamente',
            submission: newSubmission
        });
        
    } catch (error) {
        console.error('Error saving submission:', error);
        res.status(500).json({ 
            error: 'Error interno del servidor. Por favor, intenta de nuevo.' 
        });
    }
});

// API Endpoint: Download PDF
app.get('/api/download', async (req, res) => {
    try {
        // Check if PDF file exists
        try {
            await fs.access(PDF_FILE);
        } catch (error) {
            return res.status(404).json({ 
                error: 'El archivo PDF no se encuentra disponible.' 
            });
        }
        
        // Set headers for PDF download
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename="guia_ia_pequenos_negocios.pdf"');
        
        // Send PDF file
        const fileStream = require('fs').createReadStream(PDF_FILE);
        fileStream.pipe(res);
        
    } catch (error) {
        console.error('Error downloading PDF:', error);
        res.status(500).json({ 
            error: 'Error al descargar el archivo. Por favor, intenta de nuevo.' 
        });
    }
});

// Serve index.html for root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`Accede a la aplicación en http://localhost:${PORT}`);
});

