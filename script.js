function kirish(event) {
  event.preventDefault();
  window.location.href = "guruhlar.html";
}
function qidir() {
  let matn = document.getElementById("qidiruv").value.toLowerCase();
  let kartalar = document.querySelectorAll(".group-card");
  
  kartalar.forEach(function(karta) {
    if (karta.innerText.toLowerCase().includes(matn)) {
      karta.style.display = "block";
    } else {
      karta.style.display = "none";
    }
  });
}

function hisobotgaOtish() {
  window.location.href = "hisobotlar.html";
}

function excelYuklash() {
  alert("Excel fayl tayyorlanmoqda!");
}