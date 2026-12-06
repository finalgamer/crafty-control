import React, { useContext } from 'react';
import { AppContext } from '../state/State';
import { ICraftyControlState, ICharacteristicInfo } from '../state/ICraftyControlState';
import { IAction } from '../state/IAction';
import { CraftyUuids } from '../model/craftyUuids';

const version = require('../../package.json').version;

const fmt = (item?: ICharacteristicInfo) => {
  if (!item || item.value === undefined) {
    return '—';
  }
  const v = item.type === 'hex'
    ? ((item.value as number) / (item.divider || 1)).toFixed(Math.floor((item.divider || 0) / 10))
    : item.value;
  return `${v}${item.suffix ? ' ' + item.suffix : ''}`;
};

const Row: React.FC<{ k: string; v: React.ReactNode }> = ({ k, v }) => (
  <div className="row"><span className="row-title">{k}</span><span className="row-value num">{v}</span></div>
);

const Device: React.FC = () => {
  const { state } = useContext(AppContext) as { state: ICraftyControlState; dispatch: React.Dispatch<IAction> };
  const { info } = state;
  const batteryIds = Object.values(CraftyUuids.Battery) as string[];
  const others = Object.keys(info.data).filter(id => batteryIds.indexOf(id) < 0);
  const hasDetails = Object.keys(info.data).length > 0;

  return (
    <main className="screen">
      <h1 className="page-title">Device</h1>
      <p className="page-sub">{info.model || 'Crafty'}</p>

      <section className="card list" aria-label="General">
        <Row k="Serial" v={info.serial ? info.serial.substr(0, 8) : '—'} />
        <Row k="Firmware" v={info.version || '—'} />
        <Row k="Hours used" v={info.hoursOfOperation} />
        <Row k="Battery" v={`${state.batteryPercent}%${info.chargingState ? ' · charging' : ''}`} />
      </section>

      {hasDetails && (
        <>
          <h2 className="section-title">Battery</h2>
          <section className="card list" aria-label="Battery">
            <Row k="Remaining" v={fmt(info.data[CraftyUuids.Battery.RemainingUuid])} />
            <Row k="Capacity" v={fmt(info.data[CraftyUuids.Battery.TotalUuid])} />
            <Row k="Design capacity" v={fmt(info.data[CraftyUuids.Battery.DesignUuid])} />
            <Row k="Charge cycles" v={fmt(info.data[CraftyUuids.Battery.ChargeCyclesUuid])} />
            <Row k="Discharge cycles" v={fmt(info.data[CraftyUuids.Battery.DischargeCyclesUuid])} />
          </section>
        </>
      )}

      {others.length > 0 && (
        <>
          <h2 className="section-title">More</h2>
          <section className="card list" aria-label="More">
            {others.map(id => <Row key={id} k={info.data[id].label} v={fmt(info.data[id])} />)}
          </section>
        </>
      )}

      {!hasDetails && <p className="page-sub" style={{ marginTop: 14 }}>Tip: tick “Read battery details” when connecting to see more here.</p>}
      <p className="version" style={{ marginTop: 18, textAlign: 'center' }}>Crafty Control v{version}</p>
    </main>
  );
};

export default Device;
