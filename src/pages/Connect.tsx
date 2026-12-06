import React, { useContext, useState } from 'react';
import { AppContext } from '../state/State';
import { ICraftyControlState } from '../state/ICraftyControlState';
import { IAction } from '../state/IAction';
import { CraftyControlActions } from '../state/CraftyControlActions';
import CraftyControl from '../crafty/WebBluetoothCraftyControl';
import { Bluetooth } from '../ui/Icons';

const version = require('../../package.json').version;
const hasBluetooth = typeof navigator !== 'undefined' && !!(navigator as any).bluetooth;

const describe = (reason: any): string | null => {
  const name = reason && reason.name;
  const msg = (reason && reason.message) || String(reason || '');
  if (name === 'NotFoundError' && /cancel/i.test(msg)) {
    return null; // user closed the device picker
  }
  return msg || 'Could not connect. Make sure the Crafty is on and close to you.';
};

const Connect: React.FC<{ onConnected: () => void }> = ({ onConnected }) => {
  const { state, dispatch } = useContext(AppContext) as { state: ICraftyControlState; dispatch: React.Dispatch<IAction> };
  const [detailed, setDetailed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const connect = () => {
    setError(null);
    CraftyControl.connect(state.settings.units, detailed, dispatch)
      .then(onConnected)
      .catch(reason => {
        dispatch({ type: CraftyControlActions.disconnected });
        setError(describe(reason));
      });
  };

  return (
    <main className="connect">
      <div className="connect-ring" aria-hidden="true">
        <svg viewBox="0 0 180 180">
          <circle cx="90" cy="90" r="80" fill="none" stroke="var(--track)" strokeWidth="10" />
          {state.connecting
            ? <circle className="pulse" cx="90" cy="90" r="80" fill="none" stroke="var(--accent)" strokeWidth="10" strokeLinecap="round" strokeDasharray="120 400" />
            : <circle cx="90" cy="90" r="80" fill="none" stroke="var(--accent)" strokeWidth="10" strokeLinecap="round" strokeDasharray="377 503" transform="rotate(135 90 90)" />}
        </svg>
        <div className="glyph"><Bluetooth size={40} /></div>
      </div>

      <h1>{state.connecting ? 'Connecting…' : 'Crafty Control'}</h1>
      <p>{state.connecting ? 'Reading your Crafty. This takes a few seconds.' : 'Turn on your Crafty, keep it close, then connect.'}</p>

      {!hasBluetooth && (
        <div className="notice" role="alert">
          This browser can’t use Bluetooth. Use Chrome or Edge on a computer or Android, or the Bluefy browser on iPhone.
        </div>
      )}
      {error && <div className="notice" role="alert">{error}</div>}

      {!state.connecting && (
        <>
          <button className="primary-btn" onClick={connect} disabled={!hasBluetooth}>
            <Bluetooth />Connect
          </button>
          <label className="check">
            <input type="checkbox" checked={detailed} onChange={e => setDetailed(e.target.checked)} />
            Read battery details too (slower)
          </label>
        </>
      )}
      <span className="version">v{version}</span>
    </main>
  );
};

export default Connect;
