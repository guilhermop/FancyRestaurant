const loadMenuPage = () => {
  const content = document.getElementById('content');
  content.innerHTML = '';

  const container = document.createElement('div');
  container.classList.add('menu-container');

  const h1 = document.createElement('h1');
  h1.textContent = 'Our Menu';

  const subtitle = document.createElement('p');
  subtitle.classList.add('menu-subtitle');
  subtitle.textContent = 'Crafted with passion & tradition';

  container.appendChild(h1);
  container.appendChild(subtitle);

  const categories = [
    {
      name: 'Antipasti',
      items: [
        { name: 'Bruschetta al Pomodoro', desc: 'Toasted bread, fresh tomatoes, basil, extra virgin olive oil', price: '$9' },
        { name: 'Burrata e Prosciutto', desc: 'Creamy burrata, aged prosciutto, arugula, balsamic glaze', price: '$16' },
        { name: 'Carpaccio di Manzo', desc: 'Thinly sliced beef, capers, parmesan shavings, lemon dressing', price: '$14' },
      ],
    },
    {
      name: 'Primi Piatti',
      items: [
        { name: 'Tagliatelle al Ragù', desc: 'Hand-rolled pasta, slow-cooked Bolognese, aged parmesan', price: '$22' },
        { name: 'Risotto ai Funghi Porcini', desc: 'Carnaroli rice, wild porcini mushrooms, white truffle oil', price: '$24' },
        { name: 'Spaghetti alle Vongole', desc: 'Fresh clams, white wine, garlic, chili, parsley', price: '$26' },
      ],
    },
    {
      name: 'Dolci',
      items: [
        { name: 'Tiramisù della Casa', desc: 'Mascarpone cream, espresso-soaked savoiardi, cocoa', price: '$10' },
        { name: 'Panna Cotta', desc: 'Vanilla cream, seasonal berry coulis', price: '$9' },
        { name: 'Cannoli Siciliani', desc: 'Crispy shells, sweet ricotta, candied orange peel, pistachios', price: '$11' },
      ],
    },
  ];

  categories.forEach(category => {
    const section = document.createElement('div');
    section.classList.add('menu-category');

    const h2 = document.createElement('h2');
    h2.textContent = category.name;
    section.appendChild(h2);

    category.items.forEach(item => {
      const row = document.createElement('div');
      row.classList.add('menu-item');

      const info = document.createElement('div');
      info.classList.add('menu-item-info');

      const name = document.createElement('h3');
      name.textContent = item.name;

      const desc = document.createElement('p');
      desc.textContent = item.desc;

      const price = document.createElement('span');
      price.classList.add('menu-item-price');
      price.textContent = item.price;

      info.appendChild(name);
      info.appendChild(desc);
      row.appendChild(info);
      row.appendChild(price);
      section.appendChild(row);
    });

    container.appendChild(section);
  });

  content.appendChild(container);
};

export default loadMenuPage;