import { useState } from "react";
import "./App.css";
import {
  countDoubleNumber,
  defaultData,
  flipDominoes,
  formatDomino,
  removeByTotal,
  removeDuplicateCombinations,
  resetData,
  sort,
  sortDesc,
} from "./utils/domino";

function App() {
  const [dominoes, setDominoes] = useState(resetData());
  const [removeTotalInput, setRemoveTotalInput] = useState("");
  const [removeError, setRemoveError] = useState("");
  const sourceText = `[${defaultData.map(formatDomino).join(",")}]`;

  const handleSortAsc = () => {
    setDominoes((currentDominoes) => sort(currentDominoes));
  };

  const handleSortDesc = () => {
    setDominoes((currentDominoes) => sortDesc(currentDominoes));
  };

  const handleFlip = () => {
    setDominoes((currentDominoes) => flipDominoes(currentDominoes));
  };

  const handleRemoveDup = () => {
    setDominoes((currentDominoes) => removeDuplicateCombinations(currentDominoes));
  };

  const handleRemove = () => {
    const total = Number(removeTotalInput);

    if (!Number.isInteger(total) || total < 0) {
      setRemoveError("Please input a valid non-negative integer.");
      return;
    }

    setRemoveError("");
    setDominoes((currentDominoes) => removeByTotal(currentDominoes, total));
  };

  const handleReset = () => {
    setRemoveError("");
    setRemoveTotalInput("");
    setDominoes(resetData());
  };

  return (
    <main className="app-shell">
      <section className="app-panel">
        <h1 className="app-title">Dominoes</h1>

        <article className="info-card">
          <h2 className="info-title">Source</h2>
          <p className="source-text">{sourceText}</p>
        </article>

        <article className="info-card">
          <h2 className="info-title">Double Numbers</h2>
          <p className="double-text">{countDoubleNumber(dominoes)}</p>
        </article>

        {dominoes.length === 0 ? (
          <p className="empty-state">No cards available.</p>
        ) : (
          <div className="domino-list" aria-live="polite">
            {dominoes.map(([top, bottom], index) => (
              <article
                key={`${top}-${bottom}-${index}`}
                className="domino-tile"
                aria-label={`Domino ${top}-${bottom}`}
              >
                <span className="domino-half">{top}</span>
                <span className="domino-mid" aria-hidden="true">
                  -
                </span>
                <span className="domino-half">{bottom}</span>
              </article>
            ))}
          </div>
        )}

        <div className="controls">
          <button className="action-btn" type="button" onClick={handleSortAsc}>
            Sort (ASC)
          </button>
          <button className="action-btn" type="button" onClick={handleSortDesc}>
            Sort (DESC)
          </button>
          <button className="action-btn" type="button" onClick={handleFlip}>
            Flip
          </button>
          <button className="action-btn" type="button" onClick={handleRemoveDup}>
            Remove Dup
          </button>
          <button className="action-btn" type="button" onClick={handleReset}>
            Reset
          </button>
        </div>

        <div className="remove-section">
          <div className="remove-row">
            <label htmlFor="remove-total" className="sr-only">
              Remove by total
            </label>
            <input
              id="remove-total"
              className="remove-input"
              type="number"
              min="0"
              placeholder="Input Number"
              value={removeTotalInput}
              onChange={(event) => setRemoveTotalInput(event.target.value)}
            />
          </div>
          <button className="action-btn" type="button" onClick={handleRemove}>
            Remove
          </button>
        </div>

        {removeError ? <p className="error-text">{removeError}</p> : null}
      </section>
    </main>
  );
}

export default App;
