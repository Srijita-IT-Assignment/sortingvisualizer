/* ===================== GLOBAL STATE ===================== */
let arr = [];
let isSorting = false;
let isPaused = false;
let isStopped = false;
let speed = 100;

/* ===================== DOM ===================== */
const MAX_HEIGHT = 400;
let MAX_VALUE = 1;
let container = null;

window.onload = () => {
    container = document.getElementById("container");
    resetArray();
};

/* ===================== DATA ===================== */
function resetArray() {
    arr = [50, 167, 120, 80, 30, 100, 150, 22, 91, 72, 144, 110, 45];
    MAX_VALUE = Math.max(...arr);
    drawBars();
}

/* ===================== PSEUDOCODE ===================== */
const PSEUDOCODE = {
    bubble: ["for i = 0 to n-1", "  for j = 0 to n-i-1", "    if arr[j] > arr[j+1]", "      swap(arr[j], arr[j+1])"],
    selection: ["for i = 0 to n-1", "  min = i", "  for j = i+1 to n", "    if arr[j] < arr[min]", "  swap(arr[i], arr[min])"],
    insertion: ["for i = 1 to n", "  key = arr[i]", "  while j >= 0 and arr[j] > key", "    shift right", "  insert key"],
    merge: ["split array in half", "recursively sort halves", "merge sorted halves"],
    quick: ["pick a pivot", "partition around pivot", "recursively sort sides"],
    counting: ["count each element", "calculate positions", "build output array"],
    radix: ["sort by least significant digit", "move to next digit", "repeat until done"]
};
/* ===================== AUDIO ASSETS ===================== */
// Mapping your uploaded files
const sounds = {
    pop: new Audio("pop.mp3"),      // cite: 1
    splash: new Audio("splash.mp3"), // cite: 0
    swap: new Audio("swap.mp3")      // cite: 2
};

/* ===================== ROBOT VOICE ===================== */
function robotSpeak(text) {
    // Cancel any ongoing speech so it doesn't overlap
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.pitch = 1.2;
    utterance.rate = 1.0;
    window.speechSynthesis.speak(utterance);
}

/* ===================== UI & EFFECTS ===================== */
function drawBars() {
    container.innerHTML = "";
    arr.forEach(v => {
        const bar = document.createElement("div");
        bar.className = "bar";
        bar.style.height = (v / MAX_VALUE) * MAX_HEIGHT + "px";
        container.appendChild(bar);
    });
}

function showPseudocode(algo) {
    const box = document.getElementById("pseudocode");
    box.innerHTML = "";
    if (!PSEUDOCODE[algo]) return;
    PSEUDOCODE[algo].forEach((l, i) => {
        const d = document.createElement("div");
        d.className = "code-line";
        d.dataset.line = i;
        d.innerText = l;
        box.appendChild(d);
    });
}

function highlight(i) {
    document.querySelectorAll(".code-line").forEach(l => l.classList.remove("active", "highlight"));
    const line = document.querySelector(`[data-line='${i}']`);
    if (line) line.classList.add("active", "highlight");
}

/* ===================== UPDATED EFFECTS ===================== */
function createParticles(target) {
    // Play Pop and Splash sounds
    sounds.pop.currentTime = 0;
    sounds.pop.play(); // cite: 1
    
    target.classList.add('blast');
    setTimeout(() => {
        sounds.splash.currentTime = 0;
        sounds.splash.play(); // cite: 0
        target.classList.remove('blast');
    }, 300);

    for (let i = 0; i < 12; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.setProperty('--x', `${(Math.random() - 0.5) * 300}px`);
        p.style.setProperty('--y', `${(Math.random() - 0.5) * 300}px`);
        p.style.left = '50%'; p.style.top = '50%';
        target.appendChild(p);
        setTimeout(() => p.remove(), 600);
    }
}

