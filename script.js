// Global variables
let gridSize = 16;
let currentMode = 'classic';
let currentColor = '#34495e';

// DOM elements
const sketchContainer = document.getElementById('sketch-container');
const rainbowBtn = document.getElementById('rainbow-btn');
const darkenBtn = document.getElementById('darken-btn');
const resetBtn = document.getElementById('reset-btn');

// Initialize the application
function init() {
    createGrid(gridSize);
    setupEventListeners();
    console.log('Etch-a-Sketch initialized with', gridSize, 'x', gridSize, 'grid');
}

// Create the grid
function createGrid(size) {
    // Clear existing grid
    sketchContainer.innerHTML = '';
    
    // Calculate square size
    const squareSize = 500 / size;
    
    console.log('Creating grid with', size, 'squares per side');
    console.log('Square size:', squareSize, 'px');
    
    // Create grid squares
    for (let i = 0; i < size * size; i++) {
        const square = document.createElement('div');
        square.classList.add('grid-square');
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;
        square.style.backgroundColor = 'white';
        square.dataset.opacity = '0'; // Track opacity for darkening mode
        
        // Add hover event listener for drawing
        square.addEventListener('mouseenter', handleSquareHover);
        
        sketchContainer.appendChild(square);
    }
    
    console.log('Grid created with', size * size, 'squares');
}

// Handle square hover (drawing)
function handleSquareHover(e) {
    const square = e.target;
    drawOnSquare(square);
}

// Draw on a square based on current mode
function drawOnSquare(square) {
    switch (currentMode) {
        case 'classic':
            square.style.backgroundColor = currentColor;
            square.style.opacity = '1';
            square.dataset.opacity = '1';
            break;
            
        case 'rainbow':
            square.style.backgroundColor = getRandomRGB();
            square.style.opacity = '1';
            square.dataset.opacity = '1';
            break;
            
        case 'darken':
            darkenSquare(square);
            break;
    }
}

// Darken square progressively
function darkenSquare(square) {
    let currentOpacity = parseFloat(square.dataset.opacity) || 0;
    
    if (currentOpacity < 1) {
        currentOpacity += 0.1;
        square.dataset.opacity = currentOpacity.toString();
        square.style.backgroundColor = currentColor;
        square.style.opacity = currentOpacity.toString();
    }
}

// Generate random RGB color
function getRandomRGB() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

// Reset grid
function resetGrid() {
    const squares = document.querySelectorAll('.grid-square');
    squares.forEach(square => {
        square.style.backgroundColor = 'white';
        square.style.opacity = '1';
        square.dataset.opacity = '0';
    });
    console.log('Grid reset');
}

// Set drawing mode
function setMode(mode) {
    currentMode = mode;
    
    // Update button styles
    rainbowBtn.classList.remove('active');
    darkenBtn.classList.remove('active');
    
    if (mode === 'rainbow') {
        rainbowBtn.classList.add('active');
    } else if (mode === 'darken') {
        darkenBtn.classList.add('active');
    }
    
    console.log('Mode changed to:', mode);
}

// Setup event listeners
function setupEventListeners() {
    // Mode buttons
    rainbowBtn.addEventListener('click', () => setMode('rainbow'));
    darkenBtn.addEventListener('click', () => setMode('darken'));
    
    // Reset button
    resetBtn.addEventListener('click', resetGrid);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'r') setMode('rainbow');
        if (e.key === 'd') setMode('darken');
        if (e.key === 'c') {
            setMode('classic');
            rainbowBtn.classList.remove('active');
            darkenBtn.classList.remove('active');
        }
        if (e.key === 'Escape') resetGrid();
    });
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);