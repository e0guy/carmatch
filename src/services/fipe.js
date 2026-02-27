// src/utils/fipe.js
const BASE = "https://parallelum.com.br/fipe/api/v1";

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function getMarcaId(tipo, marcaNome) {
  const marcas = await fetchJson(`${BASE}/${tipo}/marcas`);
  const found = marcas.find((m) =>
    m.nome.toLowerCase().includes(marcaNome.toLowerCase())
  );
  return found?.codigo ?? null;
}

async function getModeloId(tipo, marcaId, modeloTexto) {
  const data = await fetchJson(`${BASE}/${tipo}/marcas/${marcaId}/modelos`);
  const modelos = data.modelos || [];

  const texto = modeloTexto.toLowerCase();

  let found = modelos.find((m) => m.nome.toLowerCase().includes(texto));
  if (!found && modelos.length) found = modelos[0];

  return found?.codigo ?? null;
}

async function getAnoCodigo(tipo, marcaId, modeloId, ano) {
  const anos = await fetchJson(
    `${BASE}/${tipo}/marcas/${marcaId}/modelos/${modeloId}/anos`
  );

  const found = anos.find((a) => String(a.codigo).startsWith(String(ano)));
  return (found?.codigo ?? anos?.[0]?.codigo) ?? null;
}

async function getValor(tipo, marcaId, modeloId, ano) {
  const anoCodigo = await getAnoCodigo(tipo, marcaId, modeloId, ano);
  if (!anoCodigo) return "Não encontrado";

  const data = await fetchJson(
    `${BASE}/${tipo}/marcas/${marcaId}/modelos/${modeloId}/anos/${anoCodigo}`
  );

  return data?.Valor ?? "Não encontrado";
}

// anos: { novo: 2025, seminovo: 2022, usado: 2018 }
export async function fetchFipePrices({
  tipo = "carros",
  marca,
  modelo,
  anos,
}) {
  try {
    const marcaId = await getMarcaId(tipo, marca);
    if (!marcaId) throw new Error("Marca não encontrada");

    const modeloId = await getModeloId(tipo, marcaId, modelo);
    if (!modeloId) throw new Error("Modelo não encontrado");

    const [novo, seminovo, usado] = await Promise.all([
      getValor(tipo, marcaId, modeloId, anos.novo),
      getValor(tipo, marcaId, modeloId, anos.seminovo),
      getValor(tipo, marcaId, modeloId, anos.usado),
    ]);

    return { novo, seminovo, usado };
  } catch (e) {
    console.error("FIPE falhou:", e.message);
    return { novo: "Não encontrado", seminovo: "Não encontrado", usado: "Não encontrado" };
  }
}