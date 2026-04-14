const themeBtn = document.getElementById('themeBtn');

/* Check localStorage on every page load so dark mode persists
   across navigation, runs before render to avoid a light flash */
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    if (themeBtn) themeBtn.textContent = '☀️';
}

function toggleTheme() {
    /* toggle() returns true if class was added, false if removed */
    const isDark = document.body.classList.toggle('dark');
    if (themeBtn) themeBtn.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

if (themeBtn) {
    themeBtn.addEventListener('click', toggleTheme);
}

function initTimeline() {
    const timeline = document.querySelector('.timeline');
    /* Return early if timeline doesn't exist on this page,
       prevents a crash since script.js runs on every page */
    if (!timeline) return;

    /* One listener on the <ul> handles all item clicks (event delegation).
       event.target is whatever was actually clicked, .closest() walks
       up the DOM from there to find the parent .timeline-item */
    timeline.addEventListener('click', function(event) {
        const item = event.target.closest('.timeline-item');
        if (!item) return;
        const isExpanded = item.classList.contains('expanded');
        item.classList.toggle('expanded');
        item.setAttribute('aria-expanded', String(!isExpanded));
    });
}

initTimeline();

function filterProjects(activeTags) {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(function(card) {
        const cardTags = card.dataset.tags ? card.dataset.tags.split(' ') : [];
        const show = activeTags.includes('all') || activeTags.some(function(t) { return cardTags.includes(t); });
        card.classList.toggle('hidden', !show);
    });

    /* Update the URL with ?tags=js,css so filtered views are bookmarkable */
    const params = new URLSearchParams(window.location.search);
    if (activeTags.includes('all')) {
        params.delete('tags');
    } else {
        params.set('tags', activeTags.join(','));
    }
    const newUrl = window.location.pathname + (params.toString() ? '?' + params.toString() : '');
    /* pushState updates URL without reloading the page */
    history.pushState({ tags: activeTags }, '', newUrl);
}

const filterBar = document.querySelector('.filter-bar');
if (filterBar) {
    let active = ['all'];

    const params = new URLSearchParams(window.location.search);
    const urlTags = params.get('tags');
    if (urlTags) {
        active = urlTags.split(',');
        filterBar.querySelectorAll('.filter-btn').forEach(function(btn) {
            btn.classList.toggle('active', active.includes(btn.dataset.tag));
        });
        filterProjects(active);
    }

    filterBar.addEventListener('click', function(e) {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        const tag = btn.dataset.tag;

        if (tag === 'all') {
            active = ['all'];
        } else {
            active = active.filter(function(t) { return t !== 'all'; });
            if (active.includes(tag)) {
                active = active.filter(function(t) { return t !== tag; });
            } else {
                active.push(tag);
            }
            if (active.length === 0) active = ['all'];
        }

        filterBar.querySelectorAll('.filter-btn').forEach(function(b) {
            b.classList.toggle('active', active.includes(b.dataset.tag));
        });

        filterProjects(active);
    });

    /* popstate fires when user hits browser back/forward, restores
       the filter state saved in pushState above */
    window.addEventListener('popstate', function(e) {
        const restoredTags = (e.state && e.state.tags) ? e.state.tags : ['all'];
        active = restoredTags;
        filterBar.querySelectorAll('.filter-btn').forEach(function(b) {
            b.classList.toggle('active', active.includes(b.dataset.tag));
        });
        filterProjects(active);
    });
}

const submitBtn = document.getElementById('submitBtn');
if (submitBtn) {
    submitBtn.addEventListener('click', function() {
        const nameInput  = document.getElementById('nameInput');
        const emailInput = document.getElementById('emailInput');
        const msgInput   = document.getElementById('msgInput');

        const nameGroup  = document.getElementById('nameGroup');
        const emailGroup = document.getElementById('emailGroup');
        const msgGroup   = document.getElementById('msgGroup');

        let valid = true;

        if (!nameInput.value.trim()) {
            nameGroup.classList.add('error');
            valid = false;
        } else {
            nameGroup.classList.remove('error');
        }

        /* Regex checks for: something@something.something */
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
            emailGroup.classList.add('error');
            valid = false;
        } else {
            emailGroup.classList.remove('error');
        }

        if (!msgInput.value.trim()) {
            msgGroup.classList.add('error');
            valid = false;
        } else {
            msgGroup.classList.remove('error');
        }

        if (valid) {
            document.getElementById('contactFormWrapper').style.display = 'none';
            document.getElementById('formSuccess').classList.add('visible');
        }
    });
}

const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length > 0) {
    /* IntersectionObserver fires the callback whenever a watched element
       enters/exits the viewport, threshold:0.12 means 12% visible triggers it */
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealEls.forEach(function(el) { observer.observe(el); });
}