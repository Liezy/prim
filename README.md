# Algoritmo de Prim - Visualizador Interativo

Sistema completo para visualização do algoritmo de Prim com interface interativa.

## Inicialização Rápida

### Linux/macOS

```bash
./start.sh
```

### Windows

```bash
start.bat
```

## Pré-requisitos

- Python 3.8+
- Node.js 14+
- npm

## Instalação Manual

### Backend

```bash
# Crie e ative o ambiente virtual
python -m venv venv
source venv/bin/activate  # Linux/macOS
# ou
venv\Scripts\activate  # Windows

# Instale as dependências
pip install -r requirements.txt

# Inicie o servidor Flask
python backend/app.py
```

### Frontend

```bash
cd frontend/frontend

# Instale as dependências
npm install

# Inicie o servidor Vite
npm run dev
```

## Acesso

Após iniciar, acesse:
- **Interface**: http://localhost:5173
- **API Backend**: http://localhost:5000

## Funcionalidades

- Visualização interativa de grafos
- Seleção dinâmica de quantidade de nós
- Animação do algoritmo de Prim
- Exibição detalhada das iterações
- Cálculo do custo total mínimo
- Interface responsiva

## Como Usar

1. Defina a quantidade de nós desejada (mínimo 3)
2. Visualize o grafo gerado aleatoriamente
3. Clique em "Iniciar Animação"
4. Acompanhe o algoritmo de Prim sendo executado
5. Veja os resultados e arestas selecionadas na análise

## Parar o Sistema

- **Linux/macOS**: Pressione `Ctrl+C` no terminal
- **Windows**: Feche as janelas de comando

## Estrutura

```
prim/
├── backend/
│   └── app.py
├── frontend/
│   └── frontend/
│       ├── src/
│       │   ├── main.js
│       │   ├── counter.js
│       │   └── style.css
│       ├── index.html
│       └── package.json
├── requirements.txt
├── start.sh      # Script Linux/macOS
├── start.bat     # Script Windows
└── README.md
```