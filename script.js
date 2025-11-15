let linksData = {};

async function loadLinks() {
    try {
        const response = await fetch('links.json');
        linksData = await response.json();
        populateLinks();
    } catch (error) {
        console.error('Error loading links:', error);
    }
}

function populateLinks() {
    document.getElementById('discord-link').href = linksData.discord;
    document.getElementById('discord-link-mobile').href = linksData.discord;
    document.getElementById('footer-discord-link').href = linksData.discord;
    
    const generatorsContainer = document.getElementById('generators-container');
    generatorsContainer.innerHTML = linksData.generators.map(gen => `
        <div class="generator-card">
            <div class="card-header">
                <h3>${gen.name}</h3>
            </div>
            <div class="card-body">
                <p>${gen.description}</p>
            </div>
            <div class="card-footer">
                <a href="${gen.url}" class="generator-btn" target="_blank">Access Generator</a>
            </div>
        </div>
    `).join('');
    
    const tutorialsContainer = document.getElementById('tutorials-container');
    tutorialsContainer.innerHTML = linksData.tutorials.map(tutorial => `
        <div class="tutorial-card">
            <div class="card-header">
                <h3>${tutorial.name}</h3>
            </div>
            <div class="card-body">
                <p>${tutorial.description}</p>
            </div>
            <div class="card-footer">
                <a href="${tutorial.url}" class="generator-btn" target="_blank">Watch Tutorial</a>
            </div>
        </div>
    `).join('');
    
    const toolsContainer = document.getElementById('tools-container');
    toolsContainer.innerHTML = linksData.tools.map(tool => `
        <div class="tool-card">
            <div class="card-header">
                <h3>${tool.name}</h3>
            </div>
            <div class="card-body">
                <p>${tool.description}</p>
            </div>
            <div class="card-footer">
                <a href="${tool.url}" class="generator-btn" target="_blank">Access Tool</a>
            </div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', function() {
    loadLinks();
    
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    const navLinks = document.querySelectorAll('.nav-link, .footer-links a, .cta-btn');
    const pages = document.querySelectorAll('.page');
    
    function showPage(pageId) {
        pages.forEach(page => {
            page.classList.remove('active');
        });
        
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            }
        });
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const pageId = this.getAttribute('data-page');
            if (pageId) {
                e.preventDefault();
                showPage(pageId);
                
                // Close mobile menu after clicking a link
                if (navMenu.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            }
        });
    });
    
    showPage('dashboard');
});
