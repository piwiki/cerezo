document.addEventListener('DOMContentLoaded', () => {
    const petalsContainer = document.querySelector('.petals-container');
    const numPetals = 50; // Puedes ajustar la cantidad de pétalos
    const petalImage = 'https://i.imgur.com/your-petal-image.png'; // **DEBES USAR LA MISMA URL QUE EN EL CSS**

    for (let i = 0; i < numPetals; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.style.left = `${Math.random() * 100}vw`;
        petal.style.animationDelay = `${Math.random() * 10}s`;
        petal.style.animationDuration = `${10 + Math.random() * 5}s`;
        petal.style.width = `${10 + Math.random() * 15}px`;
        petal.style.height = `${10 + Math.random() * 15}px`;
        petal.style.backgroundImage = `url('${petalImage}')`;
        petalsContainer.appendChild(petal);
    }
});