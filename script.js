const images = [
    {
        src : "https://media.gettyimages.com/id/2267335813/fr/photo/orlando-fl-lebron-james-of-the-los-angeles-lakers-dunks-the-ball-during-the-game-against-the.jpg?s=2048x2048&w=gi&k=20&c=zaqqfnwS88XaIWHCQenvj8_l6eboJ8FNRJJisMFCVVk=",
        title : "Dunk that!",
        tag : "Basketball"
    },
    {
        src : "https://upload.wikimedia.org/wikipedia/commons/5/52/Stephen_Curry%2C_Olympic_Games_2024_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original",
        title : "Stephen Curry",
        tag : "Basketball"
    },
    {
        src : "https://media.gettyimages.com/id/2234658505/photo/chicago-bulls-vs-dallas-mavericks.jpg?s=2048x2048&w=gi&k=20&c=JvEaM4HnLxpAapF9H80p3M1Q6ekVgJGz6CCqL_fF9Sk=",
        title : "Michael Jordan",
        tag : "Basketball"
    },
    {
        src : "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Jalen_Brunson_2023_%28cropped%29.jpg/960px-Jalen_Brunson_2023_%28cropped%29.jpg?utm_source=fr.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        title : "Jalen Brunson",
        tag : "Basketball"
    }
];

document.querySelector(".filter-container").innerHTML = images.map(function (image) {
    return `
    <article class="card">
        <img
            src="${image.src}"
            alt="${image.title}"
        />
        <h3 class="card-title">${image.title}</h3>
        <span class="card-tag">${image.tag}</span>
    </article>
    `;
}).join("");
