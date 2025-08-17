const apiKey = 'be34534a2d5d83c8e513752768c4730d';


const searchButton = document.getElementById("search-btn");
const flightResult = document.getElementById("flightResult");

searchButton.addEventListener("click",async (evt)=>{
    evt.preventDefault();
    const flightNumber =  document.getElementById("flightNumber").value.trim();
    //console.log(flightNumber)

    if(flightNumber === ""){
        alert("Please enter a flight number");
    }
    const url = `http://api.aviationstack.com/v1/flights?access_key=${apiKey}&flight_iata=${flightNumber}`;
    flightResult.innerHTML = "Fetching flight data...";
    try{
        const response = await fetch(url);
        const data = await response.json();
        //to check for wrong data entered
        if(data.data && data.data.length > 0){
            const flight = data.data[0];
            flightResult.innerHTML = `
            <h4>Airline: ${flight.airline?.name || "N/A"}</h4>
            <br/>
            <p><b>Flight Number:</b> ${flight.flight?.iata || "N/A"}</p>
            <br/>
            <p><b>Departure Airport:</b> ${flight.departure?.airport || "N/A"} (${flight.departure?.iata || "N/A"})</p>
            <br/>
            <p><b>Scheduled Departure:</b> ${flight.departure?.scheduled || "N/A"}</p>
            <br/>
            <p><b>Arrival Airport:</b> ${flight.arrival?.airport || "N/A"} (${flight.arrival?.iata || "N/A"})</p>
            <br/>
            <p><b>Scheduled Arrival:</b> ${flight.arrival?.scheduled || "N/A"}</p>
            <br/>
            <p><b>Status:</b> ${flight.flight_status || "N/A"}</p>
            `;
            
        }
        else{
            flightResult.innerHTML="No Flight Data Found.";
        }
    }
    catch(err){
        flightResult.innerHTML="Error Fetching Flight Data.";
    }
});