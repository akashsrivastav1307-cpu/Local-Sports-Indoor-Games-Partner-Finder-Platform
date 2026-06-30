// Local Sports & Indoor Games Partner Finder Platform - Application Controller

// --- DATABASE AND STATE MANAGEMENT ---
let db = {
    users: [],
    games: [],
    playRequests: [],
    communities: [],
    currentUser: null
};

const DB_KEY = 'sports_finder_db';
const SESSION_KEY = 'sports_finder_session';

// Initialize and Seed Database if empty
function initDatabase() {
    const savedDb = localStorage.getItem(DB_KEY);
    if (savedDb) {
        try {
            db = JSON.parse(savedDb);
        } catch (e) {
            console.error("Error reading database, resetting...", e);
            seedDatabase();
        }
    } else {
        seedDatabase();
    }

    // Check session
    const savedSession = sessionStorage.getItem(SESSION_KEY);
    if (savedSession) {
        try {
            const userId = JSON.parse(savedSession);
            db.currentUser = db.users.find(u => u.id === userId) || null;
        } catch (e) {
            console.error("Error parsing session", e);
        }
    }
}

function saveDatabase() {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
    if (db.currentUser) {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(db.currentUser.id));
    } else {
        sessionStorage.removeItem(SESSION_KEY);
    }
}

function seedDatabase() {
    db.games = [
        { id: 'chess', name: 'Chess', icon: '♟️', category: 'indoor' },
        { id: 'carrom', name: 'Carrom', icon: '🔘', category: 'indoor' },
        { id: 'cards', name: 'Cards / Board Games', icon: '🃏', category: 'indoor' },
        { id: 'badminton', name: 'Badminton', icon: '🏸', category: 'outdoor' },
        { id: 'table_tennis', name: 'Table Tennis', icon: '🏓', category: 'indoor' },
        { id: 'tennis', name: 'Lawn Tennis', icon: '🎾', category: 'outdoor' },
        { id: 'volleyball', name: 'Volleyball', icon: '🏐', category: 'outdoor' },
        { id: 'board_games', name: 'Monopoly / Ludo', icon: '🎲', category: 'indoor' }
    ];

    db.users = [
        {
            id: 'admin-1',
            username: 'admin',
            password: 'password123',
            name: 'Aishwarya Roy',
            email: 'admin@sportsfinder.com',
            gender: 'female',
            isAdmin: true,
            avatar: 'AR',
            location: 'Society clubhouse',
            games: ['chess', 'table_tennis'],
            skillLevel: 'advanced',
            availability: ['sat-morning', 'sun-morning', 'wed-evening'],
            contactInfo: '+91 98765 43210',
            bio: 'Admin & Table Tennis Enthusiast.',
            safetySettings: { sameGenderOnly: false, hideContactDetails: false }
        },
        {
            id: 'user-2',
            username: 'priya_k',
            password: 'password123',
            name: 'Priya Kapoor',
            email: 'priya@gmail.com',
            gender: 'female',
            isAdmin: false,
            avatar: 'PK',
            location: 'Society clubhouse',
            games: ['chess', 'carrom', 'table_tennis'],
            skillLevel: 'intermediate',
            availability: ['mon-evening', 'wed-evening', 'fri-evening'],
            contactInfo: '+91 87654 32109',
            bio: 'Love cozy carrom evenings and strategy in chess. Looking for partners nearby.',
            safetySettings: { sameGenderOnly: true, hideContactDetails: true }
        },
        {
            id: 'user-3',
            username: 'neha_sharma',
            password: 'password123',
            name: 'Neha Sharma',
            email: 'neha@outlook.com',
            gender: 'female',
            isAdmin: false,
            avatar: 'NS',
            location: 'Local ground',
            games: ['badminton', 'tennis'],
            skillLevel: 'advanced',
            availability: ['sat-morning', 'sun-morning', 'sat-afternoon'],
            contactInfo: '+91 76543 21098',
            bio: 'Active outdoor player. Looking for friendly badminton single sets on weekends!',
            safetySettings: { sameGenderOnly: false, hideContactDetails: false }
        },
        {
            id: 'user-4',
            username: 'ananya_v',
            password: 'password123',
            name: 'Ananya Verma',
            email: 'ananya@yahoo.com',
            gender: 'female',
            avatar: 'AV',
            location: 'Home',
            games: ['chess', 'cards'],
            skillLevel: 'beginner',
            availability: ['tue-afternoon', 'thu-afternoon'],
            contactInfo: '+91 65432 10987',
            bio: 'Beginner chess player. Interested in learning and casual board games at home or terrace.',
            safetySettings: { sameGenderOnly: true, hideContactDetails: true }
        },
        {
            id: 'user-5',
            username: 'aditya_s',
            password: 'password123',
            name: 'Aditya Singh',
            email: 'aditya@gmail.com',
            gender: 'male',
            avatar: 'AS',
            location: 'Local ground',
            games: ['badminton', 'volleyball', 'table_tennis'],
            skillLevel: 'intermediate',
            availability: ['sat-evening', 'sun-evening', 'wed-evening'],
            contactInfo: '+91 99988 87766',
            bio: 'Recreational volleyball and badminton player. Always ready for a quick match.',
            safetySettings: { sameGenderOnly: false, hideContactDetails: false }
        },
        {
            id: 'user-6',
            username: 'meera_nair',
            password: 'password123',
            name: 'Meera Nair',
            email: 'meera@nair.com',
            gender: 'female',
            avatar: 'MN',
            location: 'Society clubhouse',
            games: ['table_tennis', 'carrom'],
            skillLevel: 'beginner',
            availability: ['mon-morning', 'wed-morning', 'fri-morning'],
            contactInfo: '+91 88877 66554',
            bio: 'Retiree, seeking light recreation and carrom double partners in the mornings.',
            safetySettings: { sameGenderOnly: false, hideContactDetails: false }
        }
    ];

    db.playRequests = [
        {
            id: 'req-1',
            senderId: 'user-2', // Priya Kapoor
            receiverId: 'admin-1', // Aishwarya
            gameId: 'table_tennis',
            location: 'Society clubhouse',
            status: 'accepted',
            dateCreated: '2026-06-25T14:32:00.000Z',
            scheduleTime: 'Wednesday Evening',
            message: 'Hey Aishwarya, up for a quick TT session at the tower club?'
        },
        {
            id: 'req-2',
            senderId: 'user-3', // Neha
            receiverId: 'user-5', // Aditya
            gameId: 'badminton',
            location: 'Local ground',
            status: 'pending',
            dateCreated: '2026-06-29T18:10:00.000Z',
            scheduleTime: 'Saturday Morning',
            message: 'Hello! I noticed you play intermediate/advanced badminton. Let\'s play!'
        },
        {
            id: 'req-3',
            senderId: 'user-6', // Meera
            receiverId: 'user-2', // Priya
            gameId: 'carrom',
            location: 'Society clubhouse',
            status: 'pending',
            dateCreated: '2026-06-30T07:00:00.000Z',
            scheduleTime: 'Monday Morning',
            message: 'Hi Priya, we are organizing a quick carrom board doubles game, care to join?'
        }
    ];

    db.communities = [
        {
            id: 'comm-1',
            name: 'Grand Heights Clubhouse Players',
            description: 'A community group for residents of Grand Heights. We schedule table tennis, carrom, and board game sessions every week.',
            membersCount: 18,
            creatorId: 'admin-1',
            creatorName: 'Aishwarya Roy',
            sessions: [
                { id: 'sess-1', title: 'Weekend Table Tennis League', time: 'Saturday at 5:00 PM', location: 'Block B Clubhouse', participants: ['Aishwarya Roy', 'Priya Kapoor'] },
                { id: 'sess-2', title: 'Wednesday Board Games Mixer', time: 'Wednesday at 7:00 PM', location: 'Lounge Hall', participants: ['Priya Kapoor'] }
            ],
            members: ['admin-1', 'user-2', 'user-6']
        },
        {
            id: 'comm-2',
            name: 'Shanti Vihar Badminton Club',
            description: 'For anyone interested in outdoor sports, especially badminton singles and doubles, in Shanti Vihar local grounds.',
            membersCount: 24,
            creatorId: 'user-3',
            creatorName: 'Neha Sharma',
            sessions: [
                { id: 'sess-3', title: 'Sunday Morning Singles Run', time: 'Sunday at 7:00 AM', location: 'Main Ground Court 2', participants: ['Neha Sharma', 'Aditya Singh'] }
            ],
            members: ['user-3', 'user-5']
        }
    ];

    saveDatabase();
}

