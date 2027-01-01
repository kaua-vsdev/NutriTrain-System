import { useState } from "react";
import { NIVEIS_ATIVIDADE } from "../utils/calculos";

export default function CadastroUsuario({ onCadastrar }) {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [sexo, setSexo] = useState("M");
  const [atividade, setAtividade] = useState(3);
  const [erro, setErro] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const idadeNum = Number(idade);
    const pesoNum = Number(peso);
    const alturaNum = Number(altura);

    if (!nome.trim()) {
      return setErro("Digite seu nome para continuar.");
    }
    if (!idadeNum || idadeNum < 16) {
      return setErro("Idade para cadastro não permitida, necessário ter 16 anos ou mais.");
    }
    if (!pesoNum || pesoNum <= 10) {
      return setErro("Peso inválido. Informe um valor maior que 10 kg.");
    }
    if (!alturaNum || alturaNum <= 50) {
      return setErro("Altura inválida. Informe sua altura em centímetros (ex: 175).");
    }

    setErro("");

    onCadastrar({
      nome: nome.trim(),
      idade: idadeNum,
      peso: pesoNum,
      altura: alturaNum,
      sexo,
      atividade: Number(atividade),
    });
  }

  return (
    <div className="cadastro-shell">
      <div className="cadastro-card">
        <div className="brand cadastro-brand">
          <svg
            className="logo-raio"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="gradRaioCadastro" x1="10" y1="44" x2="40" y2="5" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7e22ce" />
                <stop offset="55%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#e879f9" />
              </linearGradient>
            </defs>
            <path
              d="M40 5L35 22L25 19L30 27L20 29L23 36L10 44L16 35L11 33L20 22L14 18L40 5Z"
              fill="url(#gradRaioCadastro)"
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

        <h1 className="cadastro-titulo">Cadastro do Atleta</h1>
        <p className="subtitulo">
          Informe seus dados biométricos para liberar o painel de TMB, TDEE e evolução de treinos.
        </p>

        {erro && <div className="alerta-erro">{erro}</div>}

        <form onSubmit={handleSubmit} className="form-cadastro">
          <div className="campo">
            <label htmlFor="nome">Nome</label>
            <input
              id="nome"
              type="text"
              placeholder="Seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          </div>

          <div className="linha-campos">
            <div className="campo">
              <label htmlFor="idade">Idade</label>
              <input
                id="idade"
                type="number"
                placeholder="Ex: 20"
                value={idade}
                onChange={(e) => setIdade(e.target.value)}
              />
            </div>

            <div className="campo">
              <label htmlFor="peso">Peso (kg)</label>
              <input
                id="peso"
                type="number"
                step="0.1"
                placeholder="Ex: 72.5"
                value={peso}
                onChange={(e) => setPeso(e.target.value)}
              />
            </div>

            <div className="campo">
              <label htmlFor="altura">Altura (cm)</label>
              <input
                id="altura"
                type="number"
                placeholder="Ex: 178"
                value={altura}
                onChange={(e) => setAltura(e.target.value)}
              />
            </div>
          </div>

          <div className="campo">
            <label>Sexo</label>
            <div className="grupo-sexo">
              <button
                type="button"
                className={sexo === "M" ? "btn-opcao ativo royal" : "btn-opcao"}
                onClick={() => setSexo("M")}
              >
                Masculino (M)
              </button>
              <button
                type="button"
                className={sexo === "F" ? "btn-opcao ativo esmeralda" : "btn-opcao"}
                onClick={() => setSexo("F")}
              >
                Feminino (F)
              </button>
            </div>
          </div>

          <div className="campo">
            <label htmlFor="atividade">Nível de atividade física</label>
            <select
              id="atividade"
              value={atividade}
              onChange={(e) => setAtividade(Number(e.target.value))}
            >
              {NIVEIS_ATIVIDADE.map((nivel) => (
                <option key={nivel.valor} value={nivel.valor}>
                  {nivel.valor} - {nivel.titulo} ({nivel.descricao})
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn-primario">
            Acessar Painel NutriTrain ⚡
          </button>
        </form>
      </div>
    </div>
  );
}
