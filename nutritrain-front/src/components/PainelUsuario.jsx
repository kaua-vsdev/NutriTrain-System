import { useState, useEffect } from "react";
import { calcularTMB, calcularTDEE, NIVEIS_ATIVIDADE } from "../utils/calculos";
import GraficoTreino from "./GraficoTreino";
import CadastrarTreino from "./CadastrarTreino";

export default function PainelUsuario({ usuario, onSair }) {
  const [abaAtiva, setAbaAtiva] = useState("treinos");
  const [modoTreino, setModoTreino] = useState("grafico");
  const [treino, setTreino] = useState(() => {
    try {
      const salvo = localStorage.getItem("nutritrain_treino");
      return salvo ? JSON.parse(salvo) : null;
    } catch {
      return null;
    }
  });
  const [indiceExercicio, setIndiceExercicio] = useState(0);

  const tmb = calcularTMB(usuario.peso, usuario.altura, usuario.idade, usuario.sexo);
  const tdee = calcularTDEE(
    usuario.peso,
    usuario.altura,
    usuario.idade,
    usuario.sexo,
    usuario.atividade
  );
  const deficit = tdee - 300;
  const superavit = tdee + 200;

  const nivelInfo = NIVEIS_ATIVIDADE.find((n) => n.valor === usuario.atividade);

  async function carregarTreinoDoJava() {
    try {
      const resposta = await fetch(`/treino.json?t=${Date.now()}`);
      if (!resposta.ok) return;

      const dados = await resposta.json();
      if (dados.exercicios && dados.exercicios.length > 0) {
        setTreino(dados);
        setIndiceExercicio(0);
        setModoTreino("grafico");
      }
    } catch (erro) {
      console.log("Arquivo treino.json ainda não foi gerado pelo Java.");
    }
  }

  function salvarTreinoPeloApp(novoTreino) {
    setTreino(novoTreino);
    setIndiceExercicio(0);
    localStorage.setItem("nutritrain_treino", JSON.stringify(novoTreino));
    setModoTreino("grafico");
  }

  useEffect(() => {
    if (!treino) {
      carregarTreinoDoJava();
    }
  }, []);

  const proximoExercicio =
    treino && treino.exercicios.length > 1
      ? treino.exercicios[(indiceExercicio + 1) % treino.exercicios.length].nome
      : treino && treino.exercicios.length === 1
      ? treino.exercicios[0].nome
      : "Nenhum treino registrado";

  const formatarKcal = (valor) => Math.round(valor).toLocaleString("pt-BR");

  return (
    <div className="dashboard-shell">
      <div className="dashboard-window">
        <header className="top-bar">
          <div className="brand">
            <svg
              className="logo-raio"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Logo NutriTrain"
            >
              <defs>
                <linearGradient id="gradRaioRoxo" x1="10" y1="44" x2="40" y2="5" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7e22ce" />
                  <stop offset="55%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#e879f9" />
                </linearGradient>
              </defs>
              <path
                d="M40 5L35 22L25 19L30 27L20 29L23 36L10 44L16 35L11 33L20 22L14 18L40 5Z"
                fill="url(#gradRaioRoxo)"
                stroke="#f0abfc"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </svg>
            <div className="brand-text">
              <span className="brand-title">NUTRITRAIN</span>
              <span className="brand-subtitle">BIO-PERFORMANCE SYSTEM</span>
            </div>
          </div>

          <div className="athlete-pill">
            <span>ATLETA: <strong>{usuario.nome.toUpperCase()}</strong></span>
            <span className="dot">•</span>
            <span>{usuario.peso} kg</span>
            <span className="dot">•</span>
            <span>{usuario.altura} cm</span>
            <span className="dot">•</span>
            <span>TMB: {formatarKcal(tmb)} kcal</span>
            <span className="dot">•</span>
            <span>TDEE: {formatarKcal(tdee)} kcal</span>
          </div>

          <div className="top-actions">
            <span className="mode-badge">MODO: HIPERTROFIA • DÉFICIT CALÓRICO</span>
            <button className="btn-sync" onClick={carregarTreinoDoJava}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                <polyline points="21 3 21 9 15 9" />
              </svg>
              IMPORTAR DO JAVA
            </button>
          </div>
        </header>

        <nav className="nav-tabs">
          <button
            className={`nav-tab ${abaAtiva === "tmb" ? "ativo" : ""}`}
            onClick={() => setAbaAtiva("tmb")}
          >
            <span className="tab-icon fogo">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2c.5 3.5-2 5.5-2 8.5 0 1.4 1.1 2.5 2.5 2.5s2.5-1.1 2.5-2.5c0-.9-.4-1.8-1-2.5 2.5 1.2 4 3.8 4 6.5a6 6 0 1 1-12 0c0-3.2 2.2-6 6-12.5z" />
              </svg>
            </span>
            <div className="tab-labels">
              <strong>1. VERIFICAR TMB</strong>
              <small>{formatarKcal(tmb)} kcal</small>
            </div>
          </button>

          <button
            className={`nav-tab ${abaAtiva === "dados" ? "ativo" : ""}`}
            onClick={() => setAbaAtiva("dados")}
          >
            <span className="tab-icon esmeralda">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
              </svg>
            </span>
            <div className="tab-labels">
              <strong>2. DADOS DO USUÁRIO</strong>
              <small>{usuario.idade} anos • {usuario.sexo}</small>
            </div>
          </button>

          <button
            className={`nav-tab ${abaAtiva === "tdee" ? "ativo" : ""}`}
            onClick={() => setAbaAtiva("tdee")}
          >
            <span className="tab-icon raio-amarelo">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </span>
            <div className="tab-labels">
              <strong>3. TDEE & METAS</strong>
              <small>{formatarKcal(tdee)} kcal • Déficit: {formatarKcal(deficit)} kcal</small>
            </div>
          </button>

          <button
            className={`nav-tab ${abaAtiva === "treinos" ? "ativo" : ""}`}
            onClick={() => setAbaAtiva("treinos")}
          >
            <span className="tab-icon royal">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
                <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" />
              </svg>
            </span>
            <div className="tab-labels">
              <strong>4. TREINOS & EVOLUÇÃO</strong>
              <small>{treino ? treino.tipo : "Registrar ou ver gráfico"}</small>
            </div>
          </button>

          <button className="nav-tab sair" onClick={onSair}>
            <span className="tab-icon vermelho">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </span>
            <div className="tab-labels">
              <strong>5. SAIR</strong>
              <small>Trocar atleta</small>
            </div>
          </button>
        </nav>

        <main className="main-panel">
          {abaAtiva === "tmb" && (
            <section className="tab-content-box">
              <div className="section-header">
                <h2>TAXA DE METABOLISMO BASAL (TMB)</h2>
                <span className="date-chip">FÓRMULA MIFFLIN-ST JEOR</span>
              </div>
              <p className="subtitulo">
                Energia mínima que seu organismo consome em repouso absoluto durante 24 horas.
              </p>

              <div className="kpi-grid">
                <div className="kpi-box destaque-esmeralda">
                  <div className="kpi-icon-box esmeralda">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2c.5 3.5-2 5.5-2 8.5 0 1.4 1.1 2.5 2.5 2.5s2.5-1.1 2.5-2.5c0-.9-.4-1.8-1-2.5 2.5 1.2 4 3.8 4 6.5a6 6 0 1 1-12 0c0-3.2 2.2-6 6-12.5z" />
                    </svg>
                  </div>
                  <div>
                    <span className="kpi-title">SUA TMB ATUAL</span>
                    <strong className="kpi-value">{formatarKcal(tmb)} kcal/dia</strong>
                    <span className="kpi-sub">Valor exato: {tmb.toFixed(2)} kcal</span>
                  </div>
                </div>

                <div className="kpi-box">
                  <div className="kpi-icon-box royal">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M12 3v18M5 10l7-7 7 7" />
                    </svg>
                  </div>
                  <div>
                    <span className="kpi-title">BASE BIOMÉTRICA</span>
                    <strong className="kpi-value">{usuario.peso} kg • {usuario.altura} cm</strong>
                    <span className="kpi-sub">{usuario.idade} anos ({usuario.sexo === "M" ? "Masculino" : "Feminino"})</span>
                  </div>
                </div>
              </div>
            </section>
          )}

          {abaAtiva === "dados" && (
            <section className="tab-content-box">
              <div className="section-header">
                <h2>PERFIL BIOMÉTRICO DO ATLETA</h2>
                <span className="date-chip">CADASTRO ATIVO</span>
              </div>
              <div className="kpi-grid grid-3">
                <div className="kpi-box">
                  <div>
                    <span className="kpi-title">NOME</span>
                    <strong className="kpi-value">{usuario.nome}</strong>
                  </div>
                </div>
                <div className="kpi-box">
                  <div>
                    <span className="kpi-title">IDADE</span>
                    <strong className="kpi-value">{usuario.idade} anos</strong>
                  </div>
                </div>
                <div className="kpi-box">
                  <div>
                    <span className="kpi-title">SEXO</span>
                    <strong className="kpi-value">
                      {usuario.sexo === "M" ? "Masculino" : "Feminino"}
                    </strong>
                  </div>
                </div>
                <div className="kpi-box">
                  <div>
                    <span className="kpi-title">PESO CORPORAL</span>
                    <strong className="kpi-value royal-txt">{usuario.peso} kg</strong>
                  </div>
                </div>
                <div className="kpi-box">
                  <div>
                    <span className="kpi-title">ALTURA</span>
                    <strong className="kpi-value royal-txt">{usuario.altura} cm</strong>
                  </div>
                </div>
                <div className="kpi-box">
                  <div>
                    <span className="kpi-title">NÍVEL DE ATIVIDADE ({usuario.atividade})</span>
                    <strong className="kpi-value esmeralda-txt">
                      {nivelInfo ? nivelInfo.titulo : usuario.atividade}
                    </strong>
                    <span className="kpi-sub">{nivelInfo?.descricao}</span>
                  </div>
                </div>
              </div>
            </section>
          )}

          {abaAtiva === "tdee" && (
            <section className="tab-content-box">
              <div className="section-header">
                <h2>GASTO ENERGÉTICO DIÁRIO TOTAL (TDEE) & METAS</h2>
                <span className="date-chip">FATOR × {nivelInfo?.fator}</span>
              </div>
              <p className="subtitulo">
                Metas calóricas calculadas a partir da sua rotina ({nivelInfo?.titulo}).
              </p>

              <div className="kpi-grid grid-3">
                <div className="kpi-box">
                  <div className="kpi-icon-box royal">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
                      <polyline points="17 18 23 18 23 12" />
                    </svg>
                  </div>
                  <div>
                    <span className="kpi-title">DÉFICIT CALÓRICO (-300)</span>
                    <strong className="kpi-value royal-txt">{formatarKcal(deficit)} kcal</strong>
                    <span className="kpi-sub">Definição / perda de gordura</span>
                  </div>
                </div>

                <div className="kpi-box">
                  <div className="kpi-icon-box esmeralda">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                  </div>
                  <div>
                    <span className="kpi-title">MANUTENÇÃO (TDEE)</span>
                    <strong className="kpi-value esmeralda-txt">{formatarKcal(tdee)} kcal</strong>
                    <span className="kpi-sub">Equilíbrio energético diário</span>
                  </div>
                </div>

                <div className="kpi-box">
                  <div className="kpi-icon-box folha">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                      <polyline points="17 6 23 6 23 12" />
                    </svg>
                  </div>
                  <div>
                    <span className="kpi-title">SUPERÁVIT CALÓRICO (+200)</span>
                    <strong className="kpi-value folha-txt">{formatarKcal(superavit)} kcal</strong>
                    <span className="kpi-sub">Hipertrofia / ganho de massa</span>
                  </div>
                </div>
              </div>
            </section>
          )}

          {abaAtiva === "treinos" && (
            <div>
              <div className="subtabs-treino">
                <button
                  className={modoTreino === "grafico" ? "ativo" : ""}
                  onClick={() => setModoTreino("grafico")}
                >
                  📊 Ver Gráfico
                </button>
                <button
                  className={modoTreino === "novo" ? "ativo" : ""}
                  onClick={() => setModoTreino("novo")}
                >
                  ➕ Registrar Novo Treino
                </button>
              </div>

              {modoTreino === "novo" ? (
                <CadastrarTreino onSalvarTreino={salvarTreinoPeloApp} />
              ) : (
                <GraficoTreino
                  treino={treino}
                  onAtualizar={carregarTreinoDoJava}
                  deficit={deficit}
                  indiceExercicio={indiceExercicio}
                  setIndiceExercicio={setIndiceExercicio}
                />
              )}
            </div>
          )}
        </main>

        <footer className="footer-bar">
          <span>
            <strong className="accent-roxo">⚡</strong> METABOLISMO BASAL:{" "}
            <strong>{formatarKcal(tmb)} kcal/dia</strong>
          </span>
          <span className="sep">|</span>
          <span>
            <strong className="accent-fogo">🔥</strong> GASTO DIÁRIO (TDEE):{" "}
            <strong>{formatarKcal(tdee)} kcal/dia</strong>
          </span>
          <span className="sep">|</span>
          <span>
            <strong className="accent-esmeralda">🍏</strong> META:{" "}
            <strong>{formatarKcal(deficit)} kcal/dia (-300)</strong>
          </span>
          <span className="sep">|</span>
          <span>
            <strong className="accent-folha">💪</strong> PRÓXIMO EXERCÍCIO:{" "}
            <strong>{proximoExercicio}</strong>
          </span>
        </footer>
      </div>
    </div>
  );
}
