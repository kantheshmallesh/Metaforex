const fs = require('fs');

const classes = [
    'visa-assistance-page', 'visa-hero-layout', 'visa-hero', 'visa-glow-blob',
    'interactive-visa-wrapper', 'visa-drawer-container', 'visa-search-header',
    'visa-search-box', 'search-icon', 'search-dropdown', 'dropdown-item',
    'visa-drawer-empty', 'empty-icon', 'visa-drawer-content', 'drawer-stats',
    'stat-block', 'stat-label', 'stat-value', 'metric-span', 'drawer-docs',
    'doc-icon', 'visa-apply-btn', 'visa-modal-overlay', 'visa-modal-content',
    'modal-close-btn', 'modal-subtitle', 'visa-booking-form', 'form-group',
    'block-btn', 'spin-icon', 'modal-success-state', 'visa-expertise-section',
    'expertise-header', 'expertise-grid', 'expertise-card', 'expertise-icon-wrapper',
    'expertise-icon'
].sort((a, b) => b.length - a.length);

let files = [
    'c:/Users/Kanthesh/Music/metaforex/src/pages/Travel/Visa/VisaAssistance.jsx',
    'c:/Users/Kanthesh/Music/metaforex/src/pages/Travel/Visa/VisaAssistance.css'
];

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    classes.forEach(c => {
        const regex = new RegExp(`(?<![-a-zA-Z0-9_])${c}(?![-a-zA-Z0-9_])`, 'g');
        content = content.replace(regex, `va-${c}`);
    });
    fs.writeFileSync(file, content);
});
console.log('Namespace Replacement Complete!');
