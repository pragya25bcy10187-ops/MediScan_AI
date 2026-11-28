// PAGE NAVIGATION

const pages = {
  overview: "Your health overview",
  reports: "Your report library",
  timeline: "Health timeline",
  trust: "Trust & verification",
  doctor: "Doctor visit brief"
};

function showPage(id) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page.id === id);
  });

  document.querySelectorAll(".nav").forEach(nav => {
    nav.classList.toggle("active", nav.dataset.page === id);
  });

  document.getElementById("pageTitle").textContent = pages[id];

  window.scrollTo(0, 0);

  if (id === "timeline") {
    drawTimeline();
  }
}

// NAVIGATION BUTTONS

document.querySelectorAll(".nav").forEach(nav => {
  nav.addEventListener("click", () => {
    showPage(nav.dataset.page);
  });
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.go);
  });
});

// FILE UPLOAD PREVIEW

const input = document.getElementById("fileInput");

function openUpload() {
  showPage("reports");
  input.click();
}

["uploadTop", "startUpload", "uploadReports"].forEach(id => {
  document.getElementById(id).addEventListener("click", openUpload);
});

// ESCAPE HTML TO AVOID INJECTING FILE NAMES AS HTML

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[character]));
}

// SELECTED FILE DISPLAY

input.addEventListener("change", () => {
  const file = input.files[0];

  if (!file) return;

  const allowedTypes = [
    "application/pdf",
    "image/png",
    "image/jpeg"
  ];

  if (!allowedTypes.includes(file.type)) {
    document.getElementById("fileMessage").textContent =
      "Please select a PDF, JPG or PNG file.";
    input.value = "";
    return;
  }

  document.getElementById("fileMessage").textContent =
    `Selected: ${file.name} (${(file.size / 1024).toFixed(1)} KB). Demo only — no file was uploaded to a server.`;

  const row = document.createElement("div");
  row.className = "report-item";

  row.innerHTML = `
    <div>
      <b>${escapeHtml(file.name)}</b>
      <small>Just selected · local browser session</small>
    </div>
    <span class="status review">Not analyzed</span>
  `;

  document.getElementById("reportList").prepend(row);
});

// FICTIONAL SAMPLE REPORTS

const samples = [
  ["June 2026", "Complete blood count + Vitamin D", "3 parameters"],
  ["March 2026", "Complete blood count", "3 parameters"],
  ["January 2026", "Complete blood count", "2 parameters"]
];

document.getElementById("reportList").innerHTML =
  samples.map(report => `
    <div class="report-item">
      <div>
        <b>${report[1]}</b>
        <small>${report[0]} · ${report[2]} · Fictional sample</small>
      </div>
      <span class="status normal">Sample record</span>
    </div>
  `).join("");

// HEALTH TIMELINE CHART

function chartConfig() {
  return {
    type: "line",

    data: {
      labels: ["Jan 2026", "Mar 2026", "Jun 2026"],

      datasets: [{
        label: "Hemoglobin (g/dL)",
        data: [12.5, 13, 13.5],
        borderColor: "#159b88",
        backgroundColor: "#159b8820",
        fill: true,
        tension: 0.35,
        pointRadius: 5,
        pointBackgroundColor: "#159b88"
      }]
    },

    options: {
      responsive: true,

      plugins: {
        legend: {
          labels: {
            font: {
              family: "DM Sans"
            },
            boxWidth: 10
          }
        }
      },

      scales: {
        y: {
          grid: {
            color: "#edf1f4"
          },
          suggestedMin: 10,
          suggestedMax: 16
        },

        x: {
          grid: {
            display: false
          }
        }
      }
    }
  };
}

// OVERVIEW CHART

let overviewChart;

if (window.Chart) {
  overviewChart = new Chart(
    document.getElementById("overviewChart"),
    chartConfig()
  );
}

// TIMELINE CHART

let timelineChart;

function drawTimeline() {
  if (!window.Chart || timelineChart) return;

  timelineChart = new Chart(
    document.getElementById("timelineChart"),
    chartConfig()
  );
}

// DOWNLOAD DOCTOR VISIT BRIEF

document.getElementById("downloadBrief").addEventListener("click", () => {

  const text = document.getElementById("briefContent").innerText;

  const blob = new Blob([text], {
    type: "text/plain"
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "MediScan-Doctor-Visit-Brief.txt";

  link.click();

  URL.revokeObjectURL(url);
});