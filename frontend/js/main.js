const API_BASE_URL = `${window.location.origin}/Netflix/backend/api`;
const ASSET_PREFIX = window.location.pathname.toLowerCase().includes('/frontend/') ? '' : 'frontend/';
const FALLBACK_POSTER = `${ASSET_PREFIX}assets/img/bg.jpg`;
const DEFAULT_TRAILER = 'https://www.youtube.com/embed/b9EkMc79ZSU?autoplay=1&rel=0';

const trailerMap = {
    'the shawshank redemption': 'https://www.youtube.com/embed/PLl99DlL6b4?autoplay=1&rel=0',
    'the dark knight': 'https://www.youtube.com/embed/EXeTwQWrcwY?autoplay=1&rel=0',
    'inception': 'https://www.youtube.com/embed/YoHD9XEInc0?autoplay=1&rel=0',
    'pulp fiction': 'https://www.youtube.com/embed/s7EdQ4FqbhY?autoplay=1&rel=0',
    'forrest gump': 'https://www.youtube.com/embed/bLvqoHBptjg?autoplay=1&rel=0',
    'stranger things': 'https://www.youtube.com/embed/b9EkMc79ZSU?autoplay=1&rel=0',
    'breaking bad': 'https://www.youtube.com/embed/HhesaQXLuRY?autoplay=1&rel=0',
    'the office': 'https://www.youtube.com/embed/LHOtME2DL4g?autoplay=1&rel=0',
    'game of thrones': 'https://www.youtube.com/embed/KPLWWIOCOOQ?autoplay=1&rel=0',
    'the crown': 'https://www.youtube.com/embed/JWtnJjn6ng0?autoplay=1&rel=0'
};

const translations = {
    en: {
        heroTitle: 'Unlimited movies, TV shows and more',
        heroSubtitle: 'Watch anywhere. Cancel anytime.',
        heroSubcopy: 'Ready to watch? Pick something from trending now.',
        playBtn: 'Play Trailer',
        moviesHeading: 'Trending Movies',
        showsHeading: 'Trending TV Shows',
        loadingMovies: 'Loading movies...',
        loadingShows: 'Loading TV shows...',
        trailerTitle: 'Trailer',
        authTitle: 'Sign in to continue',
        authSub: 'Please enter valid account credentials to enter the site.',
        emailLabel: 'Email',
        passwordLabel: 'Password',
        signInBtn: 'Sign In',
        signInTopBtn: 'Sign In',
        logoutBtn: 'Logout',
        watchTrailerBtn: 'Watch Trailer',
        switchToSignup: 'Create new account',
        switchToSignin: 'Already have an account? Sign in',
        signupBtn: 'Sign Up',
        signupTitle: 'Create your account',
        signupSub: 'Use any email and password to register instantly.',
        invalidCreds: 'Invalid credentials. Access denied.',
        signupSuccess: 'Account created successfully. Please sign in now.',
        signupFailed: 'Unable to create account. Try another email.',
        signingIn: 'Signing in...',
        signingUp: 'Creating account...'
    },
    hi: {
        heroTitle: 'अनलिमिटेड फ़िल्में, टीवी शो और बहुत कुछ',
        heroSubtitle: 'कहीं भी देखें। कभी भी रद्द करें।',
        heroSubcopy: 'देखने के लिए तैयार हैं? ट्रेंडिंग में से चुनें।',
        playBtn: 'ट्रेलर चलाएँ',
        moviesHeading: 'ट्रेंडिंग फ़िल्में',
        showsHeading: 'ट्रेंडिंग टीवी शोज़',
        loadingMovies: 'फ़िल्में लोड हो रही हैं...',
        loadingShows: 'टीवी शोज़ लोड हो रहे हैं...',
        trailerTitle: 'ट्रेलर',
        authTitle: 'जारी रखने के लिए साइन इन करें',
        authSub: 'साइट में प्रवेश के लिए मान्य अकाउंट दर्ज करें।',
        emailLabel: 'ईमेल',
        passwordLabel: 'पासवर्ड',
        signInBtn: 'साइन इन',
        signInTopBtn: 'साइन इन',
        logoutBtn: 'लॉगआउट',
        watchTrailerBtn: 'ट्रेलर देखें',
        switchToSignup: 'नया अकाउंट बनाएं',
        switchToSignin: 'पहले से अकाउंट है? साइन इन करें',
        signupBtn: 'साइन अप',
        signupTitle: 'अपना अकाउंट बनाएं',
        signupSub: 'किसी भी ईमेल और पासवर्ड से तुरंत रजिस्टर करें।',
        invalidCreds: 'गलत जानकारी। प्रवेश अस्वीकृत।',
        signupSuccess: 'अकाउंट सफलतापूर्वक बन गया। अब साइन इन करें।',
        signupFailed: 'अकाउंट नहीं बन सका। कोई दूसरा ईमेल आज़माएँ।',
        signingIn: 'साइन इन हो रहा है...',
        signingUp: 'अकाउंट बनाया जा रहा है...'
    }
};

