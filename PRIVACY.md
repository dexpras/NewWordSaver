# Privacy Disclosure

NewWords Saver stores your saved words locally in `chrome.storage.local` inside your browser profile.

When you save a word, the extension sends that selected word to `https://api.dictionaryapi.dev` to retrieve a definition. No account, authentication token, or background tracking is used by the extension.

The extension does not:

- collect personal identity information
- sell user data
- use remote code
- track browsing history outside the page where you explicitly save a selected word

## Data used by the extension

- Selected word text that you choose to save
- Save timestamp
- Retrieved dictionary meaning

## Purpose of the data

- Build and display your personal vocabulary list
- Show when a word was saved
- Export your saved words as a text file

## Data storage

- Local browser storage: saved word entries
- External network request: dictionary lookup to `api.dictionaryapi.dev` at save time
