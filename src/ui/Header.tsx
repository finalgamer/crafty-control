import React from 'react';
import { Flame, Battery, Sun, Moon, Auto, Plug } from './Icons';
import { ThemeMode, nextMode } from './theme';

type Props = {
  connected: boolean;
  battery?: number;
  charging?: boolean;
  mode: ThemeMode;
  setMode: (m: ThemeMode) => void;
};

const modeLabel = { system: 'Theme: match system', light: 'Theme: light', dark: 'Theme: dark' };

const Header: React.FC<Props> = ({ connected, battery, charging, mode, setMode }) => (
  <header className="topbar">
    <div className="brand">
      <div className="brand-mark"><Flame /></div>
      <div className="brand-text">
        <span className="brand-name">Crafty</span>
        <span className="brand-sub"><span className={connected ? 'dot' : 'dot off'} />{connected ? 'Connected' : 'Not connected'}</span>
      </div>
    </div>
    <div className="top-actions">
      {connected && battery !== undefined && (
        <span className="chip" aria-label={`Battery ${battery} percent${charging ? ', charging' : ''}`}>
          {charging && <Plug />}
          <Battery percent={battery} />
          {battery}%
        </span>
      )}
      <button className="icon-btn" onClick={() => setMode(nextMode(mode))} aria-label={`${modeLabel[mode]}. Change theme`} title={modeLabel[mode]}>
        {mode === 'light' ? <Sun /> : mode === 'dark' ? <Moon /> : <Auto />}
      </button>
    </div>
  </header>
);

export default Header;