let currentLanguage = 'en';
let authMode = 'signin';
let selectedTrailerUrl = DEFAULT_TRAILER;
let selectedTrailerTitle = 'Stranger Things Trailer';

document.addEventListener('DOMContentLoaded', () => {
    setupLanguage();
    setupButtons();
    setupAuthGate();
    openAuthModal();
});

function setupLanguage() {
    const selector = document.getElementById('language-select');
    selector?.addEventListener('change', (event) => {
        currentLanguage = event.target.value;
        applyLanguage();
    });
    applyLanguage();
}

function applyLanguage() {
    const dict = translations[currentLanguage] || translations.en;

    document.querySelectorAll('[data-i18n]').forEach((node) => {
        const key = node.getAttribute('data-i18n');
        if (dict[key]) {
            node.textContent = dict[key];
        }
    });

    const topSignIn = document.getElementById('btn-signin');
    if (topSignIn && !topSignIn.classList.contains('hidden')) {
        topSignIn.textContent = dict.signInTopBtn;
    }

    const logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) {
        logoutBtn.textContent = dict.logoutBtn;
    }

    const submitBtn = document.getElementById('auth-submit-btn');
    const toggleBtn = document.getElementById('auth-toggle-btn');
    const authTitle = document.getElementById('auth-title');
    const authSub = document.querySelector('.auth-sub');

    if (authMode === 'signup') {
        if (submitBtn) submitBtn.textContent = dict.signupBtn;
        if (toggleBtn) toggleBtn.textContent = dict.switchToSignin;
        if (authTitle) authTitle.textContent = dict.signupTitle;
        if (authSub) authSub.textContent = dict.signupSub;
    } else {
        if (submitBtn) submitBtn.textContent = dict.signInBtn;
        if (toggleBtn) toggleBtn.textContent = dict.switchToSignup;
        if (authTitle) authTitle.textContent = dict.authTitle;
        if (authSub) authSub.textContent = dict.authSub;
    }
}

function setupButtons() {
    document.getElementById('btn-signin')?.addEventListener('click', openAuthModal);
    document.getElementById('btn-logout')?.addEventListener('click', logoutUser);

    document.getElementById('btn-play')?.addEventListener('click', () => {
        selectedTrailerUrl = trailerMap['stranger things'] || DEFAULT_TRAILER;
        selectedTrailerTitle = 'Stranger Things Trailer';
        openTrailerModal(selectedTrailerTitle);
    });

    document.getElementById('detail-close')?.addEventListener('click', hideDetailModal);
    document.getElementById('detail-modal')?.addEventListener('click', (event) => {
        if (event.target.id === 'detail-modal') hideDetailModal();
    });

    document.getElementById('detail-watch-trailer')?.addEventListener('click', () => {
        hideDetailModal();
        openTrailerModal(selectedTrailerTitle);
    });

    document.getElementById('trailer-close')?.addEventListener('click', closeTrailerModal);
    document.getElementById('trailer-modal')?.addEventListener('click', (event) => {
        if (event.target.id === 'trailer-modal') closeTrailerModal();
    });

    document.getElementById('auth-toggle-btn')?.addEventListener('click', toggleAuthMode);
}

