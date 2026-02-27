import { useMemo, useState } from "react";
import "./App.css";

import { CARS } from "./data/cars";
import { getAffordableCars } from "./utils/filterCars";

function FieldRange({ label, value, onChange }) {
  return (
    <div className="field">
      <label>{label}</label>
      <input type="range" min="0" max="10" value={value} onChange={onChange} />
      <span className="value">{value}</span>
    </div>
  );
}

function formatBRL(n) {
  if (!Number.isFinite(n)) return "—";
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function App() {
  const [step, setStep] = useState(1);

  const [prefs, setPrefs] = useState({
    comfort: 6,
    economy: 7,
    maintenance: 7,
    performance: 5,
    maxPrice: 80000,
  });

  const [filters, setFilters] = useState({
    condition: "any", // any | new | semi | used
    minYear: 2008,
    maxYear: 2025,
    limit: 30,
  });

  function setPref(key) {
    return (e) => setPrefs((p) => ({ ...p, [key]: e.target.value }));
  }

  function setFilter(key) {
    return (e) => setFilters((f) => ({ ...f, [key]: e.target.value }));
  }

  const options = useMemo(() => {
    return getAffordableCars(CARS, {
      budget: Number(prefs.maxPrice),
      minYear: Number(filters.minYear),
      maxYear: Number(filters.maxYear),
      condition: filters.condition,
      limit: Number(filters.limit),
    });
  }, [prefs.maxPrice, filters.condition, filters.minYear, filters.maxYear, filters.limit]);

  const best = options[0];

  return (
    <div className="page">
      <header className="hero">
        <div className="logo">🚗</div>
        <div>
          <h1>CarMatch</h1>
          <p>Questionário → Filtros → Resultado (opções dentro do seu orçamento).</p>
        </div>

        <div className="stepper">
          <span className={`step ${step === 1 ? "active" : ""}`}>1</span>
          <span className="stepLine" />
          <span className={`step ${step === 2 ? "active" : ""}`}>2</span>
          <span className="stepLine" />
          <span className={`step ${step === 3 ? "active" : ""}`}>3</span>
        </div>
      </header>

      {/* ===================== STEP 1 ===================== */}
      {step === 1 && (
        <section className="panel">
          <div className="panelTitle">
            <h2>Questionário</h2>
            <span className="chip">Defina o que você prioriza</span>
          </div>

          <div className="prefsGrid">
            <FieldRange label="Conforto" value={prefs.comfort} onChange={setPref("comfort")} />
            <FieldRange label="Economia" value={prefs.economy} onChange={setPref("economy")} />
            <FieldRange label="Manutenção" value={prefs.maintenance} onChange={setPref("maintenance")} />
            <FieldRange label="Desempenho" value={prefs.performance} onChange={setPref("performance")} />

            <div className="field budget">
              <label>Orçamento Máx (R$)</label>
              <input type="number" min="0" value={prefs.maxPrice} onChange={setPref("maxPrice")} />
            </div>
          </div>

          <div className="actions">
            <div />
            <button className="primary" onClick={() => setStep(2)}>
              Avançar →
            </button>
          </div>
        </section>
      )}

      {/* ===================== STEP 2 ===================== */}
      {step === 2 && (
        <section className="panel">
          <div className="panelTitle">
            <h2>Filtros</h2>
            <span className="chip">Refine as opções (2008–2025)</span>
          </div>

          <div className="filtersGrid">
            <div className="field">
              <label>Condição</label>
              <select value={filters.condition} onChange={setFilter("condition")}>
                <option value="any">Qualquer</option>
                <option value="new">Novo</option>
                <option value="semi">Seminovo</option>
                <option value="used">Usado</option>
              </select>
            </div>

            <div className="field">
              <label>Ano mínimo</label>
              <input type="number" min="2008" max="2025" value={filters.minYear} onChange={setFilter("minYear")} />
            </div>

            <div className="field">
              <label>Ano máximo</label>
              <input type="number" min="2008" max="2025" value={filters.maxYear} onChange={setFilter("maxYear")} />
            </div>

            <div className="field">
              <label>Quantidade de resultados</label>
              <input type="number" min="5" max="100" value={filters.limit} onChange={setFilter("limit")} />
            </div>
          </div>

          <div className="muted" style={{ marginTop: 10 }}>
            Orçamento atual: <b>{formatBRL(Number(prefs.maxPrice))}</b> · Resultados encontrados:{" "}
            <b>{options.length}</b>
          </div>

          <div className="actions">
            <button onClick={() => setStep(1)}>← Voltar</button>
            <button className="primary" onClick={() => setStep(3)}>
              Ver Resultado →
            </button>
          </div>
        </section>
      )}

      {/* ===================== STEP 3 ===================== */}
      {step === 3 && (
        <section className="panel">
          <div className="panelTitle">
            <h2>Resultado</h2>
            {best ? (
              <span className="chip">Mais barato: {best.title} ({formatBRL(best.price)})</span>
            ) : (
              <span className="chip">Nenhum carro encontrado</span>
            )}
          </div>

          {options.length === 0 ? (
            <div className="alert">
              Não achei opções dentro do orçamento. Aumente o orçamento ou mude filtros (ano/condição).
            </div>
          ) : (
            <div className="rankGrid">
              {options.map((o) => (
                <div
  className={`rankCard ${best?.id === o.id ? "bestCard" : ""}`}
  key={`${o.id}-${o.year}-${o.condition}`}
>
                  <div className="rankTop">
                    <strong>{o.title}</strong>
                    <span className="badge">{o.condition.toUpperCase()}</span>
                  </div>

                  <p className="muted">
                    {o.segment} · {o.body} · {o.fuel}
                  </p>

                  <div className="rankBottom">
                    <div>
                      <span className="kpiLabel">Preço</span>
                      <div className="big">{formatBRL(o.price)}</div>
                    </div>

                    <div>
                      <span className="kpiLabel">Orçamento</span>
                      <div className="big">{formatBRL(Number(prefs.maxPrice))}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="actions">
            <button onClick={() => setStep(2)}>← Ajustar Filtros</button>
            <button className="primary" onClick={() => setStep(1)}>
              Refazer Questionário ↺
            </button>
          </div>
        </section>
      )}

      <footer className="footer">
        <span className="muted">
          Preços são estimativas com base em depreciação. Ajuste os preços base no arquivo <b>src/data/cars.js</b>.
        </span>
      </footer>
    </div>
  );
}