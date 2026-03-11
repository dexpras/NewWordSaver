const STORAGE_KEY = "savedWords";

const countNode = document.getElementById("count");
const hintNode = document.getElementById("hint");
const wordListNode = document.getElementById("wordList");
const template = document.getElementById("wordItemTemplate");
const exportBtn = document.getElementById("exportBtn");
const clearBtn = document.getElementById("clearBtn");

document.addEventListener("DOMContentLoaded", async () => {
  await renderWords();
});

exportBtn.addEventListener("click", async () => {
  const words = await getWords();
  if (!words.length) {
    return;
  }

  const content = words
    .map((entry) => {
      if (entry.meaning) {
        return `${entry.word} - ${entry.meaning}`;
      }

      return entry.word;
    })
    .join("\n");
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);

  try {
    await chrome.downloads.download({
      url,
      filename: "words.txt",
      saveAs: true
    });
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
});

clearBtn.addEventListener("click", async () => {
  await chrome.storage.local.set({ [STORAGE_KEY]: [] });
  await renderWords();
});

async function renderWords() {
  const words = await getWords();
  countNode.textContent = String(words.length);
  hintNode.hidden = words.length > 0;
  wordListNode.replaceChildren();

  for (const entry of words) {
    const fragment = template.content.cloneNode(true);
    const item = fragment.querySelector(".word-item");
    const wordNode = fragment.querySelector(".word");
    const definitionNode = fragment.querySelector(".definition");
    const metaNode = fragment.querySelector(".meta");
    const removeBtn = fragment.querySelector(".remove-btn");

    wordNode.textContent = entry.word;
    definitionNode.textContent = entry.meaning || "Meaning not found yet.";
    metaNode.textContent = formatMeta(entry);
    removeBtn.addEventListener("click", async () => {
      await removeWord(entry.word);
      await renderWords();
    });

    wordListNode.appendChild(item);
  }
}

async function getWords() {
  const { savedWords = [] } = await chrome.storage.local.get(STORAGE_KEY);
  return savedWords;
}

async function removeWord(wordToRemove) {
  const words = await getWords();
  const nextWords = words.filter((entry) => entry.word !== wordToRemove);
  await chrome.storage.local.set({ [STORAGE_KEY]: nextWords });
}

function formatMeta(entry) {
  return entry.savedAt ? new Date(entry.savedAt).toLocaleString() : "";
}
