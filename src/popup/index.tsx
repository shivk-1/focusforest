import React from 'react';
import ReactDOM from 'react-dom/client';
import { Popup } from './popup';
import '../styles/popup.css';

const root = document.getElementById('root');
if (root) {
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <Popup />
    </React.StrictMode>
  );
}

