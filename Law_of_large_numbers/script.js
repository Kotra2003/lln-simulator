function simulateLLN() {
  const p = parseFloat(document.getElementById("p").value);
  const m = parseInt(document.getElementById("m").value);
  const n = parseInt(document.getElementById("n").value);

  if (isNaN(p) || isNaN(m) || isNaN(n) || p <= 0 || p >= 1) {
    alert("Please enter valid parameters (0 < p < 1).");
    return;
  }

  // Pravljenje trajectorija
  const allTrajectories = [];
  const finalFrequencies = [];

  for (let i = 0; i < m; i++) {
    let successes = 0;
    const freqs = [];
    for (let j = 1; j <= n; j++) {
      if (Math.random() < p) successes++;
      freqs.push(successes / j);
    }
    allTrajectories.push(freqs);
    finalFrequencies.push(freqs[freqs.length - 1]);
  }

  drawMainChart(allTrajectories, n, p);
  drawHistogram(finalFrequencies, p);
}

let mainChart, histChart;

// Glavna linija za kreiranje
function drawMainChart(trajectories, n, p) {
  const ctx = document.getElementById("mainChart").getContext("2d");
  const labels = Array.from({ length: n }, (_, i) => i + 1);

  if (mainChart) mainChart.destroy();

  mainChart = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: trajectories.map((freqs, i) => ({
        data: freqs,
        label: `Trajectory ${i + 1}`,
        borderColor: randomColor(),
        fill: false,
        borderWidth: 1.5,
        pointRadius: 0
      }))
    },
    options: {
      responsive: true,
      interaction: { mode: "index", intersect: false },
      plugins: {
        title: {
          display: true,
          text: "Relative Frequency f(n) for Multiple Trajectories",
          font: { size: 16 }
        },
        legend: { display: false },
        annotation: {
          annotations: {
            line: {
              type: 'line',
              yMin: p,
              yMax: p,
              borderColor: 'red',
              borderWidth: 1.5,
              label: { content: 'p', enabled: true, position: 'start' }
            }
          }
        }
      },
      scales: {
        y: { beginAtZero: true, suggestedMax: 1 },
        x: { title: { display: true, text: "n (trials)" } }
      }
    }
  });
}

// Konacni histogram frekevencije
function drawHistogram(finalFreqs, p) {
  const ctx = document.getElementById("histogram").getContext("2d");
  if (histChart) histChart.destroy();

  const bins = 10;
  const counts = new Array(bins).fill(0);
  for (const f of finalFreqs) {
    const idx = Math.min(bins - 1, Math.floor(f * bins));
    counts[idx]++;
  }

  const labels = Array.from({ length: bins }, (_, i) =>
    ((i / bins).toFixed(1) + "-" + ((i + 1) / bins).toFixed(1))
  );

  histChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Distribution of final f(n)",
          data: counts,
          backgroundColor: "rgba(46, 204, 113, 0.7)"
        }
      ]
    },
    options: {
      indexAxis: "y",
      plugins: {
        title: {
          display: true,
          text: "Empirical Distribution of f(n)",
          font: { size: 14 }
        },
        legend: { display: false }
      },
      scales: {
        x: { beginAtZero: true },
        y: { title: { display: true, text: "f(n)" } }
      }
    }
  });
}

// Razlicite boje zarad bolje slike i razumjevanja histograma
function randomColor() {
  const r = Math.floor(100 + Math.random() * 155);
  const g = Math.floor(100 + Math.random() * 155);
  const b = Math.floor(100 + Math.random() * 155);
  return `rgba(${r}, ${g}, ${b}, 0.8)`;
}
