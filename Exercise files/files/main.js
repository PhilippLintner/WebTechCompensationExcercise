/* A builder class to simplify the task of creating HTML elements */
class ElementCreator {
    constructor(tag) {
        this.element = document.createElement(tag);
    }

    id(id) {
        this.element.id = id;
        return this;
    }

    class(clazz) {
        this.element.class = clazz;
        return this;
    }

    text(content) {
        this.element.innerHTML = content;
        return this;
    }

    with(name, value) {
        this.element.setAttribute(name, value)
        return this;
    }

    listener(name, listener) {
        this.element.addEventListener(name, listener)
        return this;
    }

    append(child) {
        child.appendTo(this.element);
        return this;
    }

    prependTo(parent) {
        parent.prepend(this.element);
        return this.element;
    }

    appendTo(parent) {
        parent.append(this.element);
        return this.element;
    }

    insertBefore(parent, sibling) {
        parent.insertBefore(this.element, sibling);
        return this.element;
    }

    replace(parent, sibling) {
        parent.replaceChild(this.element, sibling);
        return this.element;
    }
}

/* A class representing a resource. This class is used per default when receiving the
   available resources from the server (see end of this file).
   You can (and probably should) rename this class to match with whatever name you
   used for your resource on the server-side.
 */
class Car {

    constructor(id, name, horsepower, isElectric, registrationDate) {
        this.id = id ?? null;
        this.name = name ?? "";
        this.horsepower = horsepower ?? 0;
        this.isElectric = isElectric ?? false;

        // Wichtig: String zu Date konvertieren
        this.registrationDate = registrationDate ? new Date(registrationDate) : new Date();
    }

    /* If you want to know more about this form of getters, read this:
     * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get */
    get idforDOM() {
        return `car-${this.id}`;
    }

}

function add(car, sibling) {

    const creator = new ElementCreator("article")
        .id(car.idforDOM);

    /* Task 2: Instead of the name property of the example resource, add the properties of
       your resource to the DOM. If you do not have the name property in your resource,
       start by removing the h2 element that currently represents the name. For the 
       properties of your object you can use whatever html element you feel represents
       your data best, e.g., h2, paragraphs, spans, ... 
       Also, you don't have to use the ElementCreator if you don't want to and add the
       elements manually. */

    //first I create the checkbox with all attributes and set the checked attribute only if true!
    const electricCheckbox = new ElementCreator("input").with("type", "checkbox");
    if (car.isElectric) {   // only if true
        electricCheckbox.with("checked", "checked");
    }
    electricCheckbox.with("disabled", "disabled");

    //now I create a table to get better alignment for the controls
    const table = new ElementCreator("table");
    table.append(new ElementCreator("tr")
        .append(new ElementCreator("td").text("Horsepower:"))
        .append(new ElementCreator("td").text(car.horsepower)));

    table.append(new ElementCreator("tr")
        .append(new ElementCreator("td").text("Electric:"))
        .append(new ElementCreator("td").append(electricCheckbox)));

    /*
    table.append(new ElementCreator("tr")
        .append(new ElementCreator("td").text("Registration:"))
        .append(new ElementCreator("td").text(
            car.registrationDate instanceof Date
                ? car.registrationDate.toLocaleDateString("de-DE")
                : new Date(car.registrationDate).toLocaleDateString("de-DE")
        )));
    */

    creator
        .append(new ElementCreator("h2").text(car.name))
        .append(table)
        .append(new ElementCreator("br"));

creator
        .append(new ElementCreator("button").text("Edit").listener('click', () => {
            edit(car);
        }))
        .append(new ElementCreator("button").text("Remove").listener('click', () => {

            /* Task 3: Call the delete endpoint asynchronously using either an XMLHttpRequest
               or the Fetch API. Once the call returns successfully, remove the resource from
               the DOM using the call to remove(...) below. */

            fetch(`/api/cars/${car.id}`, {
                method: "DELETE"
            })
                .then(response => {
                    if (response.ok) {
                        // ✅ Only remove from DOM if server finishes delete with ok (204)
                        remove(car);
                    } else {
                        alert("Error while deleting resource: " + response.status);
                    }
                })
                .catch(error => {
                    alert("Server error occurred!");
                });

        }));

    const parent = document.querySelector('main');

    if (sibling) {
        creator.replace(parent, sibling);
    } else {
        creator.insertBefore(parent, document.querySelector('#bottom'));
    }
        
}

