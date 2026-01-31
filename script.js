// ========================================
// ONE PIECE IMAGE CAPTCHA SYSTEM
// ========================================

// Image databases
let realAnimeImages = [];
let fakeAnimeImages = [];

// State Management
let selectedImages = new Set();
let currentCaptchaImages = [];
let correctImages = new Set();
let formData = {};

// DOM Elements
const form = document.getElementById('registration-form');
const modal = document.getElementById('captcha-modal');
const captchaQuestion = document.getElementById('captcha-question');
const captchaOptions = document.getElementById('captcha-options');
const verifyBtn = document.getElementById('verify-btn');
const cancelBtn = document.getElementById('cancel-btn');
const captchaResult = document.getElementById('captcha-result');
const successMessage = document.getElementById('success-message');
const successDetails = document.getElementById('success-details');
const videoOverlay = document.getElementById('video-overlay');
const luffyVideo = document.getElementById('luffy-video');
const skipVideoBtn = document.getElementById('skip-video');

// ========================================
// LOAD IMAGE DATABASES
// ========================================
async function loadImageDatabases() {
    try {
        // Load real anime images
        const realResponse = await fetch('realanime.txt');
        const realText = await realResponse.text();
        realAnimeImages = parseImageFile(realText);

        // Load fake anime images
        const fakeResponse = await fetch('fakeanime.txt');
        const fakeText = await fakeResponse.text();
        fakeAnimeImages = parseImageFile(fakeText);

        console.log(`Loaded ${realAnimeImages.length} real anime images`);
        console.log(`Loaded ${fakeAnimeImages.length} fake anime images`);
    } catch (error) {
        console.error('Error loading image databases:', error);
        // Fallback to inline data if files can't be loaded
        loadFallbackImages();
    }
}

function parseImageFile(text) {
    const images = [];
    const lines = text.split('\n');

    lines.forEach(line => {
        line = line.trim();
        if (line && line.includes('http')) {
            // Extract URL from the line
            const urlMatch = line.match(/(https?:\/\/[^\s]+)/);
            if (urlMatch) {
                images.push(urlMatch[1]);
            }
        }
    });

    return images;
}

function loadFallbackImages() {
    // Fallback real anime images
    realAnimeImages = [
        'https://imgsrv.crunchyroll.com/cdn-cgi/image/fit=contain,format=auto,quality=70,width=320,height=180/catalog/crunchyroll/c2a367075e5de82d2dc9d0ef18c63f44.jpg',
        'https://static0.cbrimages.com/wordpress/wp-content/uploads/2019/10/Monaka.jpg?q=50&fit=crop&w=825&dpr=1.5',
        'https://i.ytimg.com/vi/_NT8cbnJTlo/hqdefault.jpg',
        'https://i0.wp.com/quotetheanime.com/wp-content/uploads/2021/06/Beru.-Solo-Leveling.jpg',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRurYn40nha8NByoQI5u4vYvqueamStiDPglw&s',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdCNajewu8-5lxxogJ5mIvzEyeVz1bHOB4Bw&s'
    ];

    // Fallback fake anime images
    fakeAnimeImages = [
        'https://cdn.animenewsnetwork.com/thumbnails/max600x600/cms/news.8/222748/flat.jpg',
        'https://pbs.twimg.com/media/GxZ9sOOWwAAzfjw.jpg',
        'https://a.storyblok.com/f/178900/1920x1080/8e5134e8e5/fatestrangefake_hero.png',
        'https://w0.peakpx.com/wallpaper/66/713/HD-wallpaper-fate-strange-fake-enkidu-lancer-art-portrait-japanese-manga-characters.jpg',
        'https://i0.wp.com/finalweapon.net/wp-content/uploads/2025/03/Fate-strange-fake-AnimeJapan-2025.webp?fit=1920%2C1080&ssl=1',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiEfuBjmp-wRXGJcnZTJHYWp8OSL4JqWpJUw&s'
    ];
}

// Initialize - load images when page loads
loadImageDatabases();

// ========================================
// FORM SUBMISSION
// ========================================
form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Store form data
    formData = {
        pirateName: document.getElementById('pirate-name').value,
        devilFruit: document.getElementById('devil-fruit').value,
        bounty: document.getElementById('wanted-poster').value
    };

    // Show CAPTCHA modal with animation
    showCaptcha();
});

