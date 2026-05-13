const loadContactPage = () => {
  const content = document.getElementById('content');
  content.innerHTML = '';

  const container = document.createElement('div');
  container.classList.add('contact-container');

  // Left column
  const left = document.createElement('div');
  left.classList.add('contact-left');

  const h1 = document.createElement('h1');
  h1.textContent = 'Find Us';

  const tagline = document.createElement('p');
  tagline.classList.add('tagline');
  tagline.textContent = 'We\'d love to welcome you';

  const blocks = [
    {
      title: 'Address',
      lines: ['123 Via Roma', 'New York, NY 10001'],
    },
    {
      title: 'Reservations',
      lines: ['(555) 123-4567', 'info@bellaitalia.com'],
    },
    {
      title: 'Private Events',
      lines: ['Available for parties of 20+', 'events@bellaitalia.com'],
    },
  ];

  blocks.forEach(block => {
    const div = document.createElement('div');
    div.classList.add('contact-block');

    const h3 = document.createElement('h3');
    h3.textContent = block.title;
    div.appendChild(h3);

    block.lines.forEach(line => {
      const p = document.createElement('p');
      p.textContent = line;
      div.appendChild(p);
    });

    left.appendChild(div);
  });

  left.insertBefore(h1, left.firstChild);
  left.insertBefore(tagline, left.children[1]);

  // Right column - hours
  const right = document.createElement('div');
  right.classList.add('contact-right');

  const h2 = document.createElement('h2');
  h2.textContent = 'Hours';
  right.appendChild(h2);

  const hours = [
    { day: 'Monday', time: 'Closed' },
    { day: 'Tuesday — Thursday', time: '5pm — 10pm' },
    { day: 'Friday', time: '5pm — 11pm' },
    { day: 'Saturday', time: '12pm — 11pm' },
    { day: 'Sunday', time: '12pm — 9pm' },
  ];

  hours.forEach(h => {
    const row = document.createElement('div');
    row.classList.add('hours-row');

    const day = document.createElement('span');
    day.textContent = h.day;

    const time = document.createElement('span');
    time.textContent = h.time;

    row.appendChild(day);
    row.appendChild(time);
    right.appendChild(row);
  });

  container.appendChild(left);
  container.appendChild(right);
  content.appendChild(container);
};

export default loadContactPage;