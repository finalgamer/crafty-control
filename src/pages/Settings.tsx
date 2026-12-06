import React, { useContext, useEffect, useRef, useState } from 'react';
import { AppContext } from '../state/State';
import { ICraftyControlState, TemperatureUnit } from '../state/ICraftyControlState';
import { IAction } from '../state/IAction';
import { CraftyControlActions } from '../state/CraftyControlActions';
import CraftyControl from '../crafty/WebBluetoothCraftyControl';
import { ThemeMode } from '../ui/theme';

type SegProps<T> = { label: string; value: T; options: { v: T; text: string }[]; onChange: (v: T) => void };

function Seg<T>({ label, value, options, onChange }: SegProps<T>) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map(o => (
        <button key={String(o.v)} aria-pressed={o.v === value} onClick={() => onChange(o.v)}>{o.text}</button>
      ))}
    </div>
  );
}

const Switch: React.FC<{ label: string; on: boolean; disabled?: boolean; onToggle: () => void }> = ({ label, on, disabled, onToggle }) => (
  <button className="switch" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={onToggle}><span /></button>
);

const Settings: React.FC<{ mode: ThemeMode; setMode: (m: ThemeMode) => void }> = ({ mode, setMode }) => {
  const { state, dispatch } = useContext(AppContext) as { state: ICraftyControlState; dispatch: React.Dispatch<IAction> };
  // Device settings bits: bit 0 set = vibration off, bit 1 set = charge light off.
  const vibration = (state.craftySettings & 1) !== 1;
  const chargeLight = (state.craftySettings & 2) !== 2;
  const [led, setLed] = useState(state.led >= 0 ? state.led : 50);
  const ledTimer = useRef<number | undefined>(undefined);

  useEffect(() => { if (state.led >= 0) { setLed(state.led); } }, [state.led]);
  useEffect(() => () => window.clearTimeout(ledTimer.current), []);

  const writeSettings = (value: number) => {
    CraftyControl.updateCraftySettings(value).then(() => {
      dispatch({ type: CraftyControlActions.updateSettings, payload: value });
    }).catch(() => {
      dispatch({ type: CraftyControlActions.updateSettings, payload: state.craftySettings });
    });
  };

  const onLed = (v: number) => {
    setLed(v);
    window.clearTimeout(ledTimer.current);
    ledTimer.current = window.setTimeout(() => {
      CraftyControl.updateLED(v).then(() => dispatch({ type: CraftyControlActions.setLED, payload: v }));
    }, 400);
  };

  const onUnits = (u: TemperatureUnit) => {
    if (u === state.settings.units) {
      return;
    }
    CraftyControl.updateUnits(u).then(() => dispatch({ type: CraftyControlActions.updateUnits, payload: u }));
  };

  return (
    <main className="screen">
      <h1 className="page-title">Settings</h1>
      <p className="page-sub">Heat, light and buzz are saved on the Crafty.</p>

      <section className="card list" aria-label="Temperature">
        <div className="row">
          <span className="row-title">Units</span>
          <Seg label="Units" value={state.settings.units} onChange={onUnits}
            options={[{ v: TemperatureUnit.C, text: '°C' }, { v: TemperatureUnit.F, text: '°F' }]} />
        </div>
        <div className="row">
          <span className="row-title">Target step</span>
          <Seg label="Target step" value={state.settings.setPointStep}
            onChange={v => dispatch({ type: CraftyControlActions.setPointStepChanged, payload: v })}
            options={[1, 5, 10].map(v => ({ v, text: `${v}°` }))} />
        </div>
        <div className="row">
          <span className="row-title">Boost step</span>
          <Seg label="Boost step" value={state.settings.boostStep}
            onChange={v => dispatch({ type: CraftyControlActions.boostStepChanged, payload: v })}
            options={[1, 2, 5].map(v => ({ v, text: `${v}°` }))} />
        </div>
      </section>

      <h2 className="section-title">Device</h2>
      <section className="card list" aria-label="Device">
        <div className="row">
          <div className="row-text"><span className="row-title">Vibration</span><span className="row-sub">Buzz when the target is reached</span></div>
          <Switch label="Vibration" on={vibration} disabled={state.updating} onToggle={() => writeSettings(state.craftySettings ^ 1)} />
        </div>
        <div className="row">
          <div className="row-text"><span className="row-title">Charge light</span><span className="row-sub">LED on while charging</span></div>
          <Switch label="Charge light" on={chargeLight} disabled={state.updating} onToggle={() => writeSettings(state.craftySettings ^ 2)} />
        </div>
        <div className="row col">
          <div className="row" style={{ minHeight: 0, border: 'none' }}>
            <label className="row-title" htmlFor="led">LED brightness</label>
            <span className="row-value num">{led}%</span>
          </div>
          <input id="led" type="range" min={0} max={100} step={5} value={led} onChange={e => onLed(Number(e.target.value))} />
        </div>
      </section>

      <h2 className="section-title">App</h2>
      <section className="card list" aria-label="App">
        <div className="row">
          <span className="row-title">Appearance</span>
          <Seg label="Appearance" value={mode} onChange={setMode}
            options={[{ v: 'system' as ThemeMode, text: 'Auto' }, { v: 'light' as ThemeMode, text: 'Light' }, { v: 'dark' as ThemeMode, text: 'Dark' }]} />
        </div>
      </section>

      <button className="ghost-btn" onClick={() => CraftyControl.disconnect()}>Disconnect</button>
    </main>
  );
};

export default Settings;