function edit(car) {
    const formCreator = new ElementCreator("form")
        .id(car.idforDOM)
        .append(new ElementCreator("h2").text("Edit " + car.name));
    
    /* Task 4 - Part 1: Instead of the name property, add the properties your resource has here!
       The label and input element used here are just an example of how you can edit a
       property of a resource, in the case of our example property name this is a label and an
       input field. Also, we assign the input field a unique id attribute to be able to identify
       it easily later when the user saves the edited data (see Task 4 - Part 2 below). 
    */

    /* formCreator
        .append(new ElementCreator("label").text("Name").with("for", "resource-name"))
        .append(new ElementCreator("input").id("resource-name").with("type", "text").with("value", resource.name));
*/

    // Name (Textfeld)
    formCreator
        .append(new ElementCreator("label").text("New Name: ").with("for", "car-name"))
        .append(new ElementCreator("input")
            .id("car-name")
            .with("type", "text")
            .with("value", car.name)
        )
        .append(new ElementCreator("br"));

    // Horsepower (Number)
    formCreator
        .append(new ElementCreator("label").text("Horsepower: ").with("for", "car-horsepower"))
        .append(new ElementCreator("input")
            .id("car-horsepower")
            .with("type", "number")
            .with("value", car.horsepower)
        )
        .append(new ElementCreator("br"));

    // Electric (Checkbox)
    //first I create the checkbox with all attributes and set the checked attribute only if true!
    const electricCheckbox = new ElementCreator("input")
        .id("car-isElectric")
        .with("type", "checkbox")
        .element;
    electricCheckbox.checked = car.isElectric;
    formCreator
        .append(new ElementCreator("label").text("Electric: ").with("for", "car-isElectric")
            .append({ appendTo: parent => parent.append(electricCheckbox) })
        .append(new ElementCreator("br"))
        );


    /* In the end, we add the code to handle saving the resource on the server and terminating edit mode */
    formCreator
        .append(new ElementCreator("button").text("Speichern").listener('click', (event) => {
            /* Why do we have to prevent the default action? Try commenting this line. */

            /* my comment:
               A button in a <form> which has no type attribute is default type "submit"
               The default behavior of the submit button send the formular to the server and
               causes a reload of the page!
               I don't want a reload an so is call -> event.preventDefault();
               After the call the default behavior is disabled and my code will run.
            */
            event.preventDefault();

            /* The user saves the resource.
               Task 4 - Part 2: We manually set the edited values from the input elements to the resource object.
               Again, this code here is just an example of how the name of our example resource can be obtained
               and set in to the resource. The idea is that you handle your own properties here.
            */
            car.name = document.getElementById("car-name").value;
            car.horsepower = document.getElementById("car-horsepower").value;
            car.isElectric = document.getElementById("car-isElectric").checked;

            /* Task 4 - Part 3: Call the update endpoint asynchronously. Once the call returns successfully,
               use the code below to remove the form we used for editing and again render
               the resource in the list.
            */
            //Update Car async
            fetch(`/api/cars/${car.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(car) // Object -> JSON
            })
                .then(response => {
                    if (response.ok) {
                        // ✅ Only remove from DOM if server finishes update with ok (204)
                        add(car, document.getElementById(car.idforDOM));  // <- Call this after the resource is updated successfully on the server
                    } else {
                        alert("Error while updating a car! Status= " + response.status);
                    }
                })
                .catch(error => {
                    alert("Server error occurred!");
                });

        }))
        .replace(document.querySelector('main'), document.getElementById(car.idforDOM));
}

function remove(car) {
    document.getElementById(car.idforDOM).remove();
}

/* Task 5 - Create a new resource is very similar to updating a resource. First, you add
   an empty form to the DOM with the exact same fields you used to edit a resource.
   Instead of PUTing the resource to the server, you POST it and add the resource that
   the server returns to the DOM (Remember, the resource returned by the server is the
    one that contains an id).
 */
function create() {
    const emptyCar = {
        name: "New car",
        horsepower: 0,
        isElectric: false
    };
    fetch("/api/cars", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(emptyCar)
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("Error while creating empty car: " + response.status);
            }
            return response.json(); // Server returns new car (empty) with ID
        })
        .then(createdCar => {
            const newCar = Object.assign(new Car(), createdCar);

            add(newCar);    //now I add this car to the DOM
            edit(newCar);   //and now I can edit it

        })
        .catch(error => {
            console.error("Server error:", error);
            alert("Server error occurred while creating car!");
        });


}
    

document.addEventListener("DOMContentLoaded", function (event) {

    fetch("/api/cars")
        .then(response => response.json())
        .then(cars => {
            for (const car of cars) {
                add(Object.assign(new Car(), car));
            }
        });
});