function setupAuthGate() {
    const form = document.getElementById('auth-form');
    const messageNode = document.getElementById('auth-message');

    form?.addEventListener('submit', async (event) => {
        event.preventDefault();

        const email = document.getElementById('auth-email')?.value?.trim();
        const password = document.getElementById('auth-password')?.value || '';

        if (!email || !password) {
            return;
        }

        if (authMode === 'signup') {
            await handleSignup(email, password, messageNode);
            return;
        }

        await handleSignin(email, password, messageNode);
    });
}

async function handleSignin(email, password, messageNode) {
    messageNode.textContent = translations[currentLanguage].signingIn;
    messageNode.className = 'auth-message';

    try {
        const response = await fetch(`${API_BASE_URL}/auth.php?action=login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            messageNode.textContent = translations[currentLanguage].invalidCreds;
            messageNode.className = 'auth-message error';
            return;
        }

        onAuthSuccess(result.user, messageNode);
    } catch {
        messageNode.textContent = 'Server unavailable. Try again.';
        messageNode.className = 'auth-message error';
    }
}

async function handleSignup(email, password, messageNode) {
    messageNode.textContent = translations[currentLanguage].signingUp;
    messageNode.className = 'auth-message';

    try {
        const response = await fetch(`${API_BASE_URL}/auth.php?action=signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            messageNode.textContent = result.message || translations[currentLanguage].signupFailed;
            messageNode.className = 'auth-message error';
            return;
        }

        messageNode.textContent = translations[currentLanguage].signupSuccess;
        messageNode.className = 'auth-message success';
        authMode = 'signin';
        applyLanguage();
    } catch {
        messageNode.textContent = translations[currentLanguage].signupFailed;
        messageNode.className = 'auth-message error';
    }
}

function onAuthSuccess(user, messageNode) {
    messageNode.textContent = `Welcome ${user.first_name || user.email}`;
    messageNode.className = 'auth-message success';

    setTimeout(() => {
        closeAuthModal();
        loadMovies();
        loadTVShows();
        hideTopSignInButton();
        showLogoutButton();
    }, 250);
}

function hideTopSignInButton() {
    const topSignIn = document.getElementById('btn-signin');
    if (!topSignIn) return;
    topSignIn.classList.add('hidden');
}

function showTopSignInButton() {
    const topSignIn = document.getElementById('btn-signin');
    if (!topSignIn) return;
    topSignIn.classList.remove('hidden');
    topSignIn.textContent = translations[currentLanguage].signInTopBtn;
}

function showLogoutButton() {
    const logoutBtn = document.getElementById('btn-logout');
    if (!logoutBtn) return;
    logoutBtn.classList.remove('hidden');
}

function hideLogoutButton() {
    const logoutBtn = document.getElementById('btn-logout');
    if (!logoutBtn) return;
    logoutBtn.classList.add('hidden');
}

function logoutUser() {
    localStorage.removeItem('netflixUser');
    closeTrailerModal();
    hideDetailModal();
    showTopSignInButton();
    hideLogoutButton();
    authMode = 'signin';
    applyLanguage();

    const form = document.getElementById('auth-form');
    const messageNode = document.getElementById('auth-message');
    if (form) form.reset();
    if (messageNode) {
        messageNode.textContent = 'Please sign in again.';
        messageNode.className = 'auth-message';
    }

    openAuthModal();
}

function toggleAuthMode() {
    authMode = authMode === 'signin' ? 'signup' : 'signin';
    applyLanguage();

    const messageNode = document.getElementById('auth-message');
    if (messageNode) {
        messageNode.textContent = authMode === 'signup'
            ? 'Create your account to continue.'
            : 'Use demo account if needed: demo@netflix.com / password123';
        messageNode.className = 'auth-message';
    }
}

