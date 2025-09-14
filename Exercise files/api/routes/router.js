const { Router } = require('express');
const controller = require('../controllers/controller');

const routes = Router();

/**
 * You can adapt the generic paths used in the API to fit the object
 * you are using, e.g., if you use an Animal class, all the paths
 * might start with '/animals'.
 */
routes.get('/cars', controller.getAll);
routes.get('/cars/:id', controller.get);
routes.post('/cars', controller.create);
routes.put('/cars/:id', controller.update);
routes.delete('/cars/:id', controller.delete);

//for creating new sample data direct from the browser
//http://localhost:3000/api/carsgetall
routes.get('/carsgetall', controller.createAndGetAll);

module.exports = routes;