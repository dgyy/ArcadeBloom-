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
    const action = document.querySelector('.game-action');
    const banner = document.querySelector('#game-inline-ad');
    let pastAction = false;
    let nearBanner = false;
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (entry.target === action) pastAction = entry.boundingClientRect.bottom <= 0;
            if (entry.target === banner) nearBanner = entry.isIntersecting;
        }
        dock.hidden = !pastAction || nearBanner;
    }, { rootMargin: '0px 0px 48px' });
    observer.observe(action);
    if (banner) observer.observe(banner);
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
