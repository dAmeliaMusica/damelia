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
    
    // Update hero image
    const heroElement = document.querySelector('.hero');
    if (heroElement) {
      heroElement.style.backgroundImage = `linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)), url('${config.images.hero}')`;
    }
    
    // Update hero content
    const heroTitle = document.querySelector('.hero h1');
    const heroSubtitle = document.querySelector('.hero p');
    if (heroTitle) heroTitle.textContent = config.content.heroTitle;
    if (heroSubtitle) heroSubtitle.textContent = config.content.heroSubtitle;
    
    console.log('Configuration loaded successfully!');
  } catch (error) {
    console.warn('Could not load config.json, using defaults');
  }
}

// Load config when page loads
document.addEventListener('DOMContentLoaded', loadConfig);
