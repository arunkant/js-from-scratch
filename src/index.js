const greet = (name) => {
    return `Hello ${name}! This was transpiled and bundled`;
};

document.addEventListener('DOMContentLoaded', () => {
    const appElement = document.getElementById("app");
    if (appElement) {
        appElement.innerHTML = `<p>${greet('Modern JS')}</p>`;
    }
    console.log(greet('Developer'));
});

export default greet