// Setup D3 Visualization
const width = window.innerWidth;
const height = window.innerHeight;

const svg = d3.select("#container").append("svg")
    .attr("width", width)
    .attr("height", height)
    .call(d3.zoom().on("zoom", (event) => {
        g.attr("transform", event.transform);
    }));

const g = svg.append("g");

// Color mapping
const colorMap = {
    "root": "#ffffff",
    "algebra": "#ff6b6b",
    "geometry": "#4ecdc4",
    "number_theory": "#ffe66d",
    "combinatorics": "#9d4edd" // Changed to purple for better contrast
};

// Simulation setup
const simulation = d3.forceSimulation(knowledgeData.nodes)
    .force("link", d3.forceLink(knowledgeData.links).id(d => d.id).distance(100))
    .force("charge", d3.forceManyBody().strength(-400))
    .force("center", d3.forceCenter(width / 2, height / 2))
    .force("collide", d3.forceCollide().radius(40));

// Draw Links
const link = g.append("g")
    .attr("class", "links")
    .selectAll("line")
    .data(knowledgeData.links)
    .enter().append("line")
    .attr("class", "link")
    .attr("marker-end", "url(#arrow)"); // We'll add arrow markers

// Arrow Marker
svg.append("defs").selectAll("marker")
    .data(["end"])
    .enter().append("marker")
    .attr("id", "arrow")
    .attr("viewBox", "0 -5 10 10")
    .attr("refX", 25) // Position of arrow relative to node center
    .attr("refY", 0)
    .attr("markerWidth", 6)
    .attr("markerHeight", 6)
    .attr("orient", "auto")
    .append("path")
    .attr("d", "M0,-5L10,0L0,5")
    .attr("fill", "#555");

// Draw Nodes
const node = g.append("g")
    .attr("class", "nodes")
    .selectAll("g")
    .data(knowledgeData.nodes)
    .enter().append("g")
    .attr("class", "node")
    .call(d3.drag()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended));

node.append("circle")
    .attr("r", d => d.group === 'root' ? 15 : 10) // Larger root
    .attr("fill", d => colorMap[d.group] || "#ccc")
    .on("click", (event, d) => {
        showInfo(d);
        event.stopPropagation();
    });

node.append("text")
    .attr("dx", 15)
    .attr("dy", ".35em")
    .text(d => d.label);

// Simulation tick
simulation.on("tick", () => {
    link
        .attr("x1", d => d.source.x)
        .attr("y1", d => d.source.y)
        .attr("x2", d => d.target.x)
        .attr("y2", d => d.target.y);

    node
        .attr("transform", d => `translate(${d.x},${d.y})`);
});

// Drag functions
function dragstarted(event, d) {
    if (!event.active) simulation.alphaTarget(0.3).restart();
    d.fx = d.x;
    d.fy = d.y;
}

function dragged(event, d) {
    d.fx = event.x;
    d.fy = event.y;
}

function dragended(event, d) {
    if (!event.active) simulation.alphaTarget(0);
    d.fx = null;
    d.fy = null;
}

// Info Panel Logic
function showInfo(d) {
    const title = document.getElementById("info-title");
    const desc = document.getElementById("info-desc");

    title.innerText = d.label;
    desc.innerHTML = `
        <strong>Category:</strong> ${d.group}<br>
        <strong>Level:</strong> ${d.level}<br>
        <br>
        This topic is a key part of the ${d.group} curriculum in AoPS.
    `;

    // Highlight connected nodes (optional polish)
}

// Resize handler
window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    svg.attr("width", w).attr("height", h);
    simulation.force("center", d3.forceCenter(w / 2, h / 2));
    simulation.alpha(0.3).restart();
});
