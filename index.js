const express = require('express');
const app = express();
const port = 8080;

app.listen(port, () => {
    console.log(`El servidor funciona o esta en el puerto ${port} `);
})

app.get('/album-favorito', (req, res) => {
        res.json({
            albun: 'Источник',
            artista: 'Erika Lundomoen',
            miNombre: 'Dorbal Emilio Aldana Ramos',
            descripcion: 'Se que es algo raro el album pero me gusta :>'
        })
    }
)