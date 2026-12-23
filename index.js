// Bandcamp never tells the browser it has a next or previous track, so those
// keys do nothing. album pages and embedded players share these button classes.
for (const [action, button] of [
  ['nexttrack', '.nextbutton'],
  ['previoustrack', '.prevbutton']
])
  if (document.querySelector(button))
    navigator.mediaSession.setActionHandler(action, () =>
      document.querySelector(button)?.click()
    )
