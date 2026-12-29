// Only the public search projection is available here. Render imported text as text nodes.
(function () {
    const form = document.getElementById('search-form');
    const input = document.getElementById('search-q');
    const results = document.getElementById('search-results');
    const more = document.getElementById('search-more');
    const summary = document.getElementById('search-summary');
    const empty = document.getElementById('search-empty');
    const labels = new Map([...form.elements.type].map(radio => [radio.value, radio.labels[0].textContent.trim()]));
    const batch = 24;
    let matches = [];

    function element(tag, className, text) {
        const node = document.createElement(tag);
        node.className = className;
        if (text) node.textContent = text;
        return node;
    }

    function card(game) {
        const art = document.getElementById('art-' + game.category);
        const link = element('a', 'search-card cat-' + game.category);
        link.href = '/game/' + game.slug + '/';
        const cover = element('div', 'search-art');
        if (game.cover) {
            const image = new Image();
            image.alt = '';
            image.loading = 'lazy';
            image.src = game.cover;
            cover.append(image);
        } else {
            cover.append(art.content.cloneNode(true));
        }
        const copy = element('div', 'result-copy');
        copy.append(element('h2', '', game.name), element('p', '', game.tagline));
        const meta = [art.dataset.name, ...game.aiTypes.map(type => type === 'ai-designated' ? 'AI game' : labels.get(type))];
        copy.append(element('small', '', meta.join(' / ')));
        link.append(cover, copy);
        return link;
    }

    function show(count) {
        const start = results.childElementCount;
        results.append(...matches.slice(start, count).map(card));
        const total = matches.length;
        const shown = results.childElementCount;
        more.hidden = shown >= total;
        empty.hidden = total !== 0;
        summary.textContent = total + (total === 1 ? ' match' : ' matches') + (shown < total ? ' · ' + shown + ' shown' : '');

        const url = new URL(location.href);
        const values = { q: input.value, type: form.elements.type.value, shown };
        for (const key of ['q', 'type', 'shown']) url.searchParams.delete(key);
        if (values.q) url.searchParams.set('q', values.q);
        if (values.type !== 'all') url.searchParams.set('type', values.type);
        if (shown > batch) url.searchParams.set('shown', shown);
        if (url.href !== location.href) history.replaceState(null, '', url);
    }

    const categories = new Map([...document.querySelectorAll('template[data-name]')].map(art =>
        [art.id.slice(4), art.dataset.name]));
    const normalize = term => term.toLowerCase().replace(/[-&]+/g, ' ').replace(/\s+/g, ' ').trim();

    function filter(count = batch) {
        const type = form.elements.type.value;
        const q = normalize(input.value);
        matches = games.filter(game => {
            if (type !== 'all' && !game.aiTypes.includes(type)) return false;
            const terms = [game.name, game.tagline, categories.get(game.category), ...game.tags];
            return terms.some(term => normalize(term).includes(q));
        });
        if (q) matches.sort((a, b) => Number(normalize(b.name).startsWith(q)) - Number(normalize(a.name).startsWith(q)));
        results.replaceChildren();
        show(count);
    }

    const params = new URLSearchParams(location.search);
    input.value = params.get('q') || '';
    if (labels.has(params.get('type'))) form.elements.type.value = params.get('type');
    form.hidden = false;
    filter(Math.max(batch, Number.parseInt(params.get('shown'), 10) || batch));
    form.addEventListener('submit', event => event.preventDefault());
    form.addEventListener('input', () => filter());
    more.addEventListener('click', () => {
        const start = results.childElementCount;
        show(start + batch);
        results.children[start]?.focus({ preventScroll: true });
    });
})();