function openAuthModal() {
    const authModal = document.getElementById('auth-modal');
    if (!authModal) return;

    document.body.classList.add('auth-locked');
    authModal.classList.add('open');
    authModal.setAttribute('aria-hidden', 'false');
}

function closeAuthModal() {
    const authModal = document.getElementById('auth-modal');
    if (!authModal) return;

    authModal.classList.remove('open');
    authModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('auth-locked');
}

function openTrailerModal(customTitle) {
    if (document.body.classList.contains('auth-locked')) {
        openAuthModal();
        return;
    }

    const modal = document.getElementById('trailer-modal');
    const frame = document.getElementById('trailer-frame');
    const titleNode = document.getElementById('trailer-title');

    if (!modal || !frame || !titleNode) return;

    if (customTitle) {
        titleNode.textContent = customTitle;
    }

    frame.src = selectedTrailerUrl || DEFAULT_TRAILER;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

function closeTrailerModal() {
    const modal = document.getElementById('trailer-modal');
    const frame = document.getElementById('trailer-frame');

    if (!modal || !frame) return;

    frame.src = '';
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
}

async function loadMovies() {
    const container = document.getElementById('movies-container');
    if (!container) return;

    try {
        const response = await fetch(`${API_BASE_URL}/movies.php?action=getAll`);
        const result = await response.json();
        if (!result.success) throw new Error(result.message || 'Failed to load movies');
        renderCards(container, result.data, 'movie');
    } catch {
        container.innerHTML = '<p class="status">Could not load movies right now.</p>';
    }
}

async function loadTVShows() {
    const container = document.getElementById('tvshows-container');
    if (!container) return;

    try {
        const response = await fetch(`${API_BASE_URL}/tvshows.php?action=getAll`);
        const result = await response.json();
        if (!result.success) throw new Error(result.message || 'Failed to load TV shows');
        renderCards(container, result.data, 'show');
    } catch {
        container.innerHTML = '<p class="status">Could not load TV shows right now.</p>';
    }
}

function renderCards(container, items, type) {
    if (!Array.isArray(items) || items.length === 0) {
        container.innerHTML = '<p class="status">No content available yet.</p>';
        return;
    }

    const html = items
        .map((item) => {
            const title = escapeHtml(item.title || 'Untitled');
            const rating = item.rating ? Number(item.rating).toFixed(1) : 'N/A';
            const year = item.release_year || 'N/A';
            const extra = type === 'show' ? `${item.seasons || 0} seasons` : `${year}`;
            const poster = getPosterForItem(item, type);
            const description = escapeHtml(getFullDescription(item));
            const trailer = getTrailerForTitle(item.title || '');

            return `
                <article class="card" data-title="${title}" data-desc="${description}" data-meta="Rating: ${rating}/10 | ${extra}" data-trailer="${trailer}">
                    <img src="${poster}" alt="${title}" loading="lazy" onerror="this.src='${FALLBACK_POSTER}'" />
                    <div class="card-body">
                        <h3 class="card-title">${title}</h3>
                        <p class="meta">⭐ ${rating}/10 • ${extra}</p>
                        <p class="card-desc">${description}</p>
                    </div>
                </article>
            `;
        })
        .join('');

    container.innerHTML = html;

    container.querySelectorAll('.card').forEach((card) => {
        card.addEventListener('click', () => {
            if (document.body.classList.contains('auth-locked')) {
                openAuthModal();
                return;
            }

            selectedTrailerUrl = card.dataset.trailer || DEFAULT_TRAILER;
            selectedTrailerTitle = `${card.dataset.title || 'Trailer'} Trailer`;
            showDetailModal(card.dataset.title || 'Details', `${card.dataset.meta}\n\n${card.dataset.desc}`);
        });
    });
}

function showDetailModal(title, message) {
    const modal = document.getElementById('detail-modal');
    const modalTitle = document.getElementById('detail-title');
    const modalMessage = document.getElementById('detail-message');

    if (!modal || !modalTitle || !modalMessage) return;

    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

function hideDetailModal() {
    const modal = document.getElementById('detail-modal');
    if (!modal) return;

    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
}

function getTrailerForTitle(title) {
    const key = (title || '').toLowerCase().trim();
    return trailerMap[key] || DEFAULT_TRAILER;
}

function getPosterForItem(item, type) {
    if (item.poster_url && item.poster_url.trim()) {
        return item.poster_url;
    }

    const title = (item.title || '').toLowerCase().trim();

    const moviePosterMap = {
        'the shawshank redemption': 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
        'the dark knight': 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
        'inception': 'https://image.tmdb.org/t/p/w500/8IB2e4r4oVhHnANbnm7O3Tj6tF8.jpg',
        'pulp fiction': 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
        'forrest gump': 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg'
    };

    const showPosterMap = {
        'stranger things': 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',
        'breaking bad': 'https://image.tmdb.org/t/p/w500/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg',
        'the office': 'https://image.tmdb.org/t/p/w500/qWnJzyZhyy74gjpSjIXWmuk0ifX.jpg',
        'game of thrones': 'https://image.tmdb.org/t/p/w500/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg',
        'the crown': 'https://image.tmdb.org/t/p/w500/1M876KPjulVwppEpldhdc8V4o68.jpg'
    };

    if (type === 'show' && showPosterMap[title]) {
        return showPosterMap[title];
    }

    if (type === 'movie' && moviePosterMap[title]) {
        return moviePosterMap[title];
    }

    return FALLBACK_POSTER;
}

function getFullDescription(item) {
    const title = (item.title || '').toLowerCase().trim();
    const fromDb = (item.description || '').trim();

    const descriptionMap = {
        'the shawshank redemption': 'Two imprisoned men, Andy Dufresne and Ellis Boyd Redding, bond over years in prison and find redemption through acts of decency, hope, and perseverance in one of cinema\'s most powerful dramas.',
        'the dark knight': 'Batman faces his greatest psychological and moral test when the Joker unleashes chaos across Gotham, forcing Bruce Wayne to confront what sacrifice truly means to protect his city.',
        'inception': 'Dom Cobb, a skilled thief who steals secrets through dream-sharing technology, is offered a chance to erase his criminal past by performing inception: planting an idea into a target\'s subconscious.',
        'pulp fiction': 'Interwoven stories of crime in Los Angeles follow hitmen, a boxer, and a gangster\'s wife through dark humor, violence, and unforgettable dialogue in this iconic nonlinear classic.',
        'forrest gump': 'Forrest Gump, a kind-hearted man with a simple outlook, unexpectedly influences major historical events while pursuing love, friendship, and purpose across decades of American life.',
        'stranger things': 'In a small town, a boy\'s disappearance reveals secret experiments, terrifying supernatural forces, and a mysterious girl with extraordinary powers, drawing a group of kids into a dangerous adventure.',
        'breaking bad': 'A struggling chemistry teacher diagnosed with cancer turns to manufacturing methamphetamine with a former student, setting off a transformation from family man to ruthless criminal mastermind.',
        'the office': 'A mockumentary-style comedy that follows the daily lives of employees at Dunder Mifflin, where awkward leadership, eccentric coworkers, and heartfelt moments define office life.',
        'game of thrones': 'Noble families vie for control of the Iron Throne while ancient threats rise in the North, blending political intrigue, epic battles, and shifting alliances in a brutal fantasy world.',
        'the crown': 'A historical drama chronicling Queen Elizabeth II\'s reign, exploring political crises, royal family tensions, and the personal sacrifices behind one of the world\'s most famous institutions.'
    };

    if (descriptionMap[title]) {
        return descriptionMap[title];
    }

    if (!fromDb) {
        return 'No description available.';
    }

    return fromDb;
}

function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}
