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

// albums start on whichever track the artist features, so the first press of
// play picks the first track that streams instead. a single track's page has no
// list to pick from, so it plays as usual.
addEventListener(
  'click',
  function onClick(ev) {
    const play =
      '.inline_player .playbutton, .embeddedplaybutton, #artarea, .artlink, ' +
      '#tinyplayer'
    const track =
      '.track_row_view .play_status:not(.disabled), ' +
      '#tracklist_ul li:not(.nostream)'
    const skip = '.nextbutton, .prevbutton'

    if (ev.target.id === 'infolink') return // a plain link in #tinyplayer.
    const first = document.querySelector(track)
    if (!first || !ev.target.closest(`${play}, ${track}, ${skip}`)) return
    removeEventListener('click', onClick, true) // first press only.
    if (!ev.target.closest(play)) return
    ev.preventDefault()
    ev.stopImmediatePropagation()
    first.click()
  },
  true
)
