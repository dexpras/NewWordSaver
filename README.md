# NewWords Saver

A minimal Chrome extension for collecting unfamiliar English words while reading on the web.

## What it does

- Select a single word on any page.
- Right-click and use `Save "word" to NewWords`.
- The extension fetches a meaning for the word and stores it with the entry.
- Review saved words and meanings in the extension popup.
- Remove entries, clear the list, or export everything as `words.txt`.

## How to load it in Chrome

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Choose this folder: `d:\xampp\htdocs\NewWords`.

## Storage model

- The extension stores words in `chrome.storage.local`.
- Meanings are fetched from `https://api.dictionaryapi.dev` when you save a word.
- The extension stores only the word, its meaning, and the save timestamp.
- Chrome extensions cannot directly append to an arbitrary local text file during normal browsing.
- The provided export button downloads the current list as a text file, which matches the existing `words.txt` format.

## Store readiness

- Extension icons are expected in `icons/`.
- Suggested Chrome Web Store copy is in `STORE_LISTING.md`.
- Privacy disclosure text is in `PRIVACY.md`.
