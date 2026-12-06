import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import * as serviceWorker from './serviceWorker';
import { AppProvider } from './state/State';
import { initTheme } from './ui/theme';

initTheme();

ReactDOM.render(<AppProvider><App /></AppProvider>, document.getElementById('root'));

serviceWorker.register();