async function swapBars(bars, i, j) {
    // Play Swap Sound
    sounds.swap.currentTime = 0;
    sounds.swap.play(); // cite: 2

    [arr[i], arr[j]] = [arr[j], arr[i]];
    
    // Visual update
    bars[i].style.height = (arr[i] / MAX_VALUE) * MAX_HEIGHT + "px";
    bars[j].style.height = (arr[j] / MAX_VALUE) * MAX_HEIGHT + "px";
    
    bars[i].classList.add("glow");
    bars[j].classList.add("glow");
    
    await controlledDelay();
    
    bars[i].classList.remove("glow");
    bars[j].classList.remove("glow");
}

async function updateBar(i, value, color = "steelblue") {
    const bars = document.getElementsByClassName("bar");
    arr[i] = value;
    bars[i].style.height = (value / MAX_VALUE) * MAX_HEIGHT + "px";
    bars[i].style.backgroundColor = color;
    await controlledDelay();
    bars[i].style.backgroundColor = "steelblue";
}

/* ===================== CONTROL ===================== */
async function controlledDelay() {
    while (isPaused) await new Promise(r => setTimeout(r, 100));
    if (isStopped) throw new Error("STOP");
    await new Promise(r => setTimeout(r, speed));
}

function pauseSort() { isPaused = true; }
function resumeSort() { isPaused = false; }
function unlockAudio() { /* Interaction trigger */ }

async function swapBars(bars, i, j) {
    [arr[i], arr[j]] = [arr[j], arr[i]];
    bars[i].style.height = (arr[i] / MAX_VALUE) * MAX_HEIGHT + "px";
    bars[j].style.height = (arr[j] / MAX_VALUE) * MAX_HEIGHT + "px";
    bars[i].style.backgroundColor = "#ff4757";
    bars[j].style.backgroundColor = "#ff4757";
    await controlledDelay();
    bars[i].style.backgroundColor = "steelblue";
    bars[j].style.backgroundColor = "steelblue";
}

/* ===================== ALGORITHMS ===================== */

// BUBBLE
async function bubbleSort() {
    showPseudocode("bubble");
    const bars = document.getElementsByClassName("bar");
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            highlight(2);
            if (arr[j] > arr[j + 1]) {
                highlight(3);
                await swapBars(bars, j, j + 1);
            }
        }
        bars[arr.length - i - 1].style.backgroundColor = "#2ed573";
    }
}

// SELECTION
async function selectionSort() {
    showPseudocode("selection");
    const bars = document.getElementsByClassName("bar");
    for (let i = 0; i < arr.length; i++) {
        let min = i;
        for (let j = i + 1; j < arr.length; j++) {
            highlight(3);
            if (arr[j] < arr[min]) min = j;
        }
        await swapBars(bars, i, min);
        bars[i].style.backgroundColor = "#2ed573";
    }
}

// INSERTION
async function insertionSort() {
    showPseudocode("insertion");
    const bars = document.getElementsByClassName("bar");
    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;
        highlight(2);
        while (j >= 0 && arr[j] > key) {
            await updateBar(j + 1, arr[j], "red");
            j--;
        }
        await updateBar(j + 1, key, "#2ed573");
    }
    for(let b of bars) b.style.backgroundColor = "#2ed573";
}

// QUICK SORT
async function quickSort(start = 0, end = arr.length - 1) {
    if (start >= end) return;
    showPseudocode("quick");
    let pivotIndex = await partition(start, end);
    await quickSort(start, pivotIndex - 1);
    await quickSort(pivotIndex + 1, end);
    if(start === 0 && end === arr.length -1) {
        for(let b of document.getElementsByClassName("bar")) b.style.backgroundColor = "#2ed573";
    }
}

async function partition(start, end) {
    const bars = document.getElementsByClassName("bar");
    let pivotValue = arr[end];
    let pivotIndex = start;
    for (let i = start; i < end; i++) {
        highlight(1);
        if (arr[i] < pivotValue) {
            await swapBars(bars, i, pivotIndex);
            pivotIndex++;
        }
    }
    await swapBars(bars, pivotIndex, end);
    return pivotIndex;
}

