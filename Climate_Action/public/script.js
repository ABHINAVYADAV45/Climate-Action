function calculateFootprint(){

let distance = parseFloat(document.getElementById("distance").value) || 0;
let electricity = parseFloat(document.getElementById("electricity").value) || 0;

let transportEmission = distance * 0.21;
let electricityEmission = electricity * 0.5;

let total = transportEmission + electricityEmission;

let category = "";
let suggestion = "";

if(total < 100){
category = "Low";
suggestion = "Great job! Continue using eco-friendly habits.";
}
else if(total < 300){
category = "Medium";
suggestion = "Try reducing electricity usage and use public transport.";
}
else{
category = "High";
suggestion = "Consider carpooling, renewable energy and reducing energy consumption.";
}

document.getElementById("result").innerHTML =
`
<p>Total Carbon Footprint: ${total.toFixed(2)} kg CO₂</p>
<p>Category: ${category}</p>
<p>${suggestion}</p>
`;
}