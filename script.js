const visitForm = document.getElementById('visit-form');
const visitDateInput = document.getElementById('visit-date');
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const noteForm = document.getElementById('note-form');
const noteInput = document.getElementById('note-input');
const notesList = document.getElementById('notes-list');
const memoryInput = document.getElementById('memory-input');
const saveMemoryButton = document.getElementById('save-memory');
const memoriesList = document.getElementById('memories-list');
const newPromptButton = document.getElementById('new-prompt');
const promptText = document.getElementById('prompt-text');

const prompts = [
  'What is one small thing that made you smile today?',
  'Share a song that reminds you of us and why.',
  'What is your favorite moment from the last time we were together?',
  'If you could plan a surprise date right now, what would it be?',
  'What is one thing you appreciate about our relationship?',
  'What memory do you want to make next time we meet?',
  'Share a dream you have for us in the next year.',
  'What is a new hobby or activity you would love to try together?',
  'Describe one reason you feel connected to me when we are apart.',
  'What is something you want to say to me but haven’t had the chance yet?'
];

function saveToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadFromStorage(key, fallback) {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : fallback;
}

function renderNotes() {
  const notes = loadFromStorage('ldc-notes', []);
  notesList.innerHTML = '';
  notes.forEach((note, index) => {
    const li = document.createElement('li');
    li.textContent = note;
    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.addEventListener('click', () => {
      notes.splice(index, 1);
      saveToStorage('ldc-notes', notes);
      renderNotes();
    });
    li.appendChild(removeButton);
    notesList.appendChild(li);
  });
}

function renderMemories() {
  const memories = loadFromStorage('ldc-memories', []);
  memoriesList.innerHTML = '';
  memories.slice().reverse().forEach((memory, index) => {
    const li = document.createElement('li');
    li.textContent = memory;
    memoriesList.appendChild(li);
  });
}

function updateCountdown() {
  const targetDate = localStorage.getItem('ldc-visit-date');
  if (!targetDate) return;
  const endTime = new Date(targetDate).getTime();
  const now = Date.now();
  const diff = endTime - now;

  if (diff <= 0) {
    daysEl.textContent = '00';
    hoursEl.textContent = '00';
    minutesEl.textContent = '00';
    secondsEl.textContent = '00';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  daysEl.textContent = String(days).padStart(2, '0');
  hoursEl.textContent = String(hours).padStart(2, '0');
  minutesEl.textContent = String(minutes).padStart(2, '0');
  secondsEl.textContent = String(seconds).padStart(2, '0');
}

function loadVisitDate() {
  const savedDate = localStorage.getItem('ldc-visit-date');
  if (savedDate) {
    visitDateInput.value = savedDate;
    updateCountdown();
  }
}

visitForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!visitDateInput.value) return;
  localStorage.setItem('ldc-visit-date', visitDateInput.value);
  updateCountdown();
});

noteForm.addEventListener('submit', event => {
  event.preventDefault();
  const note = noteInput.value.trim();
  if (!note) return;
  const notes = loadFromStorage('ldc-notes', []);
  notes.push(note);
  saveToStorage('ldc-notes', notes);
  noteInput.value = '';
  renderNotes();
});

saveMemoryButton.addEventListener('click', () => {
  const memory = memoryInput.value.trim();
  if (!memory) return;
  const memories = loadFromStorage('ldc-memories', []);
  memories.push(memory);
  saveToStorage('ldc-memories', memories);
  memoryInput.value = '';
  renderMemories();
});

function initializePrompt() {
  const storedPrompt = localStorage.getItem('ldc-prompt');
  if (storedPrompt) {
    promptText.textContent = storedPrompt;
  }
}

newPromptButton.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * prompts.length);
  const selectedPrompt = prompts[randomIndex];
  promptText.textContent = selectedPrompt;
  localStorage.setItem('ldc-prompt', selectedPrompt);
});

renderNotes();
renderMemories();
loadVisitDate();
initializePrompt();
setInterval(updateCountdown, 1000);