// --- SPA ROUTER ---
const routes = {
    'landing': { auth: false, navItem: null },
    'auth': { auth: false, navItem: null },
    'dashboard': { auth: true, navItem: 'nav-dash' },
    'finder': { auth: true, navItem: 'nav-find' },
    'requests': { auth: true, navItem: 'nav-req' },
    'communities': { auth: true, navItem: 'nav-comm' },
    'profile': { auth: true, navItem: null },
    'admin': { auth: true, adminOnly: true, navItem: 'nav-admin' }
};

let currentRoute = 'landing';

function navigateTo(routeId) {
    if (!routes[routeId]) {
        console.error("Unknown route:", routeId);
        return;
    }

    // Check authentication requirements
    if (routes[routeId].auth && !db.currentUser) {
        showToast('warning', 'Please login or register to access that page.');
        navigateTo('auth');
        return;
    }

    // Check admin requirements
    if (routes[routeId].adminOnly && (!db.currentUser || !db.currentUser.isAdmin)) {
        showToast('error', 'Access denied. Administrator privileges required.');
        navigateTo('dashboard');
        return;
    }

    currentRoute = routeId;
    window.location.hash = routeId;

    // Toggle active section in UI
    document.querySelectorAll('.app-section').forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(`section-${routeId}`);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Update Navigation item active class
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    const activeNavId = routes[routeId].navItem;
    if (activeNavId) {
        const navEl = document.getElementById(activeNavId);
        if (navEl) navEl.classList.add('active');
    }

    // Trigger page-specific loads
    onRouteLoaded(routeId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function onRouteLoaded(routeId) {
    updateHeaderUI();
    
    switch (routeId) {
        case 'landing':
            renderLandingStats();
            break;
        case 'dashboard':
            renderDashboard();
            break;
        case 'finder':
            initFinderFilters();
            renderPlayersList();
            break;
        case 'profile':
            loadProfileEditor();
            break;
        case 'requests':
            renderRequestsBoard();
            break;
        case 'communities':
            renderCommunities();
            break;
        case 'admin':
            renderAdminPanel();
            break;
    }
}

// --- VIEW CONTROLLERS & RENDERING ---

// Header UI Logic
function updateHeaderUI() {
    const userWidget = document.getElementById('header-user-widget');
    const authWidget = document.getElementById('header-auth-widget');
    const headerAdminItem = document.getElementById('nav-admin');

    // Admin nav item visibility
    if (db.currentUser && db.currentUser.isAdmin) {
        headerAdminItem.style.display = 'block';
    } else {
        headerAdminItem.style.display = 'none';
    }

    if (db.currentUser) {
        authWidget.style.display = 'none';
        userWidget.style.display = 'flex';
        
        // Count pending incoming play requests
        const pendingCount = db.playRequests.filter(r => r.receiverId === db.currentUser.id && r.status === 'pending').length;
        const badge = document.getElementById('notif-badge');
        if (pendingCount > 0) {
            badge.style.display = 'flex';
            badge.textContent = pendingCount;
        } else {
            badge.style.display = 'none';
        }

        // Set avatar name
        document.getElementById('header-avatar-name').textContent = db.currentUser.name;
        document.getElementById('header-avatar-circle').textContent = db.currentUser.avatar;
    } else {
        authWidget.style.display = 'flex';
        userWidget.style.display = 'none';
    }
}

// Landing Page controller
function renderLandingStats() {
    // Populate stats
    document.getElementById('landing-stat-users').textContent = db.users.length;
    document.getElementById('landing-stat-requests').textContent = db.playRequests.length;
    const acceptedCount = db.playRequests.filter(r => r.status === 'accepted').length;
    document.getElementById('landing-stat-matches').textContent = acceptedCount;

    // Populate game grid list preview
    const gamesGrid = document.getElementById('landing-games-grid');
    if (gamesGrid) {
        gamesGrid.innerHTML = db.games.slice(0, 6).map(g => {
            const count = db.users.filter(u => u.games.includes(g.id)).length;
            return `
                <div class="game-item-card" onclick="exploreGame('${g.id}')">
                    <span class="game-item-icon">${g.icon}</span>
                    <h4>${g.name}</h4>
                    <span>${count} Active Players</span>
                </div>
            `;
        }).join('');
    }
}

function exploreGame(gameId) {
    if (!db.currentUser) {
        showToast('info', 'Please sign in to find partners.');
        navigateTo('auth');
        return;
    }
    navigateTo('finder');
    // Pre-check game filter
    const checkbox = document.querySelector(`.filter-checkbox-list input[value="${gameId}"]`);
    if (checkbox) {
        checkbox.checked = true;
        renderPlayersList();
    }
}

// Dashboard Page controller
function renderDashboard() {
    const user = db.currentUser;
    if (!user) return;

    // Welcome banner header text
    document.getElementById('dash-welcome-name').textContent = user.name;
    
    // Calculate personal stats
    const totalRequestsSent = db.playRequests.filter(r => r.senderId === user.id).length;
    const totalRequestsReceived = db.playRequests.filter(r => r.receiverId === user.id).length;
    const confirmedMatches = db.playRequests.filter(r => (r.senderId === user.id || r.receiverId === user.id) && r.status === 'accepted').length;

    document.getElementById('dash-stat-sent').textContent = totalRequestsSent;
    document.getElementById('dash-stat-received').textContent = totalRequestsReceived;
    document.getElementById('dash-stat-confirmed').textContent = confirmedMatches;

    // Populate profile status alert if profile is incomplete
    const completeAlert = document.getElementById('dash-profile-completion-box');
    const hasGames = user.games && user.games.length > 0;
    const hasAvailability = user.availability && user.availability.length > 0;
    
    if (!hasGames || !hasAvailability) {
        completeAlert.style.display = 'block';
    } else {
        completeAlert.style.display = 'none';
    }

    // Populate recent play requests list (incoming & pending)
    const incomingPending = db.playRequests
        .filter(r => r.receiverId === user.id && r.status === 'pending')
        .sort((a,b) => new Date(b.dateCreated) - new Date(a.dateCreated));
    
    const container = document.getElementById('dash-requests-container');
    if (incomingPending.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="padding: 30px 15px;">
                <h4>All caught up!</h4>
                <p>No new pending play requests at this time.</p>
                <button class="btn btn-secondary btn-sm" style="margin-top: 12px;" onclick="navigateTo('finder')">Find Partners</button>
            </div>
        `;
    } else {
        container.innerHTML = incomingPending.slice(0, 3).map(r => {
            const sender = db.users.find(u => u.id === r.senderId) || {};
            const gameObj = db.games.find(g => g.id === r.gameId) || { name: r.gameId, icon: '🎮' };
            return `
                <div class="request-card" style="padding: 16px; margin-bottom: 12px;">
                    <div class="request-player-info">
                        <div class="player-avatar-large" style="width: 40px; height: 40px; font-size: 15px;">${sender.avatar || 'U'}</div>
                        <div class="request-meta-info">
                            <h4 style="font-size: 14px;">${sender.name}</h4>
                            <div class="request-meta-details" style="font-size: 11px; gap: 8px;">
                                <span class="request-detail-item">${gameObj.icon} ${gameObj.name}</span>
                                <span class="request-detail-item">📍 ${r.location}</span>
                            </div>
                        </div>
                    </div>
                    <div class="request-actions">
                        <button class="btn btn-danger btn-sm" onclick="respondToRequest('${r.id}', 'declined')">Decline</button>
                        <button class="btn btn-primary btn-sm" onclick="respondToRequest('${r.id}', 'accepted')">Accept</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Populate recent activities (play history & community alerts)
    const activitiesList = document.getElementById('dash-activities-list');
    const myEvents = db.playRequests.filter(r => (r.senderId === user.id || r.receiverId === user.id) && r.status === 'accepted')
        .sort((a,b) => new Date(b.dateCreated) - new Date(a.dateCreated));
    
    if (myEvents.length === 0) {
        activitiesList.innerHTML = `
            <div class="activity-item">
                <div class="activity-info">
                    <span class="activity-status-dot warning"></span>
                    <div class="activity-details">
                        <span>No matches yet</span>
                        <small>Find partners to set up matches</small>
                    </div>
                </div>
            </div>
        `;
    } else {
        activitiesList.innerHTML = myEvents.slice(0, 3).map(m => {
            const partnerId = m.senderId === user.id ? m.receiverId : m.senderId;
            const partner = db.users.find(u => u.id === partnerId) || {};
            const gameObj = db.games.find(g => g.id === m.gameId) || { name: m.gameId };
            return `
                <div class="activity-item">
                    <div class="activity-info">
                        <span class="activity-status-dot success"></span>
                        <div class="activity-details">
                            <span>Play match with ${partner.name}</span>
                            <small>${gameObj.name} at ${m.location}</small>
                        </div>
                    </div>
                    <small style="color: var(--text-muted);">${m.scheduleTime}</small>
                </div>
            `;
        }).join('');
    }
}

// Finder Explorer Page Controller
let searchFilters = {
    query: '',
    games: [],
    locations: [],
    skillLevels: [],
    availabilitySlots: [],
    womenOnly: false
};

function initFinderFilters() {
    // Populate Game Filters dynamically
    const filterGamesDiv = document.getElementById('filter-games-list');
    filterGamesDiv.innerHTML = db.games.map(g => `
        <label class="checkbox-label">
            <input type="checkbox" name="game-filter" value="${g.id}" onchange="updateFilters()">
            <span>${g.icon} ${g.name}</span>
        </label>
    `).join('');

    // Prepopulate Search query if any
    const searchInput = document.getElementById('search-player-input');
    searchInput.value = searchFilters.query;
    
    // Bind search event
    searchInput.addEventListener('input', (e) => {
        searchFilters.query = e.target.value;
        renderPlayersList();
    });

    // Reset filters object
    searchFilters = {
        query: searchInput.value || '',
        games: [],
        locations: [],
        skillLevels: [],
        availabilitySlots: [],
        womenOnly: false
    };

    // Uncheck and clear inputs in UI
    document.querySelectorAll('.filter-checkbox-list input[type="checkbox"]').forEach(c => {
        c.checked = false;
    });

    // Bind Safety Women Match Toggle
    const safetyToggle = document.getElementById('safety-women-toggle');
    if (safetyToggle) {
        // If current user is female, show and enable the toggle. Otherwise hide it
        if (db.currentUser && db.currentUser.gender === 'female') {
            safetyToggle.closest('.filter-group').style.display = 'block';
            safetyToggle.checked = false;
            safetyToggle.addEventListener('change', (e) => {
                searchFilters.womenOnly = e.target.checked;
                renderPlayersList();
            });
        } else {
            safetyToggle.closest('.filter-group').style.display = 'none';
        }
    }
}

function updateFilters() {
    // Read checkboxes
    searchFilters.games = Array.from(document.querySelectorAll('input[name="game-filter"]:checked')).map(el => el.value);
    searchFilters.locations = Array.from(document.querySelectorAll('input[name="location-filter"]:checked')).map(el => el.value);
    searchFilters.skillLevels = Array.from(document.querySelectorAll('input[name="skill-filter"]:checked')).map(el => el.value);
    
    renderPlayersList();
}

function renderPlayersList() {
    const listContainer = document.getElementById('player-cards-grid');
    const myId = db.currentUser.id;

    // Filter logic
    let players = db.users.filter(u => u.id !== myId && !u.isAdmin);

    // Apply safety filter if checked (Women Matching only)
    if (searchFilters.womenOnly) {
        players = players.filter(u => u.gender === 'female');
    }

    // If opponent has enabled sameGenderOnly, they will only show to users of the same gender
    players = players.filter(u => {
        if (u.safetySettings && u.safetySettings.sameGenderOnly) {
            return u.gender === db.currentUser.gender;
        }
        return true;
    });

    // Match search query
    if (searchFilters.query.trim()) {
        const query = searchFilters.query.toLowerCase().trim();
        players = players.filter(u => 
            u.name.toLowerCase().includes(query) || 
            (u.bio && u.bio.toLowerCase().includes(query))
        );
    }

    // Match games selected
    if (searchFilters.games.length > 0) {
        players = players.filter(u => u.games.some(g => searchFilters.games.includes(g)));
    }

    // Match locations selected
    if (searchFilters.locations.length > 0) {
        players = players.filter(u => searchFilters.locations.includes(u.location));
    }

    // Match skill levels
    if (searchFilters.skillLevels.length > 0) {
        players = players.filter(u => searchFilters.skillLevels.includes(u.skillLevel));
    }

    // Render results
    if (players.length === 0) {
        listContainer.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <h4>No Players Found</h4>
                <p>Try clearing some search filters or adjusting your queries.</p>
            </div>
        `;
        return;
    }

    listContainer.innerHTML = players.map(p => {
        // Find matching sports tags
        const playerGames = db.games.filter(g => p.games.includes(g.id));
        const skillBadgeClass = p.skillLevel === 'advanced' ? 'badge-primary' : p.skillLevel === 'intermediate' ? 'badge-secondary' : 'badge-accent';
        
        // Compact availability summaries
        let availabilityText = p.availability && p.availability.length > 0
            ? `${p.availability.length} active slots`
            : 'Not set';

        return `
            <div class="player-card">
                <div class="player-profile-header">
                    <div class="player-avatar-large">${p.avatar}</div>
                    <div class="player-identity">
                        <h4>${p.name}</h4>
                        <div class="player-location-tag">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            <span>${p.location}</span>
                        </div>
                    </div>
                </div>
                
                <div class="player-info-badges">
                    <span class="badge ${skillBadgeClass}">${p.skillLevel}</span>
                    <span class="badge badge-success">${p.gender}</span>
                </div>
                
                ${p.bio ? `<p style="font-size: 13px; color: var(--text-muted); margin-bottom: 12px; height: 40px; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">${p.bio}</p>` : '<div style="height: 52px;"></div>'}
                
                <div class="player-preferred-games">
                    <label>Preferred Games</label>
                    <div class="games-tag-container">
                        ${playerGames.map(pg => `<span class="game-tag">${pg.icon} ${pg.name}</span>`).join('')}
                    </div>
                </div>
                
                <div class="player-card-footer">
                    <div class="availability-compact">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span>${availabilityText}</span>
                    </div>
                    <button class="btn btn-primary btn-sm" onclick="openRequestModal('${p.id}')">Request Play</button>
                </div>
            </div>
        `;
    }).join('');
}

// Request Match Modal Controller
let selectedTargetPlayerId = null;

function openRequestModal(playerId) {
    const targetPlayer = db.users.find(u => u.id === playerId);
    if (!targetPlayer) return;

    selectedTargetPlayerId = playerId;
    
    // Set Target Name
    document.getElementById('modal-request-recipient-name').textContent = targetPlayer.name;

    // Fill sports options matching BOTH players, or at least the receiver's list
    const commonGamesSelect = document.getElementById('modal-request-game');
    const commonGames = db.games.filter(g => targetPlayer.games.includes(g.id));
    
    commonGamesSelect.innerHTML = commonGames.map(g => `
        <option value="${g.id}">${g.icon} ${g.name}</option>
    `).join('');

    // Prepopulate match location
    const locationSelect = document.getElementById('modal-request-location');
    locationSelect.value = targetPlayer.location;

    // Show availability list options
    const scheduleSelect = document.getElementById('modal-request-time');
    const formatDayTime = (key) => {
        const parts = key.split('-');
        return `${parts[0].charAt(0).toUpperCase() + parts[0].slice(1)} ${parts[1].charAt(0).toUpperCase() + parts[1].slice(1)}`;
    };

    // Calculate overlap availability or show receiver's availability
    let times = targetPlayer.availability || [];
    if (db.currentUser.availability && db.currentUser.availability.length > 0) {
        // filter common slots
        const overlap = times.filter(t => db.currentUser.availability.includes(t));
        if (overlap.length > 0) {
            times = overlap;
        }
    }

    if (times.length === 0) {
        scheduleSelect.innerHTML = `<option value="Flexible Schedule">Flexible / Flexible Scheduling</option>`;
    } else {
        scheduleSelect.innerHTML = times.map(t => `
            <option value="${formatDayTime(t)}">${formatDayTime(t)}</option>
        `).join('');
    }

    document.getElementById('modal-request-message').value = `Hi ${targetPlayer.name}, I'd love to connect for a game! Let me know if you are free.`;

    // Show modal
    document.getElementById('request-modal-overlay').classList.add('active');
}

function closeRequestModal() {
    document.getElementById('request-modal-overlay').classList.remove('active');
    selectedTargetPlayerId = null;
}

function submitPlayRequest(e) {
    if (e) e.preventDefault();
    if (!selectedTargetPlayerId) return;

    const gameId = document.getElementById('modal-request-game').value;
    const location = document.getElementById('modal-request-location').value;
    const scheduleTime = document.getElementById('modal-request-time').value;
    const message = document.getElementById('modal-request-message').value;

    if (!gameId) {
        showToast('error', 'Select a game category first.');
        return;
    }

    // Create entry
    const newRequest = {
        id: 'req-' + Date.now(),
        senderId: db.currentUser.id,
        receiverId: selectedTargetPlayerId,
        gameId: gameId,
        location: location,
        status: 'pending',
        dateCreated: new Date().toISOString(),
        scheduleTime: scheduleTime,
        message: message
    };

    db.playRequests.push(newRequest);
    saveDatabase();

    showToast('success', 'Play request successfully sent!');
    closeRequestModal();
}

// Request status modification actions (Accept/Decline)
function respondToRequest(requestId, status) {
    const req = db.playRequests.find(r => r.id === requestId);
    if (!req) return;

    req.status = status;
    saveDatabase();

    if (status === 'accepted') {
        showToast('success', 'You have accepted the match request!');
    } else {
        showToast('info', 'Match request declined.');
    }

    // Re-render whichever views are active
    if (currentRoute === 'dashboard') {
        renderDashboard();
    } else if (currentRoute === 'requests') {
        renderRequestsBoard();
    }
}

// Play Requests Page Tab controllers
let activeRequestsTab = 'incoming';

function setRequestsTab(tab) {
    activeRequestsTab = tab;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    
    if (tab === 'incoming') document.getElementById('tab-btn-incoming').classList.add('active');
    if (tab === 'sent') document.getElementById('tab-btn-sent').classList.add('active');
    if (tab === 'history') document.getElementById('tab-btn-history').classList.add('active');

    renderRequestsBoard();
}

function renderRequestsBoard() {
    const list = document.getElementById('requests-board-list');
    const user = db.currentUser;
    if (!user) return;

    let items = [];

    if (activeRequestsTab === 'incoming') {
        items = db.playRequests.filter(r => r.receiverId === user.id && r.status === 'pending');
    } else if (activeRequestsTab === 'sent') {
        items = db.playRequests.filter(r => r.senderId === user.id);
    } else if (activeRequestsTab === 'history') {
        items = db.playRequests.filter(r => (r.senderId === user.id || r.receiverId === user.id) && r.status !== 'pending');
    }

    if (items.length === 0) {
        list.innerHTML = `
            <div class="empty-state">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <h4>No requests found here</h4>
                <p>Launch the finder explorer to look for matches or check back later.</p>
                <button class="btn btn-secondary btn-sm" style="margin-top: 15px;" onclick="navigateTo('finder')">Find Players</button>
            </div>
        `;
        return;
    }

    // Sort newer first
    items.sort((a,b) => new Date(b.dateCreated) - new Date(a.dateCreated));

    list.innerHTML = items.map(r => {
        const isSender = r.senderId === user.id;
        const otherUserId = isSender ? r.receiverId : r.senderId;
        const otherUser = db.users.find(u => u.id === otherUserId) || { name: 'Unknown User', avatar: '?' };
        const gameObj = db.games.find(g => g.id === r.gameId) || { name: r.gameId, icon: '🎮' };
        
        let statusBadge = '';
        if (r.status === 'pending') statusBadge = `<span class="status-badge status-pending">Pending</span>`;
        if (r.status === 'accepted') statusBadge = `<span class="status-badge status-accepted">Accepted</span>`;
        if (r.status === 'declined') statusBadge = `<span class="status-badge status-declined">Declined</span>`;

        // Accepted matches reveal safety controls: contact details are shown if match is active
        let coordinationWidget = '';
        if (r.status === 'accepted') {
            const displayContact = (otherUser.safetySettings && otherUser.safetySettings.hideContactDetails)
                ? 'Contact visible to match'
                : (otherUser.contactInfo || 'Not Provided');
            
            coordinationWidget = `
                <div class="play-coordination-panel">
                    <div class="coordination-info">
                        <span><strong>Match Coordination Contact:</strong> ${otherUser.name} (${displayContact})</span>
                        <small style="color: var(--text-muted);">Coordinate via phone call or clubhouse desk.</small>
                    </div>
                    <button class="btn btn-secondary btn-sm" onclick="showToast('info', 'Coordinate directly using phone contact details.')">Message</button>
                </div>
            `;
        }

        return `
            <div style="display:flex; flex-direction:column; gap:8px;">
                <div class="request-card">
                    <div class="request-player-info">
                        <div class="player-avatar-large" style="width: 44px; height: 44px; font-size: 16px;">${otherUser.avatar}</div>
                        <div class="request-meta-info">
                            <h4>${isSender ? `To: ${otherUser.name}` : `From: ${otherUser.name}`}</h4>
                            <div class="request-meta-details">
                                <span class="request-detail-item">${gameObj.icon} ${gameObj.name}</span>
                                <span class="request-detail-item">📍 ${r.location}</span>
                                <span class="request-detail-item">📅 ${r.scheduleTime}</span>
                            </div>
                            <p style="margin-top: 6px; font-size: 13px; font-style: italic; color: var(--text-muted);">"${r.message}"</p>
                        </div>
                    </div>
                    
                    <div class="request-actions">
                        ${!isSender && r.status === 'pending' ? `
                            <button class="btn btn-danger btn-sm" onclick="respondToRequest('${r.id}', 'declined')">Decline</button>
                            <button class="btn btn-primary btn-sm" onclick="respondToRequest('${r.id}', 'accepted')">Accept</button>
                        ` : statusBadge}
                    </div>
                </div>
                ${coordinationWidget}
            </div>
        `;
    }).join('');
}

// Profile Editor Manager Controller
function loadProfileEditor() {
    const user = db.currentUser;
    if (!user) return;

    // Load static values
    document.getElementById('profile-name').value = user.name;
    document.getElementById('profile-email').value = user.email;
    document.getElementById('profile-gender').value = user.gender;
    document.getElementById('profile-location').value = user.location;
    document.getElementById('profile-skill').value = user.skillLevel;
    document.getElementById('profile-contact').value = user.contactInfo || '';
    document.getElementById('profile-bio').value = user.bio || '';

    // Load safety checkboxes
    document.getElementById('profile-safety-gender').checked = user.safetySettings ? user.safetySettings.sameGenderOnly : false;
    document.getElementById('profile-safety-contact').checked = user.safetySettings ? user.safetySettings.hideContactDetails : false;

    // Render game checklists
    const gamesGrid = document.getElementById('profile-games-checklist');
    gamesGrid.innerHTML = db.games.map(g => {
        const isChecked = user.games.includes(g.id) ? 'checked' : '';
        const isActive = isChecked ? 'active' : '';
        return `
            <label class="game-select-box ${isActive}" id="game-box-${g.id}">
                <input type="checkbox" name="profile-game-items" value="${g.id}" ${isChecked} onchange="toggleProfileGameBox('${g.id}')">
                <span class="game-select-icon">${g.icon}</span>
                <span>${g.name}</span>
            </label>
        `;
    }).join('');

    // Render availability matrix (7 days x 3 periods)
    renderAvailabilityGrid();
}

function toggleProfileGameBox(gameId) {
    const checkbox = document.querySelector(`input[name="profile-game-items"][value="${gameId}"]`);
    const box = document.getElementById(`game-box-${gameId}`);
    if (checkbox.checked) {
        box.classList.add('active');
    } else {
        box.classList.remove('active');
    }
}

// 7 days x 3 shifts schedule
const daysOfWeek = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const dayLabels = { mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun' };
const timePeriods = ['morning', 'afternoon', 'evening'];
const timeLabels = { morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening' };

function renderAvailabilityGrid() {
    const gridContainer = document.getElementById('profile-availability-grid');
    const user = db.currentUser;
    const userAvail = user.availability || [];

    let html = `
        <div class="availability-grid-header">
            <div>Shift</div>
            ${daysOfWeek.map(d => `<div class="grid-day-col">${dayLabels[d]}</div>`).join('')}
        </div>
    `;

    timePeriods.forEach(period => {
        html += `<div class="availability-grid-row">`;
        html += `<div class="grid-row-time">${timeLabels[period]}</div>`;
        
        daysOfWeek.forEach(day => {
            const key = `${day}-${period}`;
            const isSelected = userAvail.includes(key) ? 'selected' : '';
            html += `
                <div 
                    class="availability-cell ${isSelected}" 
                    data-slot="${key}" 
                    onclick="toggleAvailabilitySlot('${key}')"
                    title="Toggle ${dayLabels[day]} ${timeLabels[period]}"
                ></div>
            `;
        });
        
        html += `</div>`;
    });

    gridContainer.innerHTML = html;
}

function toggleAvailabilitySlot(slotKey) {
    const cells = document.querySelectorAll(`.availability-cell[data-slot="${slotKey}"]`);
    cells.forEach(c => {
        c.classList.toggle('selected');
    });
}

function saveProfile(e) {
    if (e) e.preventDefault();
    const user = db.currentUser;
    if (!user) return;

    // Harvest form data
    user.name = document.getElementById('profile-name').value;
    user.email = document.getElementById('profile-email').value;
    user.gender = document.getElementById('profile-gender').value;
    user.location = document.getElementById('profile-location').value;
    user.skillLevel = document.getElementById('profile-skill').value;
    user.contactInfo = document.getElementById('profile-contact').value;
    user.bio = document.getElementById('profile-bio').value;

    // Harvest safety toggles
    user.safetySettings = {
        sameGenderOnly: document.getElementById('profile-safety-gender').checked,
        hideContactDetails: document.getElementById('profile-safety-contact').checked
    };

    // Harvest game checklist
    user.games = Array.from(document.querySelectorAll('input[name="profile-game-items"]:checked')).map(el => el.value);

    // Harvest availability grid (gather selected cell data-slots)
    const selectedCells = document.querySelectorAll('#profile-availability-grid .availability-cell.selected');
    user.availability = Array.from(selectedCells).map(cell => cell.getAttribute('data-slot'));

    // Save
    user.avatar = user.name.split(' ').map(n => n.charAt(0)).join('').toUpperCase().slice(0, 2);
    
    // Save to user array
    const userIndex = db.users.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
        db.users[userIndex] = user;
    }
    
    saveDatabase();
    showToast('success', 'Profile updated successfully!');
    navigateTo('dashboard');
}

// --- COMMUNITIES HUB CONTROLLER ---
function renderCommunities() {
    const list = document.getElementById('communities-list');
    const user = db.currentUser;
    if (!user) return;

    if (db.communities.length === 0) {
        list.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <h4>No communities yet</h4>
                <p>Be the first to build a society or local clubhouse group.</p>
            </div>
        `;
        return;
    }

    list.innerHTML = db.communities.map(c => {
        const isMember = c.members && c.members.includes(user.id);
        const actionButton = isMember
            ? `<button class="btn btn-secondary btn-sm" onclick="toggleCommunityMembership('${c.id}')">Leave Group</button>`
            : `<button class="btn btn-accent btn-sm" onclick="toggleCommunityMembership('${c.id}')">Join Group</button>`;

        return `
            <div class="community-card">
                <div class="community-card-header">
                    <h4>${c.name}</h4>
                    <span class="community-member-count">${c.membersCount} Members</span>
                </div>
                <p>${c.description}</p>
                <div class="community-card-footer">
                    <span class="community-admin-tag">Admin: <strong>${c.creatorName}</strong></span>
                    ${actionButton}
                </div>
            </div>
        `;
    }).join('');

    // Load active community group event sessions (joined groups only)
    renderCommunitySessions();
}

function renderCommunitySessions() {
    const sessionsList = document.getElementById('community-sessions-list');
    const user = db.currentUser;
    
    // Find groups user is member of
    const myGroups = db.communities.filter(c => c.members && c.members.includes(user.id));
    
    if (myGroups.length === 0) {
        sessionsList.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1; padding: 25px;">
                <p>Join a community or society group to view and join weekly play sessions.</p>
            </div>
        `;
        return;
    }

    let allSessions = [];
    myGroups.forEach(g => {
        g.sessions.forEach(s => {
            allSessions.push({ ...s, groupName: g.name, groupId: g.id });
        });
    });

    if (allSessions.length === 0) {
        sessionsList.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1; padding: 25px;">
                <p>No active sessions scheduled in your groups.</p>
            </div>
        `;
        return;
    }

    sessionsList.innerHTML = allSessions.map(s => {
        const isRSVPed = s.participants.includes(user.name);
        const rsvpButton = isRSVPed
            ? `<button class="btn btn-secondary btn-sm" onclick="toggleSessionRSVP('${s.groupId}', '${s.id}')">Cancel RSVP</button>`
            : `<button class="btn btn-primary btn-sm" onclick="toggleSessionRSVP('${s.groupId}', '${s.id}')">RSVP / Play</button>`;

        return `
            <div class="session-card">
                <span class="badge badge-primary" style="margin-bottom: 8px;">${s.groupName}</span>
                <h5>${s.title}</h5>
                <div class="session-time">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    <span>${s.time}</span>
                </div>
                <div style="font-size:12px; color: var(--text-muted); margin-bottom: 12px;">📍 Location: ${s.location}</div>
                <div class="session-participants">
                    <span>${s.participants.length} Joining</span>
                    ${rsvpButton}
                </div>
                <div style="margin-top:10px; font-size:11px; color: var(--text-muted);">
                    RSVPs: ${s.participants.join(', ') || 'None yet'}
                </div>
            </div>
        `;
    }).join('');
}

function toggleCommunityMembership(communityId) {
    const comm = db.communities.find(c => c.id === communityId);
    if (!comm) return;

    const user = db.currentUser;
    const memberIndex = comm.members.indexOf(user.id);

    if (memberIndex !== -1) {
        // Leave
        comm.members.splice(memberIndex, 1);
        comm.membersCount = Math.max(0, comm.membersCount - 1);
        showToast('info', `You left "${comm.name}".`);
    } else {
        // Join
        comm.members.push(user.id);
        comm.membersCount++;
        showToast('success', `You joined "${comm.name}"!`);
    }

    saveDatabase();
    renderCommunities();
}

function toggleSessionRSVP(groupId, sessionId) {
    const comm = db.communities.find(c => c.id === groupId);
    if (!comm) return;

    const sess = comm.sessions.find(s => s.id === sessionId);
    if (!sess) return;

    const userName = db.currentUser.name;
    const rsvpIndex = sess.participants.indexOf(userName);

    if (rsvpIndex !== -1) {
        sess.participants.splice(rsvpIndex, 1);
        showToast('info', 'Your RSVP has been cancelled.');
    } else {
        sess.participants.push(userName);
        showToast('success', 'You RSVP\'ed to play session!');
    }

    saveDatabase();
    renderCommunities();
}

function openCreateGroupModal() {
    document.getElementById('group-modal-overlay').classList.add('active');
}

function closeCreateGroupModal() {
    document.getElementById('group-modal-overlay').classList.remove('active');
}

function submitCreateCommunityGroup(e) {
    if (e) e.preventDefault();

    const name = document.getElementById('modal-group-name').value;
    const description = document.getElementById('modal-group-desc').value;

    if (!name || !description) {
        showToast('error', 'Group title and description required.');
        return;
    }

    const newGroup = {
        id: 'comm-' + Date.now(),
        name: name,
        description: description,
        membersCount: 1,
        creatorId: db.currentUser.id,
        creatorName: db.currentUser.name,
        sessions: [],
        members: [db.currentUser.id]
    };

    db.communities.push(newGroup);
    saveDatabase();

    showToast('success', `Community "${name}" created!`);
    closeCreateGroupModal();
    renderCommunities();
}

// --- ADMIN PANEL CONTROLLER ---
function renderAdminPanel() {
    // 1. Calculate and populate Dashboard KPIs
    const totalPlayersCount = db.users.filter(u => !u.isAdmin).length;
    const activeRequestsCount = db.playRequests.filter(r => r.status === 'pending').length;
    const totalRequestsCount = db.playRequests.length;
    const matchRate = totalRequestsCount > 0 
        ? Math.round((db.playRequests.filter(r => r.status === 'accepted').length / totalRequestsCount) * 100) 
        : 0;

    document.getElementById('admin-kpi-users').textContent = totalPlayersCount;
    document.getElementById('admin-kpi-requests').textContent = activeRequestsCount;
    document.getElementById('admin-kpi-matches').textContent = `${matchRate}%`;

    // 2. Render Users Moderation table
    const usersTable = document.getElementById('admin-users-table');
    const displayUsers = db.users.filter(u => u.id !== db.currentUser.id);
    
    usersTable.innerHTML = displayUsers.map(u => `
        <tr>
            <td><strong>${u.name}</strong></td>
            <td>${u.email}</td>
            <td><span class="badge ${u.gender === 'female' ? 'badge-accent' : 'badge-primary'}">${u.gender}</span></td>
            <td>📍 ${u.location}</td>
            <td>${u.isAdmin ? 'Admin' : 'Player'}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="adminDeleteUser('${u.id}')">Remove</button>
            </td>
        </tr>
    `).join('');

    // 3. Render Game Categories configuration list
    const categoriesTable = document.getElementById('admin-categories-table');
    categoriesTable.innerHTML = db.games.map(g => `
        <tr>
            <td><span style="font-size:20px;">${g.icon}</span></td>
            <td><strong>${g.name}</strong></td>
            <td style="text-transform: capitalize;">${g.category}</td>
            <td>
                <button class="btn btn-secondary btn-sm" onclick="adminDeleteCategory('${g.id}')">Delete</button>
            </td>
        </tr>
    `).join('');
}

function adminDeleteUser(userId) {
    if (confirm("Are you sure you want to remove this user from the platform? This cannot be undone.")) {
        db.users = db.users.filter(u => u.id !== userId);
        db.playRequests = db.playRequests.filter(r => r.senderId !== userId && r.receiverId !== userId);
        
        saveDatabase();
        showToast('success', 'User has been removed.');
        renderAdminPanel();
    }
}

function adminDeleteCategory(gameId) {
    if (confirm("Are you sure you want to delete this game category? It will remove it from all user profiles.")) {
        db.games = db.games.filter(g => g.id !== gameId);
        
        // Scrub game key from users
        db.users.forEach(u => {
            u.games = u.games.filter(gid => gid !== gameId);
        });

        saveDatabase();
        showToast('success', 'Game category removed.');
        renderAdminPanel();
    }
}

function adminAddCategory(e) {
    if (e) e.preventDefault();

    const name = document.getElementById('admin-game-name').value;
    const icon = document.getElementById('admin-game-icon').value;
    const category = document.getElementById('admin-game-category').value;

    if (!name || !icon) {
        showToast('error', 'Game name and emoji icon are required.');
        return;
    }

    const gameId = name.toLowerCase().replace(/[^a-z0-9]/g, '_');
    
    // Check if duplicate
    if (db.games.some(g => g.id === gameId)) {
        showToast('error', 'Game category already exists.');
        return;
    }

    db.games.push({ id: gameId, name, icon, category });
    saveDatabase();

    showToast('success', `Game category "${name}" added!`);
    
    // Clear inputs
    document.getElementById('admin-game-name').value = '';
    document.getElementById('admin-game-icon').value = '🎮';
    
    renderAdminPanel();
}

// --- AUTHENTICATION FLOWS (LOGIN / REGISTER) ---
let authState = 'login'; // 'login' or 'register'

function toggleAuthView(state) {
    authState = state;
    const submitBtn = document.getElementById('auth-submit-btn');
    const authHeaderTitle = document.getElementById('auth-header-title');
    const authHeaderDesc = document.getElementById('auth-header-desc');
    const togglePrompt = document.getElementById('auth-toggle-prompt');
    const registerFields = document.querySelectorAll('.register-only');

    if (state === 'login') {
        authHeaderTitle.textContent = 'Welcome Back';
        authHeaderDesc.textContent = 'Login to discover nearby players and arrange games.';
        submitBtn.textContent = 'Login';
        togglePrompt.innerHTML = `Don't have an account? <a href="#" onclick="toggleAuthView('register'); return false;">Register Now</a>`;
        
        registerFields.forEach(f => f.style.display = 'none');
    } else {
        authHeaderTitle.textContent = 'Create Account';
        authHeaderDesc.textContent = 'Join the network to find local club or park buddies.';
        submitBtn.textContent = 'Create Profile';
        togglePrompt.innerHTML = `Already have an account? <a href="#" onclick="toggleAuthView('login'); return false;">Sign In</a>`;
        
        registerFields.forEach(f => f.style.display = 'block');
    }
}

function handleAuthSubmit(e) {
    if (e) e.preventDefault();

    const username = document.getElementById('auth-username').value;
    const email = document.getElementById('auth-email').value;
    const password = document.getElementById('auth-password').value;

    if (authState === 'login') {
        const user = db.users.find(u => u.username === username && u.password === password);
        if (user) {
            db.currentUser = user;
            saveDatabase();
            showToast('success', `Welcome back, ${user.name}!`);
            navigateTo('dashboard');
            
            // Reset fields
            document.getElementById('auth-form').reset();
        } else {
            showToast('error', 'Invalid username or password.');
        }
    } else {
        // Registering
        const name = document.getElementById('auth-fullname').value;
        const gender = document.getElementById('auth-gender').value;
        const location = document.getElementById('auth-location').value;

        if (!username || !email || !password || !name) {
            showToast('error', 'Please fill in all details.');
            return;
        }

        // Check if username exists
        if (db.users.some(u => u.username === username)) {
            showToast('error', 'Username is already taken.');
            return;
        }

        const newUser = {
            id: 'user-' + Date.now(),
            username: username,
            password: password,
            name: name,
            email: email,
            gender: gender,
            isAdmin: false,
            avatar: name.split(' ').map(n => n.charAt(0)).join('').toUpperCase().slice(0, 2),
            location: location,
            games: [],
            skillLevel: 'beginner',
            availability: [],
            contactInfo: '',
            bio: '',
            safetySettings: { sameGenderOnly: false, hideContactDetails: false }
        };

        db.users.push(newUser);
        db.currentUser = newUser;
        saveDatabase();

        showToast('success', 'Registration completed! Let\'s setup your profile.');
        navigateTo('profile');
        
        document.getElementById('auth-form').reset();
    }
}

function logout() {
    db.currentUser = null;
    sessionStorage.removeItem(SESSION_KEY);
    showToast('info', 'Logged out successfully.');
    navigateTo('landing');
}

// --- GLOBAL TOAST SYSTEM ---
function showToast(type, message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Choose status emoji/icon representation
    let icon = '🔔';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '❌';
    if (type === 'warning') icon = '⚠️';
    if (type === 'info') icon = 'ℹ️';

    toast.innerHTML = `
        <span style="font-size:16px;">${icon}</span>
        <div>${message}</div>
    `;

    container.appendChild(toast);

    // Fade out after 4 seconds
    setTimeout(() => {
        toast.style.animation = 'toastSlideIn 0.3s cubic-bezier(0.18, 0.89, 0.32, 1.28) reverse forwards';
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 4000);
}

// --- APP LIFECYCLE ATTACHMENTS ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialise State
    initDatabase();

    // 2. Read Window Hash Routing
    const hash = window.location.hash.substring(1);
    if (hash && routes[hash]) {
        navigateTo(hash);
    } else {
        navigateTo(db.currentUser ? 'dashboard' : 'landing');
    }

    // 3. Bind header scroll event for styling effects
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 4. Close modals on overlay clicks
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });
});
