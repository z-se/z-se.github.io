let allArticles = [];
let filteredArticles = [];

// Load articles from JSON
async function loadArticles() {
    try {
        const response = await fetch('articles.json');
        allArticles = await response.json();
        
        // Sort articles by date (newest first)
        allArticles.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        // Initialize filtered articles
        filteredArticles = [...allArticles];
        
        // Render articles
        renderArticles();
        
        // Setup search
        setupSearch();
        
    } catch (error) {
        console.error('Error loading articles:', error);
        document.getElementById('articles-list').innerHTML = 
            '<div class="loading">Error loading articles. Please refresh the page.</div>';
    }
}

// Render articles to the page
function renderArticles() {
    const articlesList = document.getElementById('articles-list');
    const noResults = document.getElementById('no-results');
    
    if (filteredArticles.length === 0) {
        articlesList.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    
    articlesList.innerHTML = filteredArticles.map((article, index) => {
        // Check if file is .md or .html
        const isMarkdown = article.file.endsWith('.md');
        const articleUrl = isMarkdown ? `article.html?file=${article.file}` : article.file;
        
        return `
        <a href="${articleUrl}" class="article-item" style="animation-delay: ${index * 0.05}s">
            <div class="content">
                <h2>${article.title}</h2>
                <p class="description">${article.description}</p>
            </div>
            <div class="meta">
                <span class="category">${article.category}</span>
                <span class="date">${formatDate(article.date)}</span>
            </div>
        </a>
        `;
    }).join('');
}

// Setup search functionality
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    const clearBtn = document.getElementById('clear-search');
    
    // Debounce function
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        const query = e.target.value.trim();
        
        if (query) {
            clearBtn.style.display = 'block';
        } else {
            clearBtn.style.display = 'none';
        }
        
        searchTimeout = setTimeout(() => {
            applySearchFilter(query);
        }, 300);
    });
    
    // Clear search
    clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearBtn.style.display = 'none';
        applySearchFilter('');
    });
    
    // Enter key to search
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            applySearchFilter(e.target.value.trim());
        }
    });
}

// Apply search filter
function applySearchFilter(query) {
    if (!query) {
        // Reset to show all articles
        filteredArticles = [...allArticles];
        renderArticles();
        return;
    }
    
    const lowerQuery = query.toLowerCase();
    
    // Filter by search query
    filteredArticles = allArticles.filter(article => 
        article.title.toLowerCase().includes(lowerQuery) ||
        article.description.toLowerCase().includes(lowerQuery) ||
        article.category.toLowerCase().includes(lowerQuery)
    );
    
    renderArticles();
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', loadArticles);
