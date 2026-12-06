import React, { useContext, useState } from 'react';
import { AppContext } from '../state/State';
import { ICraftyControlState } from '../state/ICraftyControlState';
import { IAction } from '../state/IAction';
import CraftyControl from '../crafty/WebBluetoothCraftyControl';
import { Minus, Plus } from '../ui/Icons';
import { limits, unitLabel, clamp } from '../ui/units';
import { usePending } from '../ui/usePending';

const R = 130;
const C = 2 * Math.PI * R;
const ARC = C * 0.75; // 270° dial, gap at the bottom

const Home: React.FC = () => {
  const { state } = useContext(AppContext) as { state: ICraftyControlState; dispatch: React.Dispatch<IAction> };
  const { min, max } = limits(state.settings.units);
  const u = unitLabel(state.settings.units);
  const [sheet, setSheet] = useState(false);
  const [typed, setTyped] = useState('');

  const [target, setTarget] = usePending(state.setPoint, v => CraftyControl.updateSetPoint(v));
  const [boost, setBoost] = usePending(state.boost, v => CraftyControl.updateBoost(v));

  const changeTarget = (v: number) => {
    const t = clamp(Math.round(v), min, max);
    setTarget(t);
    if (t + boost > max) {
      setBoost(max - t);
    }
  };
  const changeBoost = (v: number) => setBoost(clamp(Math.round(v), 0, max - target));

  const temp = state.temperature;
  const frac = clamp((temp - min) / (max - min), 0, 1);
  const tAngle = (135 + 270 * clamp((target - min) / (max - min), 0, 1)) * Math.PI / 180;
  const diff = target - temp;
  const { powerState, boostState, chargingState, pluggedInState } = state.info;

  let status = 'Ready';
  let active = true;
  if (!powerState) {
    status = pluggedInState && chargingState ? 'Charging' : 'Heater off';
    active = false;
  } else if (boostState) {
    status = `Boost · ${target + boost}${u}`;
  } else if (diff > 1) {
    status = `Heating · ${diff.toFixed(0)}° to go`;
  }

  const openSheet = () => { setTyped(String(target)); setSheet(true); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = parseFloat(typed);
    if (!isNaN(v)) {
      changeTarget(v);
    }
    setSheet(false);
  };

  return (
    <main className="screen">
      <section className="dial" aria-label="Current temperature">
        <svg viewBox="0 0 300 300" role="img" aria-label={`Now ${temp.toFixed(1)}${u}, target ${target}${u}`}>
          <circle className="dial-track" cx="150" cy="150" r={R} strokeDasharray={`${ARC} ${C}`} transform="rotate(135 150 150)" />
          <circle className="dial-progress" cx="150" cy="150" r={R} strokeDasharray={`${ARC * frac} ${C}`} transform="rotate(135 150 150)" />
          <circle className="dial-marker" cx={150 + R * Math.cos(tAngle)} cy={150 + R * Math.sin(tAngle)} r="7" />
        </svg>
        <div className="dial-center">
          <span className="dial-label">Now</span>
          <span className="dial-value num">{temp.toFixed(1)}<span className="dial-unit">{u}</span></span>
          <span className={active ? 'status-pill' : 'status-pill idle'} role="status">{status}</span>
        </div>
      </section>

      <div className="stack">
        <div className="card control">
          <div>
            <div className="control-label">Target</div>
            <button className="control-value num" onClick={openSheet} aria-label={`Target ${target}${u}. Tap to type a value`}>
              {target}<span className="unit">{u}</span>
            </button>
          </div>
          <div className="steppers">
            <button className="step" onClick={() => changeTarget(target - state.settings.setPointStep)} disabled={target <= min} aria-label="Lower target"><Minus /></button>
            <button className="step primary" onClick={() => changeTarget(target + state.settings.setPointStep)} disabled={target >= max} aria-label="Raise target"><Plus /></button>
          </div>
        </div>

        <div className="card control">
          <div>
            <div className="control-label">Boost</div>
            <div className="control-value small num">+{boost}°<span className="control-hint">→ {target + boost}{u}</span></div>
          </div>
          <div className="steppers">
            <button className="step sm" onClick={() => changeBoost(boost - state.settings.boostStep)} disabled={boost <= 0} aria-label="Lower boost"><Minus size={20} /></button>
            <button className="step sm" onClick={() => changeBoost(boost + state.settings.boostStep)} disabled={target + boost >= max} aria-label="Raise boost"><Plus size={20} /></button>
          </div>
        </div>
      </div>

      {sheet && (
        <div className="sheet-backdrop" onClick={() => setSheet(false)}>
          <form className="sheet" onSubmit={submit} onClick={e => e.stopPropagation()}>
            <h2>Set target</h2>
            <label className="control-label" htmlFor="target-input">{min}–{max}{u}</label>
            <input id="target-input" type="number" inputMode="numeric" min={min} max={max} autoFocus
              value={typed} onChange={e => setTyped(e.target.value)} />
            <div className="sheet-actions">
              <button type="button" className="cancel" onClick={() => setSheet(false)}>Cancel</button>
              <button type="submit" className="ok">Set</button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
};

export default Home;
