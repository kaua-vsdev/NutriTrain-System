# ⚡ NutriTrain System

Sistema em desenvolvimento voltado para o meio fitness, projetado para integrar cálculos metabólicos essenciais (TMB, TDEE, IMC, Déficit e Superávit Calórico), além de funcionalidades para acompanhamento de treinos e evolução do usuário.

---

## 📂 Arquitetura e Partes do Código

O projeto está dividido em pacotes e classes organizadas para garantir a separação de responsabilidades:

* **`Calculos TMB` (Taxa Metabólica Basal):** 
  Calcula a quantidade mínima de energia (em calorias) que o organismo precisa em repouso absoluto para manter as funções vitais funcionando.
* **`Calculos TDEE` (Gasto Energético Diário Total):** 
  Mede a quantidade total de calorias que o corpo queima ao longo de um dia (24 horas), considerando o fator de atividade física do usuário.
* **`Login`:** 
  Módulo responsável por receber, validar e processar o cadastro inicial com os dados biométricos do usuário.
* **`Dados`:** 
  Armazena e formata os dados informados pelo usuário, permitindo consultas rápidas quando necessário.
* **`MainUsuario`:** 
  Interface de controle principal (CLI). Após o login, exibe um menu interativo onde o usuário pode navegar entre as opções de visualização de métricas, dados cadastrais e simulações de metas nutricionais.

  # React + Vite

Este modelo fornece uma configuração mínima para utilizar React com Vite, incluindo HMR (atualização automática durante o desenvolvimento) e algumas regras do Oxlint.

Atualmente, existem dois plugins oficiais disponíveis:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) utiliza o [Oxc](https://oxc.rs).
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) utiliza o [SWC](https://swc.rs/).

## React Compiler

O React Compiler não está habilitado neste modelo devido ao impacto que pode causar no desempenho durante o desenvolvimento e a compilação (build).

Para adicioná-lo, consulte esta [documentação oficial](https://react.dev/learn/react-compiler/installation).

## Expandindo a configuração do Oxlint

Se você estiver desenvolvendo uma aplicação para produção, recomendamos utilizar TypeScript com regras de análise de código (lint) que considerem os tipos habilitadas.

Consulte o [modelo TS](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) para obter informações sobre como integrar TypeScript e as regras do Oxlint relacionadas ao TypeScript em seu projeto.

---

## 🚀 Tecnologias Utilizadas
* **Linguagem:** Java (JDK padrão / POO)
* **Controle de Versão:** Git e GitHub
* **Biblioteca:** React + vite

---
Desenvolvido por **Kauã da Silva Santos**.