const canvas = document.getElementById("canvas");
let nodeCount = 0;

function addNode() {
  const title = document.getElementById("nodeTitle").value.trim();
  if (!title) return;

  const node = document.createElement("div");
  node.className = "node";
  node.textContent = title;
  node.style.top = `${100 + nodeCount * 60}px`;
  node.style.left = `${100 + nodeCount * 60}px`;
  node.draggable = true;

  node.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text/plain", null);
    node.dataset.dragX = e.clientX - node.offsetLeft;
    node.dataset.dragY = e.clientY - node.offsetTop;
  });

  node.addEventListener("dragend", (e) => {
    const x = e.clientX - parseInt(node.dataset.dragX);
    const y = e.clientY - parseInt(node.dataset.dragY);
    node.style.left = `${x}px`;
    node.style.top = `${y}px`;
  });

  canvas.appendChild(node);
  nodeCount++;
}