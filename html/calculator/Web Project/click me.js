let first = document.getElementById("first");
let second = document.getElementById("second");
let showBtn = document.getElementById("gritter");
let backBtn = document.getElementById("goBack");


showBtn.onclick = function() {
  first.style.display = "none";
  second.style.display = "block";
};


backBtn.onclick = function() {
  second.style.display = "none";
  first.style.display = "block";
};