const extensionsData = [
    {
    "logo": "../images/logo-devlens.svg",
    "name": "DevLens",
    "description": "Quickly inspect page layouts and visualize element boundaries.",
    "isActive": true
    },
    {
    "logo": "../images/logo-style-spy.svg",
    "name": "StyleSpy",
    "description": "Instantly analyze and copy CSS from any webpage element.",
    "isActive": true
    },
    {
    "logo": "../images/logo-speed-boost.svg",
    "name": "SpeedBoost",
    "description": "Optimizes browser resource usage to accelerate page loading.",
    "isActive": false
    },
    {
    "logo": "../images/logo-json-wizard.svg",
    "name": "JSONWizard",
    "description": "Formats, validates, and prettifies JSON responses in-browser.",
    "isActive": true
    },
    {
    "logo": "../images/logo-tab-master-pro.svg",
    "name": "TabMaster Pro",
    "description": "Organizes browser tabs into groups and sessions.",
    "isActive": true
    },
    {
    "logo": "../images/logo-viewport-buddy.svg",
    "name": "ViewportBuddy",
    "description": "Simulates various screen resolutions directly within the browser.",
    "isActive": false
    },
    {
    "logo": "../images/logo-markup-notes.svg",
    "name": "Markup Notes",
    "description": "Enables annotation and notes directly onto webpages for collaborative debugging.",
    "isActive": true
    },
    {
    "logo": "../images/logo-grid-guides.svg",
    "name": "GridGuides",
    "description": "Overlay customizable grids and alignment guides on any webpage.",
    "isActive": false
    },
    {
    "logo": "../images/logo-palette-picker.svg",
    "name": "Palette Picker",
    "description": "Instantly extracts color palettes from any webpage.",
    "isActive": true
    },
    {
    "logo": "../images/logo-link-checker.svg",
    "name": "LinkChecker",
    "description": "Scans and highlights broken links on any page.",
    "isActive": true
    },
    {
    "logo": "../images/logo-dom-snapshot.svg",
    "name": "DOM Snapshot",
    "description": "Capture and export DOM structures quickly.",
    "isActive": false
    },
    {
    "logo": "../images/logo-console-plus.svg",
    "name": "ConsolePlus",
    "description": "Enhanced developer console with advanced filtering and logging.",
    "isActive": true
    }
];

const extensionsGrid = document.getElementById('extensionsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('themeToggle');

let currentFilter = 'all';

function renderExtensions(filter = 'all') {
    extensionsGrid.innerHTML = '';
    
    const filteredExtensions = extensionsData.filter(extension => {
    if (filter === 'all') return true;
    if (filter === 'active') return extension.isActive;
    if (filter === 'inactive') return !extension.isActive;
    return true;
    });

    filteredExtensions.forEach(extension => {
    const card = document.createElement('div');
    card.className = 'extension-card';
    card.innerHTML = `
        <div class="extension-header">
        <div class="extension-logo">
            <img src="${extension.logo}" alt="${extension.name} Logo">
        </div>
        <div class="extension-info">
            <h3 class="extension-name">${extension.name}</h3>
            <p class="extension-description">${extension.description}</p>
        </div>
        </div>
        <div class="extension-footer">
        <button class="remove-btn">Remove</button>
        <label class="toggle-switch">
            <input type="checkbox" ${extension.isActive ? 'checked' : ''}>
            <span class="slider"></span>
        </label>
        </div>
    `;

    const removeBtn = card.querySelector('.remove-btn');
    removeBtn.addEventListener('click', () => {
        card.remove();
    });

    const toggleSwitch = card.querySelector('input[type="checkbox"]');
    toggleSwitch.addEventListener('change', () => {
        extension.isActive = toggleSwitch.checked;
        if (currentFilter !== 'all') {
        renderExtensions(currentFilter);
        }
    });

    extensionsGrid.appendChild(card);
    });
}

renderExtensions();

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    const filter = button.getAttribute('data-filter');
    currentFilter = filter;
    renderExtensions(filter);
    });
});

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    
    const themeIcon = themeToggle.querySelector('img');
    if (document.body.classList.contains('light-theme')) {
    themeIcon.src = '../images/icon-moon.svg';
    } else {
    themeIcon.src = '../images/icon-sun.svg';
    }
});