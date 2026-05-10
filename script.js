let points = 0;

document.getElementById("loginBtn").addEventListener("click", ()=>{
  showPage("dashboard");
  animatePoints();
});

function showPage(page){
  document.querySelectorAll(".main > div").forEach(div=>{
    div.classList.add("hidden");
  });
  document.getElementById(page).classList.remove("hidden");
}

function openChallenge(name){
  showPage("details");
  document.getElementById("challengeTitle").innerText = name;
}

function checkFlag(){
  let val = document.getElementById("flagInput").value;

  if(val === "flag123"){
    document.getElementById("result").innerText = "Correct ✅";
    points += 100;
    document.getElementById("points").innerText = points;
  }else{
    document.getElementById("result").innerText = "Wrong ❌";
  }
}

function animatePoints(){
  let target = 15250;
  let count = 0;

  let x = setInterval(()=>{
    count += 200;
    document.getElementById("points").innerText = count;

    if(count >= target){
      clearInterval(x);
    }
  },20);
}