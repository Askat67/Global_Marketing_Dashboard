const campaigns=[
    {region: "North America",reached: 450000, goal: 500000},
    {region: "India",reached: 50000, goal: 60000},
    {region: "UAE",reached: 650000, goal: 700000},
];
function renderDashboard(){
    const grid=document.getElementById("campaignGrid");
    grid.innerHTML="";

    campaigns.forEach((camp,index)=>{
        let percent=(camp.reached/camp.goal)*100;

        grid.innerHTML+=`
            <div class="card">
                <h3>${camp.region} </h3>
                <div class="progress-container">
                <div class="progress-fill" style="width:${percent}%"> </div>
            </div>
            <div class="card-footer">
                <span> ${percent.toFixed(1)}% Reached</span>
                <button onclick="boost('${index}')"> Boost  </button>
            </div>
            </div>
        `
    });
}
renderDashboard();
function boost(index){
    campaigns[index].reached+=5000;
    console.log(campaigns[index]);
    console.log("Hi");
}