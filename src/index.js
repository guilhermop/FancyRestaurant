import './styles.css';
import loadHomePage from './home.js';
import loadMenuPage from './menu.js';
import loadContactPage from './contact.js';

// Load home page by default
loadHomePage();

// Tab switching logic
const homeBtn = document.querySelector('nav button:nth-child(1)');
const menuBtn = document.querySelector('nav button:nth-child(2)');
const aboutBtn = document.querySelector('nav button:nth-child(3)');

homeBtn.addEventListener('click', loadHomePage);
menuBtn.addEventListener('click', loadMenuPage);
aboutBtn.addEventListener('click', loadContactPage);