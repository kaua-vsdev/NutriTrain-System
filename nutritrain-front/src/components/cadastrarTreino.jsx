import { useState } from "react";

export default function CadastrarTreino({ onSalvarTreino }) {
  const [tipo, setTipo] = useState("");
  const [exercicios, setExercicios] = useState([
    { nome: "", series: [{ peso: "", reps: "" }] },
  ]);
  const [erro, setErro] = useState("");

  function atualizarNomeExercicio(exIndex, valor) {
    setExercicios((lista) =>
      lista.map((ex, i) => (i === exIndex ? { ...ex, nome: valor } : ex))
    );
  }

  function atualizarSerie(exIndex, serieIndex, campo, valor) {
    setExercicios((lista) =>
      lista.map((ex, i) => {
        if (i !== exIndex) return ex;
        return {
          ...ex,
          series: ex.series.map((serie, j) =>
            j === serieIndex ? { ...serie, [campo]: valor } : serie
          ),
        };
      })
    );
  }

  function adicionarSerie(exIndex) {
    setExercicios((lista) =>
      lista.map((ex, i) =>
        i === exIndex
          ? { ...ex, series: [...ex.series, { peso: "", reps: "" }] }
          : ex
      )
    );
  }

  function removerSerie(exIndex, serieIndex) {
    setExercicios((lista) =>
      lista.map((ex, i) => {
        if (i !== exIndex || ex.series.length <= 1) return ex;
        return {
          ...ex,
          series: ex.series.filter((_, j) => j !== serieIndex),
        };
      })
    );
  }

  function adicionarExercicio() {
    setExercicios((lista) => [
      ...lista,
      { nome: "", series: [{ peso: "", reps: "" }] },
    ]);
  }

  function removerExercicio(exIndex) {
    if (exercicios.length <= 1) return;
    setExercicios((lista) => lista.filter((_, i) => i !== exIndex));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!tipo.trim()) {
      return setErro("Digite o tipo de treino (ex: Treino de Costas).");
    }

    const exerciciosFormatados = [];

    for (let i = 0; i < exercicios.length; i++) {
      const ex = exercicios[i];
      if (!ex.nome.trim()) {
        return setErro(`Informe o nome do exercício #${i + 1}.`);
      }

      const seriesFormatadas = [];
      for (let j = 0; j < ex.series.length; j++) {
        const pesoNum = Number(ex.series[j].peso);
        const repsNum = Number(ex.series[j].reps);

        if (ex.series[j].peso === "" || pesoNum < 0 || !repsNum || repsNum <= 0) {
          return setErro(
            `Preencha peso e repetições válidos na ${j + 1}ª série de "${ex.nome}".`
          );
        }

        seriesFormatadas.push({ peso: pesoNum, reps: repsNum });
      }

      exerciciosFormatados.push({
        nome: ex.nome.trim(),
        series: seriesFormatadas,
      });
    }

    setErro("");

    const novoTreino = {
      tipo: tipo.trim(),
      data: new Date().toLocaleDateString("pt-BR"),
      exercicios: exerciciosFormatados,
    };

    onSalvarTreino(novoTreino);
  }

  return (
    <section className="tab-content-box">
      <div className="section-header">
        <h2>REGISTRAR NOVO TREINO</h2>
        <span className="date-chip">
          📅 {new Date().toLocaleDateString("pt-BR")}
        </span>
      </div>
      <p className="subtitulo">
        Adicione os exercícios, cargas e repetições direto pelo app para atualizar o gráfico na hora.
      </p>

      {erro && <div className="alerta-erro">{erro}</div>}

      <form onSubmit={handleSubmit} className="form-cadastro">
        <div className="campo">
          <label htmlFor="tipo-treino">Tipo de Treino</label>
          <input
            id="tipo-treino"
            type="text"
            placeholder="Ex: Treino de Costas, Peito e Tríceps, Full Body..."
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
          />
        </div>

        {exercicios.map((ex, exIndex) => (
          <div key={exIndex} className="exercicio-builder-card">
            <div className="exercicio-builder-header">
              <strong>Exercício #{exIndex + 1}</strong>
              {exercicios.length > 1 && (
                <button
                  type="button"
                  className="btn-remove-sm"
                  onClick={() => removerExercicio(exIndex)}
                >
                  Remover exercício
                </button>
              )}
            </div>

            <div className="campo">
              <label>Nome do exercício</label>
              <input
                type="text"
                placeholder="Ex: Remada Curvada com Barra"
                value={ex.nome}
                onChange={(e) => atualizarNomeExercicio(exIndex, e.target.value)}
              />
            </div>

            <div className="series-list">
              {ex.series.map((serie, serieIndex) => (
                <div key={serieIndex} className="serie-row">
                  <span className="serie-tag">{serieIndex + 1}ª Série</span>

                  <div className="campo">
                    <label>Peso (kg)</label>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      placeholder="Ex: 60"
                      value={serie.peso}
                      onChange={(e) =>
                        atualizarSerie(exIndex, serieIndex, "peso", e.target.value)
                      }
                    />
                  </div>

                  <div className="campo">
                    <label>Repetições</label>
                    <input
                      type="number"
                      min="1"
                      placeholder="Ex: 10"
                      value={serie.reps}
                      onChange={(e) =>
                        atualizarSerie(exIndex, serieIndex, "reps", e.target.value)
                      }
                    />
                  </div>

                  {ex.series.length > 1 && (
                    <button
                      type="button"
                      className="btn-remove-icon"
                      title="Remover série"
                      onClick={() => removerSerie(exIndex, serieIndex)}
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              className="btn-add-outline"
              onClick={() => adicionarSerie(exIndex)}
            >
              + Adicionar série
            </button>
          </div>
        ))}

        <div className="acoes-form-treino">
          <button
            type="button"
            className="btn-add-outline"
            onClick={adicionarExercicio}
          >
            + Adicionar outro exercício
          </button>

          <button type="submit" className="btn-primario-sm">
            Salvar treino e ver gráfico ⚡
          </button>
        </div>
      </form>
    </section>
  );
}
