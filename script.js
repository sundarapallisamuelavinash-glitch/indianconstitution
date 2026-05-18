const backgrounds = [
    'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=2071&auto=format&fit=crop', // India Gate
    'https://images.unsplash.com/photo-1564507592205-51e605d63f04?q=80&w=2076&auto=format&fit=crop', // Taj Mahal
    'https://images.unsplash.com/photo-1532599298373-c116d7a421b4?q=80&w=2070&auto=format&fit=crop', // Abstract flag colors
    'https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=2076&auto=format&fit=crop', // Heritage architecture
    'https://images.unsplash.com/photo-1555141527-2c9d0d3da777?q=80&w=1964&auto=format&fit=crop', // Book / Paper texture
    'https://images.unsplash.com/photo-1600093671231-155fb66601b6?q=80&w=2070&auto=format&fit=crop', // Red Fort
];

const elements = {
    backgroundLayer: document.getElementById('background-layer'),
    reference: document.getElementById('article-reference'),
    englishText: document.getElementById('english-text'),
    teluguText: document.getElementById('telugu-text'),
    refreshBtn: document.getElementById('refresh-btn'),
    quoteContainers: document.querySelectorAll('.quote-container, #article-reference')
};

let currentArticleIndex = -1;
let currentBgIndex = -1;

function getRandomIndex(max, currentIndex) {
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * max);
    } while (newIndex === currentIndex && max > 1);
    return newIndex;
}

function updateContent() {
    // Fade out text
    elements.quoteContainers.forEach(el => {
        el.classList.remove('fade-in');
        el.classList.add('fade-out');
    });

    setTimeout(() => {
        // Select new article and background
        currentArticleIndex = getRandomIndex(constitutionData.length, currentArticleIndex);
        currentBgIndex = getRandomIndex(backgrounds.length, currentBgIndex);
        
        const selectedArticle = constitutionData[currentArticleIndex];
        
        // Update background
        elements.backgroundLayer.style.backgroundImage = `url('${backgrounds[currentBgIndex]}')`;

        // Update text
        elements.reference.textContent = selectedArticle.reference;
        elements.englishText.textContent = `"${selectedArticle.englishText}"`;
        elements.teluguText.textContent = `"${selectedArticle.teluguText}"`;
        
        // Fade in text
        elements.quoteContainers.forEach(el => {
            el.classList.remove('fade-out');
            el.classList.add('fade-in');
        });
    }, 400); // Wait for fade out animation
}

// Event Listeners
elements.refreshBtn.addEventListener('click', updateContent);

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    // Add base classes
    elements.quoteContainers.forEach(el => el.classList.add('fade-in'));
    updateContent();
});
