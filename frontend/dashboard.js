const API_URL = "https://SEU_BACKEND_URL/api/ads";

document.getElementById("connectBtn").onclick = () => {
  window.location.href = "https://SEU_BACKEND_URL/auth/facebook";
};

fetch(API_URL)
  .then(res => res.json())
  .then(data => {
    document.getElementById("spent").innerText = `R$ ${data.spent}`;
    document.getElementById("leads").innerText = data.leads;
    document.getElementById("cpc").innerText = `R$ ${data.cpc}`;

    document.getElementById("analysisText").innerText = data.analysis;

    new Chart(document.getElementById("spendChart"), {
      type: 'line',
      data: {
        labels: data.days,
        datasets: [{
          label: 'Gasto Diário',
          data: data.dailySpend
        }]
      }
    });
  });
