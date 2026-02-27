// src/data/questions.js

export const QUESTIONS = [
  {
    id: "orcamento",
    titulo: "Qual seu orçamento?",
    opcoes: [
      { value: "baixo", label: "Baixo" },
      { value: "medio", label: "Médio" },
      { value: "alto", label: "Alto" },
    ],
  },
  {
    id: "uso",
    titulo: "Onde você vai usar mais?",
    opcoes: [
      { value: "cidade", label: "Cidade" },
      { value: "estrada", label: "Estrada" },
      { value: "misto", label: "Um pouco dos dois" },
    ],
  },
  {
    id: "pessoas",
    titulo: "Vai andar com quantas pessoas normalmente?",
    opcoes: [
      { value: "1-2", label: "1–2" },
      { value: "3-4", label: "3–4" },
      { value: "5+", label: "5+" },
    ],
  },
  {
    id: "portaMalas",
    titulo: "Tamanho do porta-malas é importante?",
    opcoes: [
      { value: "pequeno", label: "Não ligo" },
      { value: "medio", label: "Médio" },
      { value: "grande", label: "Grande" },
    ],
  },
  {
    id: "prioridade",
    titulo: "O que você mais prioriza?",
    opcoes: [
      { value: "economia", label: "Economia" },
      { value: "conforto", label: "Conforto" },
      { value: "seguranca", label: "Segurança" },
      { value: "tecnologia", label: "Tecnologia" },
      { value: "desempenho", label: "Desempenho" },
    ],
  },
  {
    id: "cambio",
    titulo: "Câmbio automático é obrigatório?",
    opcoes: [
      { value: "sim", label: "Sim" },
      { value: "nao", label: "Não" },
      { value: "tantoFaz", label: "Tanto faz" },
    ],
  },
  {
    id: "altura",
    titulo: "Você prefere carro mais alto (SUV)?",
    opcoes: [
      { value: "sim", label: "Sim" },
      { value: "nao", label: "Não" },
      { value: "tantoFaz", label: "Tanto faz" },
    ],
  },
  {
    id: "manutencao",
    titulo: "Manutenção baixa é importante?",
    opcoes: [
      { value: "muito", label: "Muito importante" },
      { value: "medio", label: "Mais ou menos" },
      { value: "pouco", label: "Pouco importante" },
    ],
  },
];