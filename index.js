const express = require('express');
const app = express();
const port = 8080;

app.listen(port, () => {
    console.log(`El servidor funciona o esta en el puerto ${port} `);
})

app.get('/cancion-favorita', (req, res) => {
        res.json({
            cancion: 'яд',
            artista: 'Erika Lundomoen',
            miNombre: 'Dorbal Emilio Aldana Ramos',
            descripcion: 'Se que es algo rara la cancionpero me gusta :>'
        })
    }
)