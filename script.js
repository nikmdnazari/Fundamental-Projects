/* 
1. Add a heading <h1> HTML element 
2. Add a input box with a label using <input> and <h3> HTML elements
3. Pull the data

    3.1 I need to access all relevant data from using DOM and their respective Ids
    3.2 Create an async function and use the fetch method to get a response
    3.3 Once I get a response, I need to use the json() to convert it into an Object
    3.4 With an object, I can access its properties which is the services array of objects - console log one by one to make sure I'm getting the right thing

4. Display the data in a table format 

    4.1 Add a table HTML element with 3 columns (Bus No., Operator, Next Arrival)
    4.2 The table need to be hide in the beginning 
        4.2.1 Set the default display to none 
        4.2.2 Only change the display once the user has entered a busID and the data is fatched and ready to be displayed
    4.4 Since the data is an array of objects, I can use a for...of loop to access each of its elements(services) and their corresponding properties
    4.5 To put the data , I initialised an empty string and keep on adding it

Try 
*/


async function showArrival(){
    const busId = document.getElementById('busStopId').value;
    const serviceTable = document.getElementById("bus-info-table"); 
    const serviceInfo = document.getElementById('bus-service-row');   
    
    if (!busId.trim()) {
        alert("Please enter a bus stop ID.");
        return;
    }

    try {
        const response = await fetch('https://sg-bus-arrivals.vercel.app/?id=' + busId);
        const data = await response.json();

        const services = data.services; // [{bus_no: , next_bus_mins: ,operator}]

        let updatedTable = '';
        const getBusStatus = nextBus => {
            return nextBus > 0 && nextBus <= 5
                ? `<span style="color: orange">In ${nextBus} min(s)</span>`
                : nextBus > 5
                ? `<span style="color: green">In ${nextBus} min(s)</span>`
                : nextBus === 0
                ? `<span style="color: blue">Has arrived now</span>`
                : `<span style="color: red">Bus has left</span>`;
        }

        for(service of services){
            const newRow = `<tr>
                                <td>${service.bus_no}</td>
                                <td>${service.operator}</td>
                                <td>${getBusStatus(service.next_bus_mins)}</td>
                            </tr>`
            updatedTable += newRow
        }

        serviceInfo.innerHTML = updatedTable;
        serviceTable.style.display = "block"; // show table

    } catch (error) {
        console.error(error);
        alert("Error fetching data. Please try again.");
    }
}
