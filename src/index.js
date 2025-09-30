import './style.css';
import Logo from './logo.png';

const greet = (name) => {
    return `Hello ${name}! This was transpiled and bundled`;
};

document.addEventListener('DOMContentLoaded', () => {
    const appElement = document.getElementById("app");
    if (appElement) {
        const img = document.createElement('img');
        img.src = Logo;
        img.width = 100;
        img.alt = 'Sample logo for starter project';
        appElement.appendChild(img);
        appElement.innerHTML += `<p>${greet('Modern JS')}</p>`;
    }
    console.log(greet('Developer'));
});

export default greet