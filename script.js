const canvas = document.getElementById("graphCanvas");
const ctx = canvas.getContext("2d");

let nodes = [];
let edges = [];
let colors = ["red", "blue", "green", "yellow", "orange", "purple", "cyan", "pink"];

function generateGraph() {
  let n = parseInt(document.getElementById("nodeCount").value);
  nodes = [];
  edges = [];

  // Place nodes in a circle (world map resemblance)
  let centerX = canvas.width / 2;
  let centerY = canvas.height / 2;
  let radius = 180;

  for (let i = 0; i < n; i++) {
    let angle = (2 * Math.PI * i) / n;
    nodes.push({
      id: i,
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
      color: null,
    });
  }

  // Random edges
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (Math.random() < 0.3) { // 30% chance of edge
        edges.push([i, j]);
      }
    }
  }

  drawGraph();
  document.getElementById("result").innerText = "";
}

function drawGraph() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw edges
  ctx.strokeStyle = "#333";
  edges.forEach(([u, v]) => {
    ctx.beginPath();
    ctx.moveTo(nodes[u].x, nodes[u].y);
    ctx.lineTo(nodes[v].x, nodes[v].y);
    ctx.stroke();
  });

  // Draw nodes
  nodes.forEach(node => {
    ctx.beginPath();
    ctx.arc(node.x, node.y, 25, 0, 2 * Math.PI);
    ctx.fillStyle = node.color || "white";
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "black";
    ctx.font = "14px Arial";
    ctx.fillText(node.id, node.x - 5, node.y + 5);
  });
}

function isSafe(nodeIndex, color) {
  for (let [u, v] of edges) {
    if ((u === nodeIndex && nodes[v].color === color) ||
        (v === nodeIndex && nodes[u].color === color)) {
      return false;
    }
  }
  return true;
}

// Try to color with k colors
function graphColoringUtil(nodeIndex, k) {
  if (nodeIndex === nodes.length) return true;

  for (let c = 0; c < k; c++) {
    if (isSafe(nodeIndex, colors[c])) {
      nodes[nodeIndex].color = colors[c];
      if (graphColoringUtil(nodeIndex + 1, k)) return true;
      nodes[nodeIndex].color = null;
    }
  }
  return false;
}

function findChromaticNumber() {
  for (let k = 1; k <= colors.length; k++) {
    resetGraphColors();
    if (graphColoringUtil(0, k)) return k;
  }
  return colors.length;
}

function colorGraph() {
  let minColors = findChromaticNumber();
  drawGraph();
  document.getElementById("result").innerText = 
    `Graph successfully colored using ${minColors} colors (Chromatic Number = ${minColors}).`;
}

function resetGraphColors() {
  nodes.forEach(n => n.color = null);
}

function resetGraph() {
  nodes = [];
  edges = [];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  document.getElementById("result").innerText = "";
}

// Generate a graph on load
generateGraph();
