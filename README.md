# Aplicación de Descarga de Guía de AI

Aplicación web para descargar una guía de Inteligencia Artificial en PDF después de completar un formulario. Diseñada con principios de diseño de Apple y una paleta de colores moderna.

## Características

- Formulario de registro con validación en cliente y servidor
- Descarga automática de PDF después del envío exitoso
- Almacenamiento de datos de formulario en archivo JSON
- Diseño responsivo y minimalista estilo Apple
- Interfaz en español, código en inglés

## Requisitos Previos

- Node.js (versión 14 o superior)
- npm (incluido con Node.js)

## Instalación

1. Clona o descarga este repositorio

2. Instala las dependencias:
```bash
npm install
```

3. Asegúrate de que el archivo PDF esté en la ubicación correcta:
   - `data/guia_ia_pequenos_negocios.pdf`

## Uso

1. Inicia el servidor:
```bash
npm start
```

2. Abre tu navegador y visita:
```
http://localhost:3000
```

3. Completa el formulario con:
   - Nombre (requerido)
   - Apellido (requerido)
   - Email (requerido)
   - País (requerido)
   - Nombre de Empresa (opcional)
   - Actividad o Profesión (requerido)

4. Haz clic en "Descargar Guía" - el PDF se descargará automáticamente después de que los datos se guarden.

## Estructura del Proyecto

```
smallbusiness/
├── public/
│   ├── index.html          # Página principal con formulario
│   ├── styles.css          # Estilos con diseño Apple
│   └── script.js           # Lógica del frontend
├── server/
│   └── server.js           # Servidor Express
├── data/
│   ├── guia_ia_pequenos_negocios.pdf
│   └── submissions.json    # Datos almacenados
├── package.json
└── README.md
```

## API Endpoints

### POST `/api/submit`
Envía los datos del formulario y los guarda en el servidor.

**Body (JSON):**
```json
{
  "firstName": "Juan",
  "lastName": "Pérez",
  "email": "juan@example.com",
  "country": "México",
  "companyName": "Mi Empresa",
  "profession": "Empresario"
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Datos guardados exitosamente",
  "submission": { ... }
}
```

### GET `/api/download`
Descarga el archivo PDF de la guía.

## Tecnologías Utilizadas

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Backend:** Node.js, Express
- **Almacenamiento:** JSON file

## Personalización

### Cambiar el Puerto
Modifica la variable `PORT` en `server/server.js` o usa una variable de entorno:
```bash
PORT=8080 npm start
```

### Cambiar el Archivo PDF
Coloca tu PDF en `data/` y actualiza la variable `PDF_FILE` en `server/server.js` si es necesario.

## Notas

- Los datos se almacenan en formato JSON. Para producción, considera migrar a una base de datos.
- El servidor incluye CORS habilitado para desarrollo local.
- El formulario incluye validación tanto en cliente como en servidor.

## Licencia

ISC