// ========================================
// CAPTCHA FUNCTIONS
// ========================================
function showCaptcha() {
    // Display question
    captchaQuestion.innerHTML = `
        <div style="animation: fadeIn 0.5s ease-out;">
            🖼️ Select ALL real anime images
        </div>
    `;

    // Generate random image grid
    generateImageGrid();

    // Reset state
    selectedImages.clear();
    captchaResult.textContent = '';
    captchaResult.className = 'captcha-result';

    // Show modal
    modal.classList.add('active');
}

function generateImageGrid() {
    // Select random images: 4 real, 5 fake
    const selectedReal = getRandomItems(realAnimeImages, 4);
    const selectedFake = getRandomItems(fakeAnimeImages, 5);

    // Combine and shuffle
    currentCaptchaImages = [...selectedReal, ...selectedFake];
    shuffleArray(currentCaptchaImages);

    // Track correct images
    correctImages.clear();
    selectedReal.forEach(img => correctImages.add(img));

    // Display images in grid
    captchaOptions.innerHTML = '';
    currentCaptchaImages.forEach((imageUrl, index) => {
        const imageDiv = document.createElement('div');
        imageDiv.className = 'captcha-image';
        imageDiv.dataset.index = index;
        imageDiv.dataset.url = imageUrl;

        // Create image element
        const img = document.createElement('img');
        img.src = imageUrl;
        img.alt = `Anime image ${index + 1}`;
        img.loading = 'lazy';

        // Add error handling for broken images
        img.onerror = function () {
            this.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23ddd" width="200" height="200"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23999"%3EImage Error%3C/text%3E%3C/svg%3E';
        };

        imageDiv.appendChild(img);

        // Add click event
        imageDiv.addEventListener('click', function () {
            toggleImageSelection(this);
        });

        // Add entrance animation
        imageDiv.style.animation = `fadeIn 0.5s ease-out ${index * 0.05}s both`;

        captchaOptions.appendChild(imageDiv);
    });
}

function toggleImageSelection(element) {
    const url = element.dataset.url;

    if (selectedImages.has(url)) {
        // Deselect
        selectedImages.delete(url);
        element.classList.remove('selected');
    } else {
        // Select
        selectedImages.add(url);
        element.classList.add('selected');
    }

    // Add bounce animation
    element.style.animation = 'none';
    setTimeout(() => {
        element.style.animation = 'imageBounce 0.4s ease-out';
    }, 10);
}

// ========================================
// VERIFY BUTTON
// ========================================
verifyBtn.addEventListener('click', function () {
    if (selectedImages.size === 0) {
        showResult('⚠️ Please select at least one image!', 'error');
        shakeModal();
        return;
    }

    // Check if selections match correct images
    const selectedArray = Array.from(selectedImages);
    const correctArray = Array.from(correctImages);

    // Check if all selected are correct and all correct are selected
    const allSelectedCorrect = selectedArray.every(img => correctImages.has(img));
    const allCorrectSelected = correctArray.every(img => selectedImages.has(img));

    if (allSelectedCorrect && allCorrectSelected && selectedArray.length === correctArray.length) {
        showResult('✓ Perfect! You identified all real anime!', 'success');

        // Wait a bit then show success message
        setTimeout(() => {
            modal.classList.remove('active');
            showSuccessMessage();
        }, 1500);
    } else {
        // Determine what went wrong
        let errorMsg = '✗ ';
        if (!allSelectedCorrect) {
            errorMsg += 'You selected some fake anime images! ';
        }
        if (!allCorrectSelected) {
            errorMsg += 'You missed some real anime images! ';
        }
        errorMsg += 'Try again, pirate!';

        showResult(errorMsg, 'error');
        shakeModal();

        // Wait then play Luffy kick video
        setTimeout(() => {
            modal.classList.remove('active');
            playLuffyVideo();
        }, 1500);
    }
});

// ========================================
// CANCEL BUTTON
// ========================================
cancelBtn.addEventListener('click', function () {
    modal.classList.remove('active');

    // Add exit animation
    modal.style.animation = 'fadeOut 0.3s ease-out';
    setTimeout(() => {
        modal.style.animation = '';
    }, 300);
});

