async function showArrival(){
    const busId = document.getElementById('busStopId').value;
    const serviceDetail = document.getElementById('bus-service-table');    

    const response = await fetch(`https://sg-bus-arrivals.vercel.app/?id=${busId}`);
    const data = await response.json();
    console.log(data);
}