const cardInfo = document.getElementById('cardinfo');
const cardData = [
    {
        projectName: 'test project',
        projectDescription: 'This is a test project description.',
        projectImg: 'images/Robotics/3598stands.jpg',
        projectLink: 'to be added'
    },

    {
        projectName: 'test project 2',
        projectDescription: 'This is a test project description 2.',
        projectImg: 'images/CAD/chassis-render.png',
        projectLink: 'to be added'
    }
]

cardData.forEach((card) => {
    cardInfo.innerHTML += `
        <div class="card">
        <h3>${card.projectName}</h3>
        <p>${card.projectDescription}</p>
        <img src="${card.projectImg}" alt="${card.projectName}">
        <p><a href="${card.projectLink}" target="_blank">View Project</a></p>
        </div>
    `;
})
/* that project link needs to turn into a hyperlink when i get to it*/