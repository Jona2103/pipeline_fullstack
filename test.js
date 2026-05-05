const http = require('http');

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/products',
    method: 'GET',
};

const req = http.request(options, res => {
    if (res.statusCode === 403 || res.statusCode === 404 || res.statusCode === 401) {
        console.log(`Test OK La api protegio la ruta correctamente`);
        process.exit(0);
    }else{
        console.log(`Test Failed La api no protegio la ruta correctamente`);
        process.exit(1);
    }
});

req.on('error', error => {
    console.error("Error de conexión:", error);
    process.exit(1);
});
// Fin
req.end();