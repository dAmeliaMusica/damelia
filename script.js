// Load configuration and personalize the site
async function loadConfig() {
  try {
    const response = await fetch('config.json');
    const config = await response.json();
    
    // Apply colors from config
    const root = document.documentElement;
    root.style.setProperty('--bg-color', config.colors.background);
    root.style.setProperty('--text-color', config.colors.text);
    root.style.setProperty('--accent-color', config.colors.accent);
    root.style.setProperty('--secondary-color', config.colors.secondary);
    root.style.setProperty('--dark-bg', config.colors.dark);
    root.style.setProperty('--light-text', config.colors.light);
    
    // Update page title
    document.title = config.site.title;
    
    // Update meta description
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', config.site.description);
    }
    
    // Apply fonts
    document.documentElement.style.setProperty('--font-heading', `'${config.fonts.heading}', serif`);
    document.documentElement.style.setProperty('--font-body', `'${config.fonts.body}', sans-serif`);
    
    // Update logo
    const logoImg = document.querySelector('.logo img');
    if (logoImg) {
      logoImg.src = config.images.logo;
      logoImg.alt = config.site.title;
    }
    
    // Update hero content
    const heroTitle = document.querySelector('.hero h1');
    const heroParagraph = document.querySelector('.hero p');
    const tagline = document.querySelector('.tagline');
    
    if (heroTitle) heroTitle.textContent = config.content.heroTitle;
    if (heroParagraph) heroParagraph.textContent = config.content.heroSubtitle;
    if (tagline) tagline.textContent = config.content.tagline;
    
    console.log('✨ Configuration loaded successfully!');
  } catch (error) {
    console.warn('⚠️ Could not load config.json, using defaults');
  }
}

// Add scroll effect to header
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.style.background = 'rgba(10, 10, 10, 0.98)';
  } else {
    header.style.background = 'rgba(10, 10, 10, 0.95)';
  }
});

// Load config when page loads
document.addEventListener('DOMContentLoaded', loadConfig);
