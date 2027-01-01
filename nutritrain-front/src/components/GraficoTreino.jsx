import { useState } from "react";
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
    eixoY: "Carga (kg)",
    unidade: "kg",
    corInicio: "#3b82f6",
    corFim: "#22d3ee",
    corBorda: "#22d3ee",
    corAreaTopo: "rgba(34, 211, 238, 0.28)",
  },
  reps: {
    titulo: "Repetições",
    eixoY: "Repetições",
    unidade: "reps",
    corInicio: "#059669",
    corFim: "#34d399",
    corBorda: "#10b981",
    corAreaTopo: "rgba(16, 185, 129, 0.28)",
  },
  volume: {
    titulo: "Volume Movimentado (kg)",
    eixoY: "Volume (kg)",
    unidade: "kg",
    corInicio: "#65a30d",
    corFim: "#a3e635",
    corBorda: "#84cc16",
    corAreaTopo: "rgba(132, 204, 22, 0.26)",
  },
};

export default function GraficoTreino({
  treino,
  onAtualizar,
  deficit,
  indiceExercicio,
  setIndiceExercicio,
}) {
  const [metrica, setMetrica] = useState("peso");

  if (!treino) {
    return (
      <section className="tab-content-box empty-state">
        <h2>NENHUM TREINO CARREGADO</h2>
        <p className="subtitulo">
          Execute o <strong>inserirTreinos.java</strong> para gerar o arquivo{" "}
          <code>public/treino.json</code> e clique abaixo para visualizar a evolução.
        </p>
        <button className="btn-primario-sm" onClick={onAtualizar}>
          ↻ Carregar treino do Java
        </button>
      </section>
    );
  }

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
    labels: exercicioAtual.series.map(
      (s, index) => `${index + 1}ª SÉRIE (${s.reps} reps)`
    ),
    datasets: [
      {
        label: configMetrica.titulo,
        data: valores,
        fill: true,
        borderColor: (context) => {
          const { ctx, chartArea } = context.chart;
          if (!chartArea) return configMetrica.corBorda;
          const gradLinha = ctx.createLinearGradient(chartArea.left, 0, chartArea.right, 0);
          gradLinha.addColorStop(0, configMetrica.corInicio);
          gradLinha.addColorStop(1, configMetrica.corFim);
          return gradLinha;
        },
        backgroundColor: (context) => {
          const { ctx, chartArea } = context.chart;
          if (!chartArea) return configMetrica.corAreaTopo;
          const gradArea = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
          gradArea.addColorStop(0, configMetrica.corAreaTopo);
          gradArea.addColorStop(1, "rgba(6, 18, 30, 0)");
          return gradArea;
        },
        borderWidth: 3.5,
        pointRadius: 6,
        pointHoverRadius: 9,
        pointBackgroundColor: configMetrica.corFim,
        pointBorderColor: "#07131f",
        pointBorderWidth: 2.5,
        tension: 0.28,
      },
    ],
  };

  const opcoesGrafico = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "rgba(8, 22, 36, 0.96)",
        titleColor: "#f8fafc",
        bodyColor: "#cbd5e1",
        borderColor: "rgba(34, 211, 238, 0.45)",
        borderWidth: 1,
        padding: 13,
        cornerRadius: 10,
        displayColors: false,
        callbacks: {
          title: (items) => `${items[0].dataIndex + 1}ª Série`,
          label: (ctx) => {
            const s = exercicioAtual.series[ctx.dataIndex];
            const vol = s.peso * s.reps;
            const linhas = [
              `• ${s.peso} kg • ${s.reps} reps`,
              `• Volume: ${vol.toLocaleString("pt-BR")} kg`,
            ];
            if (s.peso === cargaMaxima) {
              linhas.push("• Carga Recorde!");
            }
            return linhas;
          },
        },
      },
    },
    scales: {
      x: {
        grid: { color: "rgba(148, 163, 184, 0.08)" },
        ticks: { color: "#94a3b8", font: { size: 11, weight: "600" } },
      },
      y: {
        beginAtZero: false,
        grace: "15%",
        grid: { color: "rgba(148, 163, 184, 0.1)" },
        ticks: { color: "#94a3b8", font: { size: 11 } },
        title: {
          display: true,
          text: configMetrica.eixoY,
          color: "#94a3b8",
          font: { weight: "600", size: 11 },
        },
      },
    },
  };

  return (
    <section className="tab-content-box">
      {/* Barra superior do treino */}
      <div className="workout-toolbar">
        <div className="workout-title-group">
          <h2>{treino.tipo.toUpperCase()}</h2>
          <span className="date-chip">📅 {treino.data}</span>
        </div>

        <div className="workout-controls">
          <div className="select-wrapper">
            <span className="select-prefix">🏋️ Exercício:</span>
            <select
              value={indiceExercicio}
              onChange={(e) => setIndiceExercicio(Number(e.target.value))}
            >
              {treino.exercicios.map((ex, index) => (
                <option key={`${ex.nome}-${index}`} value={index}>
                  {ex.nome} ({ex.series.length} séries)
                </option>
              ))}
            </select>
          </div>

          <div className="metric-switch">
            <button
              className={metrica === "peso" ? "ativo" : ""}
              onClick={() => setMetrica("peso")}
            >
              Peso (kg)
            </button>
            <button
              className={metrica === "reps" ? "ativo" : ""}
              onClick={() => setMetrica("reps")}
            >
              Repetições
            </button>
            <button
              className={metrica === "volume" ? "ativo" : ""}
              onClick={() => setMetrica("volume")}
            >
              Volume Movimentado (kg)
            </button>
          </div>
        </div>
      </div>

      {/* 4 Cards de KPIs (Academia + Nutrição) */}
      <div className="kpi-grid grid-4">
        <div className="kpi-box">
          <div className="kpi-icon-box royal">
            {/* Kettlebell / Peso */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 6a3 3 0 1 1 6 0v1h1.5a2 2 0 0 1 1.9 1.4l1.5 9A2.5 2.5 0 0 1 17.4 20H6.6a2.5 2.5 0 0 1-2.5-2.6l1.5-9A2 2 0 0 1 7.5 7H9V6zm2 1h2V6a1 1 0 1 0-2 0v1z" />
            </svg>
          </div>
          <div>
            <span className="kpi-title">CARGA MÁXIMA</span>
            <strong className="kpi-value">{cargaMaxima} kg</strong>
            <span className="kpi-sub">Recorde no exercício</span>
          </div>
        </div>

        <div className="kpi-box">
          <div className="kpi-icon-box esmeralda">
            {/* Halter */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" />
            </svg>
          </div>
          <div>
            <span className="kpi-title">TOTAL REPETIÇÕES</span>
            <strong className="kpi-value">{totalReps} reps</strong>
            <span className="kpi-sub">Volume: {exercicioAtual.series.length} séries</span>
          </div>
        </div>

        <div className="kpi-box">
          <div className="kpi-icon-box folha">
            {/* Força / Volume */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20V10M18 20V4M6 20v-4" />
            </svg>
          </div>
          <div>
            <span className="kpi-title">VOLUME TOTAL</span>
            <strong className="kpi-value">{volumeTotal.toLocaleString("pt-BR")} kg</strong>
            <span className="kpi-sub">Massa total movimentada</span>
          </div>
        </div>

        <div className="kpi-box">
          <div className="kpi-icon-box nutri">
            {/* Maçã + Folha (Nutrição) */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M15.5 3.5c-1.4.2-2.6 1.2-3 2.5 1.4-.1 2.7-1 3-2.5zM16.8 7.5c-1.8 0-2.9 1-3.8 1s-2-1-3.8-1C6.2 7.5 4 10 4 13.5 4 17.6 6.8 21 9.5 21c1.2 0 1.8-.7 2.5-.7s1.3.7 2.5.7c2.7 0 5.5-3.4 5.5-7.5 0-3.5-2.2-6-3.2-6z" />
            </svg>
          </div>
          <div>
            <span className="kpi-title">META NUTRICIONAL</span>
            <strong className="kpi-value">{Math.round(deficit).toLocaleString("pt-BR")} kcal</strong>
            <span className="kpi-sub">Déficit Calórico (-300 kcal)</span>
          </div>
        </div>
      </div>

      {/* Área do Gráfico */}
      <div className="chart-container">
        <Line data={dadosGrafico} options={opcoesGrafico} />
      </div>
    </section>
  );
}
