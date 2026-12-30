// Keep the category URLs usable without JS and for opening in a new tab.
const navigation = document.querySelector('.genres');
const links = [...navigation.querySelectorAll('[data-genre]')];
const wall = document.querySelector('.home-wall');
const initial = [...wall.children];
const more = document.querySelector('.shelf-link');
const title = document.querySelector('#discover-title');
const shuffle = document.querySelector('#shuffle');
const select = document.createElement('select');
select.setAttribute('aria-label', 'Filter games');

function showGenre(link) {
    const genre = link.dataset.genre;
    const template = document.getElementById('wall-' + genre);
    const label = link.textContent.trim();
    if (template) {
        wall.replaceChildren(template.content.cloneNode(true));
    } else {
        wall.replaceChildren(...initial);
    }
    title.textContent = template ? label : 'Pick a game';
    more.setAttribute('href', template ? link.getAttribute('href') : '/featured/');
    more.textContent = template ? 'All ' + label + ' games →' : 'All featured games →';
    navigation.querySelector('[aria-current]').removeAttribute('aria-current');
    link.setAttribute('aria-current', 'true');
    select.value = genre;
    history.replaceState({ genre }, '');
}

for (const link of links) {
    select.add(new Option(link.textContent.trim(), link.dataset.genre));
    link.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        showGenre(link);
        document.querySelector('#picks').scrollIntoView({ block: 'start' });
    });
}
select.addEventListener('change', () => showGenre(links[select.selectedIndex]));
navigation.prepend(select);
const saved = links.find((link) => link.dataset.genre === history.state?.genre);
if (saved) showGenre(saved);

shuffle.hidden = false;
shuffle.addEventListener('click', () => {
    const cards = wall.querySelectorAll('a');
    if (cards.length) location.assign(cards[Math.floor(Math.random() * cards.length)].href);
});
