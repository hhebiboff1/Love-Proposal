const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const responseMessage = document.getElementById('responseMessage');
const proposalText = document.getElementById('proposalText');

yesBtn.addEventListener('click', () => {
    proposalText.style.display = 'none';
    responseMessage.textContent = "Ura! Çox xoşbəxtəm! Gəl bu Sevgililər Günümüzü unudulmaz edək!";
    responseMessage.style.color = '#4CAF50'; // Green
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
});

noBtn.addEventListener('mouseover', () => {
    const maxX = window.innerWidth - noBtn.clientWidth;
    const maxY = window.innerHeight - noBtn.clientHeight;

    const newX = Math.floor(Math.random() * maxX);
    const newY = Math.floor(Math.random() * maxY);

    noBtn.style.position = 'absolute';
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
});

noBtn.addEventListener('click', () => {
    responseMessage.textContent = "Oh, that's okay! Maybe next time!";
    responseMessage.style.color = '#f44336'; // Red
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
    proposalText.style.display = 'none';
});