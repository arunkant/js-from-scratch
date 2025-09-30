import './style.css';
import Logo from './logo.png';

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById("app");
    const root = ReactDOM.createRoot(container); // Create react root using react 18+ style
    root.render(
        <React.StrictMode>
            <App title="Hello from React component" />
        </React.StrictMode>
    );
    console.log("React app is mounted.");
});