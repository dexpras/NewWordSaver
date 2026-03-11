const STORAGE_KEY = "savedWords";
const MENU_ID = "save-selected-word";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: MENU_ID,
    title: 'Save "%s" to NewWords',
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener(async (info) => {
  if (info.menuItemId !== MENU_ID || !info.selectionText) {
    return;
  }

  const normalizedWord = normalizeSelection(info.selectionText);
  if (!normalizedWord) {
    return;
  }

  const { savedWords = [] } = await chrome.storage.local.get(STORAGE_KEY);
  const exists = savedWords.some(
    (entry) => entry.word.toLowerCase() === normalizedWord.toLowerCase()
  );

  if (exists) {
    return;
  }

  const meaning = await fetchMeaning(normalizedWord);

  savedWords.unshift({
    word: normalizedWord,
    meaning,
    savedAt: new Date().toISOString()
  });

  await chrome.storage.local.set({ [STORAGE_KEY]: savedWords });
});

function normalizeSelection(selectionText) {
  const trimmed = selectionText.trim();
  if (!trimmed) {
    return "";
  }

  const collapsed = trimmed.replace(/\s+/g, " ");
  if (collapsed.includes(" ")) {
    return "";
  }

  const cleaned = collapsed.replace(/^[^a-zA-Z]+|[^a-zA-Z'-]+$/g, "");
  if (!cleaned || !/[a-zA-Z]/.test(cleaned)) {
    return "";
  }

  return cleaned;
}

async function fetchMeaning(word) {
  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`
    );
    if (!response.ok) {
      return "";
    }

    const payload = await response.json();
    if (!Array.isArray(payload)) {
      return "";
    }

    for (const entry of payload) {
      if (!Array.isArray(entry.meanings)) {
        continue;
      }

      for (const meaning of entry.meanings) {
        if (!Array.isArray(meaning.definitions)) {
          continue;
        }

        for (const definition of meaning.definitions) {
          if (definition?.definition) {
            return definition.definition;
          }
        }
      }
    }
  } catch {
    return "";
  }

  return "";
}
