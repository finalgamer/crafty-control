import React, { useContext, useState } from 'react';
import { AppContext } from './state/State';
import { ICraftyControlState } from './state/ICraftyControlState';
import { IAction } from './state/IAction';
import { useTheme } from './ui/theme';
import Header from './ui/Header';
import { Thermo, Sliders, Info } from './ui/Icons';
import Connect from './pages/Connect';
import Home from './pages/Home';
import Settings from './pages/Settings';
import Device from './pages/Device';
import './App.css';

type Tab = 'heat' | 'settings' | 'device';

const tabs: { id: Tab; label: string; icon: JSX.Element }[] = [
  { id: 'heat', label: 'Heat', icon: <Thermo /> },
  { id: 'settings', label: 'Settings', icon: <Sliders /> },
  { id: 'device', label: 'Device', icon: <Info /> },
];

const App: React.FC = () => {
  const { state } = useContext(AppContext) as { state: ICraftyControlState; dispatch: React.Dispatch<IAction> };
  const [mode, setMode] = useTheme();
  const [tab, setTab] = useState<Tab>('heat');

  if (!state.connected) {
    return (
      <div className="app">
        <Header connected={false} mode={mode} setMode={setMode} />
        <Connect onConnected={() => setTab('heat')} />
      </div>
    );
  }

  return (
    <div className="app">
      <Header
        connected
        battery={state.batteryPercent}
        charging={state.info.chargingState}
        mode={mode}
        setMode={setMode}
      />
      {tab === 'heat' && <Home key="heat" />}
      {tab === 'settings' && <Settings key="settings" mode={mode} setMode={setMode} />}
      {tab === 'device' && <Device key="device" />}
      <nav className="nav" aria-label="Sections">
        {tabs.map(t => (
          <button key={t.id} aria-current={tab === t.id ? 'page' : undefined} onClick={() => setTab(t.id)}>
            {t.icon}{t.label}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default App;
