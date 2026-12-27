import { useState, useEffect } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import "./App.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const METRICAS = {
  peso: {
    titulo: "Peso (kg)",
    unidade: "kg",
    cor: "#3b82f6",
    corAreaTopo: "rgba(59, 130, 246, 0.35)",
  },
  reps: {
    titulo: "Repetições",
    unidade: "reps",
    cor: "#10b981",
    corAreaTopo: "rgba(16, 185, 129, 0.35)",
  },
  volume: {
    titulo: "Volume (kg)",
    unidade: "kg",
    cor: "#84cc16",
    corAreaTopo: "rgba(132, 204, 22, 0.32)",
  },
};

function App() {
  // Começa vazio (null) esperando o arquivo que o Java vai criar
  const [treino, setTreino] = useState(null);
  const [indiceExercicio, setIndiceExercicio] = useState(0);
  const [metrica, setMetrica] = useState("peso");

  // Função que vai lá na pasta public/ buscar o treino.json
  async function carregarTreinoDoJava() {
    try {
      const resposta = await fetch(`/treino.json?t=${Date.now()}`);
      if (!resposta.ok) return;

      const dados = await resposta.json();
      if (dados.exercicios && dados.exercicios.length > 0) {
        setTreino(dados);
        setIndiceExercicio(0);
      }
    } catch (erro) {
      console.log("Arquivo treino.json ainda não foi gerado pelo Java.");
    }
  }

  // Roda a busca automaticamente assim que a página abre
  useEffect(() => {
    carregarTreinoDoJava();
  }, []);

  // TELA DE ESPERA: aparece se o treino.json ainda não existir
  if (!treino) {
    return (
      <div className="container">
        <div className="card" style={{ textAlign: "center" }}>
          <div className="badge-saude">
            <span className="pulso"></span>
            NUTRITRAIN • AGUARDANDO DADOS
          </div>
          <h1 style={{ marginBottom: "12px" }}>Nenhum treino carregado</h1>
          <p style={{ color: "var(--texto-suave)", marginBottom: "20px" }}>
            Rode o <strong>inserirTreinos.java</strong> primeiro e depois clique no botão abaixo.
          </p>
          <button
            className="data"
            onClick={carregarTreinoDoJava}
            style={{ cursor: "pointer" }}
          >
            ↻ Carregar treino do Java
          </button>
        </div>
      </div>
    );
  }

  // DAQUI PRA BAIXO: só roda quando o treino.json já foi carregado
  const exercicioAtual = treino.exercicios[indiceExercicio] || treino.exercicios[0];
  const configMetrica = METRICAS[metrica];

  const valores = exercicioAtual.series.map((serie) => {
    if (metrica === "peso") return serie.peso;
    if (metrica === "reps") return serie.reps;
    return serie.peso * serie.reps;
  });

  const cargaMaxima = Math.max(...exercicioAtual.series.map((s) => s.peso));
  const totalReps = exercicioAtual.series.reduce((acc, s) => acc + s.reps, 0);
  const volumeTotal = exercicioAtual.series.reduce(
    (acc, s) => acc + s.peso * s.reps,
    0
  );

  const dadosGrafico = {
    labels: exercicioAtual.series.map((_, index) => `Série ${index + 1}`),
    datasets: [
      {
        label: configMetrica.titulo,
        data: valores,
        fill: true,
        borderColor: configMetrica.cor,
        backgroundColor: (context) => {
          const { ctx, chartArea } = context.chart;
          if (!chartArea) return configMetrica.corAreaTopo;
          const gradiente = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
          gradiente.addColorStop(0, configMetrica.corAreaTopo);
          gradiente.addColorStop(1, "rgba(5, 18, 28, 0)");
          return gradiente;
        },
        borderWidth: 3,
        pointRadius: 6,
        pointHoverRadius: 9,
        pointBackgroundColor: "#061520",
        pointBorderColor: configMetrica.cor,
        pointBorderWidth: 3,
        tension: 0.35,
      },
    ],
  };

  const opcoesGrafico = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "rgba(6, 21, 32, 0.95)",
        titleColor: "#ecfdf5",
        bodyColor: "#cbd5e1",
        borderColor: configMetrica.cor,
        borderWidth: 1,
        padding: 12,
        cornerRadius: 10,
        displayColors: false,
        callbacks: {
          label: (ctx) => {
            const s = exercicioAtual.series[ctx.dataIndex];
            const vol = s.peso * s.reps;
            return [
              `${configMetrica.titulo}: ${ctx.parsed.y} ${configMetrica.unidade}`,
              `Detalhes: ${s.peso} kg × ${s.reps} reps • Vol: ${vol} kg`,
            ];
          },
        },
      },
    },
    scales: {
      x: {
        grid: { color: "rgba(16, 185, 129, 0.08)" },
        ticks: { color: "#94a3b8", font: { weight: "600" } },
      },
      y: {
        beginAtZero: true,
        grid: { color: "rgba(14, 116, 144, 0.16)" },
        ticks: { color: "#94a3b8" },
        title: {
          display: true,
          text: configMetrica.titulo,
          color: configMetrica.cor,
          font: { weight: "600", size: 12 },
        },
      },
    },
  };

  return (
    <div className="container">
      <div className="card">
        <header className="cabecalho">
          <div>
            <div className="badge-saude">
              <span className="pulso"></span>
              NUTRITRAIN • BIO-PERFORMANCE
            </div>
            <h1>{treino.tipo}</h1>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <span className="data">{treino.data}</span>
            <button
              className="data"
              onClick={carregarTreinoDoJava}
              style={{ cursor: "pointer" }}
            >
              ↻ Atualizar
            </button>
          </div>
        </header>

        <div className="controles">
          <div className="grupo-select">
            <label htmlFor="select-exercicio">Exercício</label>
            <select
              id="select-exercicio"
              value={indiceExercicio}
              onChange={(e) => setIndiceExercicio(Number(e.target.value))}
            >
              {treino.exercicios.map((ex, index) => (
                <option key={ex.nome} value={index}>
                  {ex.nome}
                </option>
              ))}
            </select>
          </div>

          <div className="abas">
            <button
              className={metrica === "peso" ? "ativo royal" : ""}
              onClick={() => setMetrica("peso")}
            >
              Peso (kg)
            </button>
            <button
              className={metrica === "reps" ? "ativo esmeralda" : ""}
              onClick={() => setMetrica("reps")}
            >
              Repetições
            </button>
            <button
              className={metrica === "volume" ? "ativo folha" : ""}
              onClick={() => setMetrica("volume")}
            >
              Volume (kg)
            </button>
          </div>
        </div>

        <div className="kpis">
          <div className="kpi-card">
            <span className="kpi-label">Carga Máxima</span>
            <strong className="kpi-valor royal-txt">{cargaMaxima} kg</strong>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Total de Reps</span>
            <strong className="kpi-valor esmeralda-txt">{totalReps} reps</strong>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Volume Movimentado</span>
            <strong className="kpi-valor folha-txt">{volumeTotal} kg</strong>
          </div>
        </div>

        <div className="area-grafico">
          <Line data={dadosGrafico} options={opcoesGrafico} />
        </div>
      </div>
    </div>
  );
}

export default App;
