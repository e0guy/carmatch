// src/utils/filter.js

export function filterCarsByAnswers(answers, cars) {
  if (!answers) return cars;

  return cars.filter((car) => {
    // orçamento: não mostrar carro MUITO acima do orçamento
    // (regra simples: baixo não vê alto; medio vê baixo/medio; alto vê todos)
    const budget = answers.orcamento;
    if (budget === "baixo" && car.faixa === "alto") return false;

    // câmbio obrigatório
    if (answers.cambio === "sim" && !car.cambioAuto) return false;

    // SUV obrigatório
    if (answers.altura === "sim" && !car.alto) return false;

    // pessoas (se marcou 5+, tem que suportar 5+)
    if (answers.pessoas === "5+" && !car.pessoas.includes("5+")) return false;

    return true;
  });
}