// A direct visit keeps the default directory link.
if (document.referrer) {
    const from = new URL(document.referrer);
    if (from.origin === location.origin && from.pathname === '/search/') {
        const back = document.querySelector('.game-back a');
        back.href = from.href;
        back.textContent = '← Back to search results';
    }
}

// The primary link works without JS. Only repeat it after scrolling past it.
const dock = document.querySelector('.game-dock');
if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
        dock.hidden = entry.boundingClientRect.bottom > 0;
    }).observe(document.querySelector('.game-action'));
}

if (window.HTMLDialogElement && document.querySelector('.game-shots')) {
    const dialog = document.createElement('dialog');
    dialog.className = 'game-zoom';
    dialog.setAttribute('aria-label', 'Game screenshot');
    const close = document.createElement('button');
    close.textContent = '×';
    close.setAttribute('aria-label', 'Close screenshot');
    const image = new Image();
    dialog.append(close);
    document.body.append(dialog);
    dialog.addEventListener('click', () => dialog.close());
    for (const link of document.querySelectorAll('.game-shots a')) {
        link.addEventListener('click', (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            image.src = link.href;
            image.alt = link.querySelector('img').alt;
            dialog.append(image);
            dialog.showModal();
        });
    }
}
