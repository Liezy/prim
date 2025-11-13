from flask import Flask, jsonify, request
from flask_cors import CORS
import heapq

app = Flask(__name__)
CORS(app)

@app.route("/prim", methods=["POST"])
def prim():
    data = request.get_json()
    graph = data["graph"]  # formato: { "A": {"B": 2, "C": 3}, "B": {"A":2, "C":1}, ... }
    start = data.get("start", list(graph.keys())[0])

    visited = set()
    steps = []  # armazenar o passo a passo para visualização
    edges = []
    total_cost = 0

    pq = [(0, start, None)]  # (peso, vértice, origem)

    while pq:
        weight, current, origin = heapq.heappop(pq)
        if current in visited:
            continue

        visited.add(current)
        if origin is not None:
            edges.append((origin, current, weight))
            total_cost += weight
            steps.append({"from": origin, "to": current, "weight": weight})

        for neighbor, w in graph[current].items():
            if neighbor not in visited:
                heapq.heappush(pq, (w, neighbor, current))

    return jsonify({
        "steps": steps,
        "total_cost": total_cost
    })

if __name__ == "__main__":
    app.run(debug=True)