// ========================================
// HELPER FUNCTIONS
// ========================================
function getRandomItems(array, count) {
    const shuffled = [...array];
    shuffleArray(shuffled);
    return shuffled.slice(0, Math.min(count, shuffled.length));
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function showResult(message, type) {
    captchaResult.textContent = message;
    captchaResult.className = `captcha-result ${type}`;

    // Add pop animation
    captchaResult.style.animation = 'popIn 0.3s ease-out';
}

function shakeModal() {
    const modalContent = document.querySelector('.modal-content');
    modalContent.style.animation = 'shake 0.5s ease-out';

    setTimeout(() => {
        modalContent.style.animation = '';
    }, 500);
}

function showSuccessMessage() {
    // Hide form
    form.style.display = 'none';

    // Get devil fruit display name
    const devilFruitNames = {
        'gomu-gomu': 'Gomu Gomu no Mi (Rubber)',
        'mera-mera': 'Mera Mera no Mi (Fire)',
        'hie-hie': 'Hie Hie no Mi (Ice)',
        'pika-pika': 'Pika Pika no Mi (Light)',
        'ope-ope': 'Ope Ope no Mi (Surgery)',
        'none': 'No Devil Fruit'
    };

    // Format bounty with commas
    const formattedBounty = parseInt(formData.bounty).toLocaleString();

    // Show success details
    successDetails.innerHTML = `
        <strong>Pirate Name:</strong> ${formData.pirateName}<br>
        <strong>Devil Fruit:</strong> ${devilFruitNames[formData.devilFruit]}<br>
        <strong>Bounty:</strong> ฿${formattedBounty}
    `;

    // Show success message
    successMessage.classList.remove('hidden');

    // Add confetti effect
    createConfetti();
}

function createConfetti() {
    const confettiEmojis = ['🎉', '🎊', '⭐', '💫', '🌟', '✨', '🏴‍☠️', '⚓'];

    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.textContent = confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-50px';
        confetti.style.fontSize = (Math.random() * 20 + 20) + 'px';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';

        document.body.appendChild(confetti);

        // Animate confetti
        const duration = Math.random() * 2 + 3;
        const rotation = Math.random() * 360;

        confetti.animate([
            {
                transform: 'translateY(0) rotate(0deg)',
                opacity: 1
            },
            {
                transform: `translateY(${window.innerHeight + 100}px) rotate(${rotation}deg)`,
                opacity: 0
            }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });

        // Remove confetti after animation
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}

// ========================================
// VIDEO PLAYER FUNCTIONS
// ========================================
function playLuffyVideo() {
    // Show video overlay
    videoOverlay.classList.add('active');

    // Reset and play video
    luffyVideo.currentTime = 0;
    luffyVideo.play();

    // When video ends, hide overlay and show new captcha
    luffyVideo.onended = function () {
        hideVideoAndShowCaptcha();
    };
}

function hideVideoAndShowCaptcha() {
    // Hide video overlay
    videoOverlay.classList.remove('active');

    // Pause video
    luffyVideo.pause();
    luffyVideo.currentTime = 0;

    // Show new captcha
    setTimeout(() => {
        showCaptcha();
    }, 300);
}

// Skip button event listener
skipVideoBtn.addEventListener('click', function () {
    hideVideoAndShowCaptcha();
});

// Also allow Escape key to skip video
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && videoOverlay.classList.contains('active')) {
        hideVideoAndShowCaptcha();
    }
});

// ========================================
// ADDITIONAL ANIMATIONS
// ========================================

// Add shake animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
        20%, 40%, 60%, 80% { transform: translateX(10px); }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);

// ========================================
// INPUT ENHANCEMENTS
// ========================================

// Add bounty formatter
const bountyInput = document.getElementById('wanted-poster');
bountyInput.addEventListener('input', function (e) {
    // Remove non-numeric characters
    let value = e.target.value.replace(/\D/g, '');

    // Limit to reasonable bounty (1 trillion berries max)
    if (value.length > 12) {
        value = value.slice(0, 12);
    }

    e.target.value = value;
});

// Add name validation
const nameInput = document.getElementById('pirate-name');
nameInput.addEventListener('input', function (e) {
    // Limit to 30 characters
    if (e.target.value.length > 30) {
        e.target.value = e.target.value.slice(0, 30);
    }
});

// ========================================
// ACCESSIBILITY ENHANCEMENTS
// ========================================

// Close modal on Escape key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        cancelBtn.click();
    }
});

// Prevent modal close on outside click (for better UX)
modal.addEventListener('click', function (e) {
    if (e.target === modal) {
        // Optional: Uncomment to allow closing on outside click
        // cancelBtn.click();
    }
});

// ========================================
// CONSOLE EASTER EGG
// ========================================
console.log('%c🏴‍☠️ Welcome to the Straw Hat Crew Registration! 🏴‍☠️', 'font-size: 20px; font-weight: bold; color: #FF6B35;');
console.log('%cAhoy, future pirate! Ready to join Luffy\'s adventure?', 'font-size: 14px; color: #0077BE;');
console.log('%c⚓ Set sail for the Grand Line! ⚓', 'font-size: 16px; color: #DC143C;');
