// ⬅️ Importação correta no Vite
import { DataSet, Network } from "vis-network/standalone";
import "./style.css";

// cria o container
const container = document.createElement("div");
container.id = "network";
document.getElementById("app").appendChild(container);

// Variáveis globais para nós e arestas
let nodes = new DataSet([]);
let edges = new DataSet([]);
let network = null;

// Função para gerar grafo aleatório
function generateRandomGraph(nodeCount) {
  const nodeIds = Array.from({ length: nodeCount }, (_, i) =>
    String.fromCharCode(65 + i)
  );

  const nodesData = nodeIds.map((id) => ({ id, label: id }));

  // Gera arestas aleatórias entre nós
  const edgesData = [];
  const usedEdges = new Set();

  for (let i = 0; i < nodeIds.length; i++) {
    for (let j = i + 1; j < nodeIds.length; j++) {
      // 70% de chance de ter aresta entre nós
      if (Math.random() < 0.7) {
        const weight = Math.floor(Math.random() * 9) + 1;
        edgesData.push({
          from: nodeIds[i],
          to: nodeIds[j],
          label: weight.toString(),
          color: "#ccc",
        });
      }
    }
  }

  return { nodeIds, nodesData, edgesData };
}

// Função para atualizar o grafo
function updateGraph(nodeCount) {
  const { nodeIds, nodesData, edgesData } = generateRandomGraph(nodeCount);

  nodes.clear();
  nodes.add(nodesData);

  edges.clear();
  edges.add(edgesData);

  // Se network existe, apenas atualiza
  if (network) {
    network.setData({ nodes, edges });
  } else {
    network = new Network(container, { nodes, edges }, { 
      physics: false,
      edges: {
        font: {
          size: 18,
          face: "Poppins"
        }
      }
    });
  }

  return { nodeIds, nodesData, edgesData };
}

// Inicializa com 5 nós
updateGraph(5);

// obtém referências
const button = document.getElementById("animate-btn");
const resultContainer = document.getElementById("result-container");
const nodeCountSelect = document.getElementById("node-count");

// Atualiza grafo quando mudar a seleção
nodeCountSelect.addEventListener("change", (e) => {
  const value = parseInt(e.target.value);
  if (value >= 3) {
    updateGraph(value);
  }
});

button.onclick = async () => {
  const nodeCount = parseInt(nodeCountSelect.value);
  
  if (nodeCount < 3) {
    alert("Mínimo de 3 nós necessário!");
    nodeCountSelect.value = 3;
    return;
  }
  
  // Limpa as arestas antigas e regenera o grafo
  edges.clear();
  nodes.clear();
  
  const { nodeIds, nodesData, edgesData } = generateRandomGraph(nodeCount);
  
  // Adiciona os nós e arestas limpas
  nodes.add(nodesData);
  edges.add(edgesData);
  
  // Atualiza o network com dados limpos
  if (network) {
    network.setData({ nodes, edges });
  }

  // Cria grafo em formato de dicionário para enviar ao backend
  const graph = {};
  nodeIds.forEach((id) => {
    graph[id] = {};
  });

  edgesData.forEach((edge) => {
    const weight = parseInt(edge.label);
    graph[edge.from][edge.to] = weight;
    graph[edge.to][edge.from] = weight;
  });

  const res = await fetch("http://127.0.0.1:5000/prim", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ graph, start: nodeIds[0] }),
  });

  const data = await res.json();
  const steps = data.steps;

  // Mostra o container de resultados (remove mensagem inicial)
  resultContainer.innerHTML = "";

  let edgesHTML = "<ul>";
  let stepCounter = 1;

  for (const s of steps) {
    edgesHTML += `<li><strong>Passo ${stepCounter}: ${s.from} → ${s.to}</strong> <span class="weight">${s.weight}</span></li>`;
    stepCounter++;
  }
  edgesHTML += "</ul>";

  resultContainer.innerHTML = `
    <div class="result-content">
      <h2>Árvore Geradora Mínima</h2>
      <h3>Arestas Selecionadas por Iteração:</h3>
      ${edgesHTML}
      <div class="total-cost">
        <strong>Custo Total Mínimo:</strong> <span class="cost-value">${data.total_cost}</span>
      </div>
    </div>
  `;

  // Anima as arestas
  for (const s of steps) {
    edges.update([{ 
      from: s.from, 
      to: s.to, 
      color: "#2ecc71", 
      width: 4 
    }]);
    await new Promise((r) => setTimeout(r, 1000));
  }
  
  // Ajusta o zoom e fit após animação
  network.fit();
};
