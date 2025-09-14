 /* A class representing your resource. At the moment, its name is Resource. But you
   can (and probalby should) rename it to whatever you are going to use as a Resource.
   At the moment the example resource has only a name. You can delete this property
   if you don't need it.

   Task 1 - Part 1: Replace the Resource class with a new class of your choosing, that
   has at least three properties: one string property, one number property, one boolean
   property, and - optionally - a date property.
   Then, adapt the initialization of the data at the end of this file (Task 2 - Part 2)
   so that you have some instances of your object available that can be served to the client.
 */
class Car {
    constructor(name, horsepower, isElectric /*,registrationDate */ ) {
        this.name = name ?? "";
        this.horsepower = horsepower ?? 0;
        this.isElectric = isElectric ?? false;
        //this.registrationDate = registrationDate ? new Date(registrationDate) : new Date(); // Falls String/Date übergeben wird, umwandeln
    }
}

/* A model managing a map of resources. The id of the object is used as key in the map. */
class Model {
    static ID = 1;

    constructor() {
        this.cars = new Map();
    }

    add(car) {
        car.id = Model.ID++;
        this.cars.set(car.id, car);
    }

    get(id) {
        this.checkId(id);
        return this.cars.get(id);
    }

    getAll() {
        return Array.from(this.cars.values());
    }

    creatNewData() {
        /* Task 1 - Part 2. Replace these three instances of the example Class Resource with instances
           of your own class */
        this.add(new Car("Tesla Model X", 100, true /*, new Date( 2022, 12,1) */ ));
        this.add(new Car("Ferrari Enzo", 120, false /*, new Date( 2001, 1,1) */));
        this.add(new Car("Audi R8", 110, false /*, new Date( 2010, 6,25) */ ));
    }


    checkId(id) {
        if (typeof id !== "number") {
            throw new Error(`Given id must be an number, but is a ${typeof id}`);
        }
    }

    create(car) {
        this.add(car);
        return car;
    }

    update(id, car) {
        this.checkId(id);

        const targetCar = this.cars.get(id);
        if (!targetCar) {
            throw new Error(`Resource with ${id} does not exist and cannot be updated.`)
        }

        Object.assign(targetCar, car);

        return targetCar;
    }

    delete = (id) => {
        this.checkId(id);
        return this.cars.delete(id);
    }



}

const model = new Model();

/* Task 1 - Part 2. Replace these three instances of the example Class Resource with instances
   of your own class */
 model.add(new Car("Tesla Model X", 100, true /*, new Date( 2022, 12,1) */ ));
 model.add(new Car("Ferrari Enzo", 120, false /*, new Date( 2001, 1,1) */));
 model.add(new Car("Audi R8", 110, false /*, new Date( 2010, 6,25) */ ));

module.exports = model;
