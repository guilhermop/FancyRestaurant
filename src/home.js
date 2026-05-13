import restaurantImg from './restaurant.jpg';

const loadHomePage = () => {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const hero = document.createElement('div');
    hero.classList.add('hero');

    const img = document.createElement('img');
    img.src = restaurantImg;
    img.alt = 'Our Restaurant';
    img.classList.add('hero-img');

    const overlay = document.createElement('div');
    overlay.classList.add('hero-overlay');

    const h1 = document.createElement('h1');
    h1.textContent = 'Welcome to Bella Italia';

    const tagline = document.createElement('p');
    tagline.classList.add('hero-tagline');
    tagline.textContent = 'Authentic Italian cuisine, crafted with passion.';

    overlay.appendChild(h1);
    overlay.appendChild(tagline);
    hero.appendChild(img);
    hero.appendChild(overlay);

    const section = document.createElement('div');
    section.classList.add('home-section');

    const p1 = document.createElement('p');
    p1.textContent = 'Nestled in the heart of the city, Bella Italia brings you the finest Italian cuisine made with fresh, locally sourced ingredients.';

    const p2 = document.createElement('p');
    p2.textContent = 'Whether it\'s a family dinner or a romantic night out, we have the perfect table waiting for you.';

    section.appendChild(p1);
    section.appendChild(p2);

    content.appendChild(hero);
    content.appendChild(section);
};

export default loadHomePage;