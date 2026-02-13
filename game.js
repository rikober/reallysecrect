// ===== GAME STATE =====
let gameState = {
    hasKey: false,
    chestOpened: false,
    doorUnlocked: false,
    currentScene: 1,
    musicStarted: false
};

// ===== DOM ELEMENTS =====
const scenes = {
    scene1: document.getElementById('scene1'),
    scene2: document.getElementById('scene2'),
    scene3: document.getElementById('scene3')
};

const elements = {
    chest: document.getElementById('chest'),
    key: document.getElementById('key'),
    door: document.getElementById('door'),
    scrollBtn: document.getElementById('scrollBtn'),
    scrollModal: document.getElementById('scrollModal'),
    finalMessage: document.getElementById('finalMessage'),
    replayBtn: document.getElementById('replayBtn'),
    startOverlay: document.getElementById('startOverlay'),
    dungeonMusic: document.getElementById('dungeonMusic'),
    gardenMusic: document.getElementById('gardenMusic')
};

// ===== AUDIO =====
function playDungeonMusic() {
    try {
        elements.gardenMusic.pause();
        elements.gardenMusic.currentTime = 0;
        elements.dungeonMusic.volume = 0.3;
        elements.dungeonMusic.play().catch(e => console.log('Audio play failed:', e));
    } catch (e) {
        console.log('Audio error:', e);
    }
}

function playGardenMusic() {
    try {
        elements.dungeonMusic.pause();
        elements.dungeonMusic.currentTime = 0;
        elements.gardenMusic.volume = 0.4;
        elements.gardenMusic.play().catch(e => console.log('Audio play failed:', e));
    } catch (e) {
        console.log('Audio error:', e);
    }
}

function stopAllMusic() {
    try {
        elements.dungeonMusic.pause();
        elements.gardenMusic.pause();
    } catch (e) {
        console.log('Audio error:', e);
    }
}

// ===== START GAME =====
function startGame() {
    elements.startOverlay.classList.add('hidden');
    gameState.musicStarted = true;
    playDungeonMusic();
}

// Click anywhere to start
elements.startOverlay.addEventListener('click', startGame);

// ===== CHEST INTERACTION =====
function openChest() {
    if (gameState.chestOpened) return;
    
    gameState.chestOpened = true;
    elements.chest.classList.add('opened');
    
    // Show key after chest opens
    setTimeout(() => {
        elements.key.classList.remove('hidden');
        
        // Show scroll button and open modal automatically
        elements.scrollBtn.classList.remove('hidden');
        
        // Open the scroll modal automatically
        setTimeout(() => {
            const modal = elements.scrollModal;
            modal.classList.remove('hidden');
            setTimeout(() => {
                modal.classList.add('visible');
            }, 10);
        }, 500); // 500ms delay after key appears
        
        // Auto-collect key after a moment
        setTimeout(() => {
            collectKey();
        }, 1500);
    }, 500);
}

function collectKey() {
    if (gameState.hasKey) return;
    
    gameState.hasKey = true;
    elements.key.classList.add('collected');
    
    // Unlock door
    setTimeout(() => {
        gameState.doorUnlocked = true;
        elements.door.classList.remove('locked');
        elements.door.classList.add('unlocked');
    }, 500);
}

// ===== DOOR INTERACTION =====
function tryOpenDoor() {
    if (!gameState.doorUnlocked) {
        // Door is locked - shake animation
        elements.door.style.animation = 'shake 0.5s';
        setTimeout(() => {
            elements.door.style.animation = '';
        }, 500);
        return;
    }
    
    // Open door and transition to garden
    transitionToScene(2);
}

// ===== SCROLL MODAL =====
function toggleScroll() {
    const modal = elements.scrollModal;
    if (modal.classList.contains('visible')) {
        modal.classList.remove('visible');
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 500);
    } else {
        modal.classList.remove('hidden');
        // Small delay to trigger animation
        setTimeout(() => {
            modal.classList.add('visible');
        }, 10);
    }
}

// ===== FLOWER PICKING =====
function pickFlower(color) {
    if (color === 'yellow') {
        // Correct choice!
        transitionToScene(3);
    } else {
        // Wrong choice - restart game
        wrongChoice();
    }
}

function wrongChoice() {
    // Flash effect
    document.body.style.animation = 'wrongFlash 0.5s';
    
    setTimeout(() => {
        document.body.style.animation = '';
        restartGame();
    }, 500);
}

// ===== SCENE TRANSITIONS =====
function transitionToScene(sceneNumber) {
    const currentScene = scenes[`scene${gameState.currentScene}`];
    const nextScene = scenes[`scene${sceneNumber}`];
    
    // Fade out current scene
    currentScene.style.opacity = '0';
    
    setTimeout(() => {
        currentScene.classList.remove('active');
        currentScene.style.display = 'none';
        
        // Show next scene
        nextScene.style.display = 'flex';
        nextScene.classList.add('active');
        
        // Fade in next scene
        setTimeout(() => {
            nextScene.style.opacity = '1';
        }, 50);
        
        gameState.currentScene = sceneNumber;
        
        // Handle scene-specific logic
        if (sceneNumber === 2) {
            playGardenMusic();
            // Hide scroll in garden but keep it accessible
        } else if (sceneNumber === 3) {
            showFinalScene();
        }
    }, 1000);
}

// ===== FINAL SCENE =====
function showFinalScene() {
    // Keep romantic music
    
    // Show message with delay
    setTimeout(() => {
        elements.finalMessage.textContent = 'İyi ki varsın sevgilim. 💛';
        elements.finalMessage.classList.add('visible');
    }, 1500);
    
    // Show replay button
    setTimeout(() => {
        elements.replayBtn.classList.remove('hidden');
        elements.replayBtn.classList.add('visible');
    }, 3500);
}

// ===== RESTART GAME =====
function restartGame() {
    // Reset game state
    gameState = {
        hasKey: false,
        chestOpened: false,
        doorUnlocked: false,
        currentScene: 1,
        musicStarted: true
    };
    
    // Reset UI elements
    elements.chest.classList.remove('opened');
    elements.key.classList.add('hidden');
    elements.key.classList.remove('collected');
    elements.door.classList.add('locked');
    elements.door.classList.remove('unlocked');
    elements.scrollBtn.classList.add('hidden');
    elements.scrollModal.classList.add('hidden');
    elements.scrollModal.classList.remove('visible');
    elements.finalMessage.classList.remove('visible');
    elements.finalMessage.textContent = '';
    elements.replayBtn.classList.add('hidden');
    elements.replayBtn.classList.remove('visible');
    
    // Hide all scenes
    Object.values(scenes).forEach(scene => {
        scene.classList.remove('active');
        scene.style.display = 'none';
        scene.style.opacity = '0';
    });
    
    // Show scene 1
    scenes.scene1.style.display = 'flex';
    scenes.scene1.classList.add('active');
    setTimeout(() => {
        scenes.scene1.style.opacity = '1';
    }, 50);
    
    // Play dungeon music
    playDungeonMusic();
}

// ===== WRONG FLASH ANIMATION =====
const style = document.createElement('style');
style.textContent = `
    @keyframes wrongFlash {
        0%, 100% { filter: none; }
        50% { filter: brightness(0.3) sepia(1) hue-rotate(-50deg); }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateY(-50%) translateX(0); }
        25% { transform: translateY(-50%) translateX(-5px); }
        75% { transform: translateY(-50%) translateX(5px); }
    }
`;
document.head.appendChild(style);

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    // Ensure scene 1 is visible
    scenes.scene1.style.display = 'flex';
    scenes.scene1.style.opacity = '1';
});
