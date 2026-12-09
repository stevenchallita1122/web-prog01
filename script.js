const images = [
    {
        src: "https://images.pexels.com/photos/23430453/pexels-photo-23430453.jpeg",
        title: "Dunk that!",
        tag: "Basketball"
    },
    {
        src: "https://images.pexels.com/photos/9502009/pexels-photo-9502009.jpeg",
        title: "Aesthetic",
        tag: "Basketball"
    },
    {
        src: "https://images.pexels.com/photos/20868851/pexels-photo-20868851.jpeg",
        title: "NBA",
        tag: "Basketball"
    }
];

document.querySelector(".filter-container").innerHTML = `
    <article class="card">
    <img
            src="${images[1].src}"
            alt="a basketball photo"
            />
        <h3 class="card-title">${images[1].title}</h3>
        <span class="card-tag">${images[1].tag}</span>
    </article>


`;
