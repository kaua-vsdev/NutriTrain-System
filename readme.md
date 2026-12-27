# ⚡ NutriTrain System

Sistema em desenvolvimento voltado para o meio fitness, projetado para integrar cálculos metabólicos essenciais (TMB, TDEE, IMC, Déficit e Superávit Calórico), acompanhamento de treinos e visualização gráfica da evolução de cargas do usuário.

O projeto nasceu em **Java (Orientação a Objetos)** no terminal e está evoluindo para uma aplicação **Full-Stack** com interface web interativa em **React + Chart.js**.

---

## 🛠️ Tecnologias Utilizadas

* **Back-end / Lógica Core:** Java (POO, encapsulamento, vetores e listas)
* **Front-end:** React, Vite, JavaScript (ES6+), CSS3
* **Visualização de Dados:** Chart.js (`react-chartjs-2`)

---

## 📂 Arquitetura e Partes do Código

O projeto está organizado em duas frentes para garantir a separação de responsabilidades:

### ☕ Core em Java (Back-end / CLI)

* **`Calculos TMB` (Taxa Metabólica Basal):**
  Calcula a quantidade mínima de energia (em calorias) que o organismo precisa em repouso absoluto para manter as funções vitais funcionando.
* **`Calculos TDEE` (Gasto Energético Diário Total):**
  Mede a quantidade total de calorias que o corpo queima ao longo de um dia (24 horas), considerando o fator de atividade física do usuário.
* **`Login`:**
  Módulo responsável por receber, validar e processar o cadastro inicial com os dados biométricos do usuário.
* **`Dados`:**
  Armazena e formata os dados informados pelo usuário, permitindo consultas rápidas quando necessário.
* **`Treinos`:**
  Módulo voltado ao registro de treinos, exercícios, séries, repetições e cargas utilizadas.
* **`MainUsuario`:**
  Interface de controle principal (CLI). Após o login, exibe um menu interativo onde o usuário pode navegar entre as opções de visualização de métricas, dados cadastrais e simulações de metas nutricionais.

### ⚛️ Interface Web em React (`nutritrain-front`)

Camada visual construída com **React + Vite** para transformar os registros de treino em gráficos dinâmicos:

* **Painel de Gráficos Interativos (`src/App.jsx`):**
  * Seletor de exercícios (dropdown) para alternar entre os exercícios realizados no treino.
  * Filtro por métrica com atualização dinâmica do gráfico de linhas: **Peso (kg)**, **Repetições** e **Volume Total (Peso × Reps)**.
  * Tooltip detalhado exibindo carga, repetições e volume de cada série ao passar o mouse.
* **Estrutura de Dados (`src/data/dadosTreino.js`):**
  Dados simulados de treino (data, tipo de treino, exercícios e séries) utilizados no MVP do front-end enquanto a API Java está em desenvolvimento.
* **Estilização (`src/App.css`):**
  Layout responsivo em formato de dashboard focado em leitura limpa dos dados.

---

## 🚀 Como Executar

### 1. Front-end (React + Vite)

Pré-requisito: ter o **Node.js** instalado na máquina.

```bash
# Acesse a pasta do front-end
cd nutritrain-front

# Instale as dependências (React, Chart.js e react-chartjs-2)
npm install

# Inicie o servidor local de desenvolvimento
npm run dev