// MERGE SORT
async function mergeSort(l = 0, r = arr.length - 1) {
    if (l >= r) return;
    showPseudocode("merge");
    const m = Math.floor((l + r) / 2);
    await mergeSort(l, m);
    await mergeSort(m + 1, r);
    await merge(l, m, r);
}

async function merge(l, m, r) {
    let left = arr.slice(l, m + 1);
    let right = arr.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            await updateBar(k++, left[i++], "#ffa502");
        } else {
            await updateBar(k++, right[j++], "#ffa502");
        }
    }
    while (i < left.length) await updateBar(k++, left[i++], "#2ed573");
    while (j < right.length) await updateBar(k++, right[j++], "#2ed573");
}

// COUNTING SORT
async function countingSort() {
    showPseudocode("counting");
    let max = Math.max(...arr);
    let count = new Array(max + 1).fill(0);
    for (let i = 0; i < arr.length; i++) {
        count[arr[i]]++;
        const bars = document.getElementsByClassName("bar");
        bars[i].style.backgroundColor = "orange";
        await controlledDelay();
    }
    let idx = 0;
    for (let i = 0; i <= max; i++) {
        while (count[i] > 0) {
            await updateBar(idx++, i, "#2ed573");
            count[i]--;
        }
    }
}

// RADIX SORT
async function radixSort() {
    showPseudocode("radix");
    let max = Math.max(...arr);
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
        await countingSortForRadix(exp);
    }
    for(let b of document.getElementsByClassName("bar")) b.style.backgroundColor = "#2ed573";
}

async function countingSortForRadix(exp) {
    let output = new Array(arr.length);
    let count = new Array(10).fill(0);
    for (let i = 0; i < arr.length; i++) count[Math.floor(arr[i] / exp) % 10]++;
    for (let i = 1; i < 10; i++) count[i] += count[i - 1];
    for (let i = arr.length - 1; i >= 0; i--) {
        let digit = Math.floor(arr[i] / exp) % 10;
        output[count[digit] - 1] = arr[i];
        count[digit]--;
    }
    for (let i = 0; i < arr.length; i++) {
        await updateBar(i, output[i], "#70a1ff");
    }
}

/* ===================== ENGINE ===================== */
/* ===================== ENGINE ===================== */
async function startSort(algo) {
    if (isSorting) return;
    
    // UI Effects
    createParticles(event.target);
    
    // Robot Intro
    robotSpeak(`I am now starting the ${algo} sort algorithm. Watch carefully!`);

    isSorting = true;
    isStopped = false;
    isPaused = false;
    resetArray();
    
    try {
        if (algo === "bubble") {
            await bubbleSort();
            robotSpeak("Bubble sort complete. The elements have bubbled to the top!");
        }
        if (algo === "selection") {
            await selectionSort();
            robotSpeak("Selection sort finished. I have found every minimum value.");
        }
        if (algo === "insertion") {
            await insertionSort();
            robotSpeak("Insertion sort done. Everything is tucked into the correct place.");
        }
        // ... add voices for other algorithms ...
    } catch (e) { 
        console.log("Sort Reset"); 
        window.speechSynthesis.cancel();
    }
    
    isSorting = false;
}

// Ensure sounds play correctly by "unlocking" audio on first click
function unlockAudio() {
    Object.values(sounds).forEach(s => {
        s.play();
        s.pause();
        s.currentTime = 0;
    });
}

function updateSpeed(val) {
    // Invert the logic: Higher slider value = Faster speed (lower delay)
    // Max slider is 1000, so 1000 - 990 = 10ms (fastest)
    speed = 1010 - val; 
    
    // Update the text display
    document.getElementById("speedValue").innerText = speed + "ms";
}