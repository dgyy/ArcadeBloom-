(() => {
    const client = 'ca-pub-1115845392526625';
    const slots = {
        120: { left: '4896132207', right: '7849598607' },
        160: { left: '8427263236', right: '3039205182' },
    };
    const main = document.querySelector('main');
    const content = main?.id === 'main' ? main.firstElementChild : main;
    const rails = new Map();
    let library;

    function loadLibrary() {
        // Keep local previews and automated tests off the live ad network.
        if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) return Promise.resolve();
        if (!library) {
            library = new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.async = true;
                script.crossOrigin = 'anonymous';
                script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + client;
                script.onload = resolve;
                script.onerror = reject;
                document.head.append(script);
            });
        }
        return library;
    }

    function mount(container, slot, width) {
        const label = document.createElement('p');
        label.className = 'game-side-ad__label';
        label.textContent = 'Advertisement';
        const ad = document.createElement('ins');
        ad.className = 'adsbygoogle';
        ad.dataset.adClient = client;
        ad.dataset.adSlot = slot;
        if (width) {
            container.style.setProperty('--ad-width', width + 'px');
        } else {
            ad.dataset.adFormat = 'horizontal';
            ad.dataset.fullWidthResponsive = 'false';
        }
        container.append(label, ad);

        // A zoom round trip reuses the original unit, including an unfilled result.
        let active = false;
        let requested = false;
        function sync() {
            container.hidden = !active || ['unfilled', 'unavailable'].includes(ad.dataset.adStatus);
            if (container.hidden || requested) return;
            loadLibrary().then(() => {
                if (container.hidden || requested) return;
                requested = true;
                (window.adsbygoogle = window.adsbygoogle || []).push({});
            }).catch(() => { ad.dataset.adStatus = 'unavailable'; });
        }
        new MutationObserver(sync).observe(ad, { attributes: true, attributeFilter: ['data-ad-status'] });
        if (!width) {
            active = true;
            sync();
            return;
        }
        return position => {
            active = position !== undefined;
            if (active) container.style.left = position + 'px';
            sync();
        };
    }

    function updateRails() {
        const viewport = window.innerWidth;
        const width = viewport >= 1440 ? 160 : 120;
        const positions = new Map();
        if (content && viewport >= 1024) {
            const rect = content.getBoundingClientRect();
            const style = getComputedStyle(content);
            const left = rect.left + parseFloat(style.paddingLeft) - 28 - width;
            const right = rect.right - parseFloat(style.paddingRight) + 28;
            if (viewport >= 1280 && left >= 12) positions.set(slots[width].left, left);
            if (right + width + 12 <= document.documentElement.clientWidth) positions.set(slots[width].right, right);
        }
        for (const [side, slot] of Object.entries(slots[width])) {
            if (positions.has(slot) && !rails.has(slot)) {
                const rail = document.createElement('aside');
                rail.className = 'game-side-ad game-side-ad--' + side;
                rail.setAttribute('aria-label', side === 'left' ? 'Left advertisement' : 'Right advertisement');
                document.body.append(rail);
                rails.set(slot, mount(rail, slot, width));
            }
        }
        for (const [slot, update] of rails) update(positions.get(slot));
    }

    const banner = document.querySelector('#game-inline-ad');
    if (banner) mount(banner, '7984158181');
    updateRails();
    window.addEventListener('resize', updateRails);
    if (content) new ResizeObserver(updateRails).observe(content);
})();
