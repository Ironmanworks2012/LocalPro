const services = [
  { name: "Doraemon Nobi", job: "Electrician", rating: 4.8, location: "Bhosari", img: "images/Doraemon_character.png" },
  { name: "Nobita Nobi", job: "Plumber", rating: 4.6, location: "Pimpri", img: "images/Nobita.png" },
  { name: "Shizuka Minamoto", job: "Cooking", rating: 4.2, location: "Chinchwad", img: "images/shijuka.png" },
  { name: "Takeshi Goda", job: "Labour", rating: 4.1, location: "Bhosari", img: "images/gian.png" },
  { name: "Dekisugi Hidetoshi", job: "Cleaner", rating: 4.9, location: "Nigdi", img: "images/dekisugi.png" },
  { name: "Suneo Honekawa", job: "Carpenter", rating: 4.7, location: "Pimpri", img: "images/suneo.png" },
];

const grid = document.getElementById('serviceGrid');
const categoryFilter = document.getElementById('categoryFilter');
const ratingFilter = document.getElementById('ratingFilter');
const locationFilter = document.getElementById('locationFilter');

function renderServices(list) {
  grid.innerHTML = "";
  list.forEach(s => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <img src="${s.img}" alt="${s.job}">
      <h3>${s.job}</h3>
      <p><strong>${s.name}</strong></p>
      <p> ${s.rating}</p>
      <p> ${s.location}</p>
      <a href="booking.html?worker=${encodeURIComponent(s.name)}" class="btn-primary">Book</a>
    `;
    grid.appendChild(card);
  });
}

function applyFilters() {
  const category = categoryFilter.value;
  const rating = parseFloat(ratingFilter.value);
  const location = locationFilter.value;

  let filtered = services.filter(s => {
    let match = true;
    if (category !== "all") match = match && s.job.toLowerCase() === category.toLowerCase();
    if (!isNaN(rating)) match = match && s.rating >= rating;
    if (location !== "all") match = match && s.location === location;
    return match;
  });

  renderServices(filtered);
}

categoryFilter.addEventListener('change', applyFilters);
ratingFilter.addEventListener('change', applyFilters);
locationFilter.addEventListener('change', applyFilters);

renderServices(services);
