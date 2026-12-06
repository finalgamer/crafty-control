import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import * as serviceWorker from './serviceWorker';
import { AppProvider } from './state/State';
import { initTheme } from './ui/theme';

initTheme();

const demo = /[?&]demo\b/.test(window.location.search);

ReactDOM.render(<AppProvider demo={demo}><App /></AppProvider>, document.getElementById('root'));

serviceWorker.register();
