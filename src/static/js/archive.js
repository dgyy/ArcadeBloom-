const archiveFilter = document.getElementById('archive-filter');
const records = [...document.querySelectorAll('.archive-list li')].map(item => ({
    item, text: item.textContent.toLowerCase(),
}));
function filterArchive() {
    const query = archiveFilter.value.trim().toLowerCase();
    let count = 0;
    for (const { item, text } of records) {
        item.hidden = !text.includes(query);
        if (!item.hidden) count++;
    }
    document.getElementById('archive-count').textContent = count ? count + (count === 1 ? ' record' : ' records') : 'No records found. Try another name.';
}
archiveFilter.hidden = false;
archiveFilter.addEventListener('input', filterArchive);
window.addEventListener('pageshow', filterArchive);
