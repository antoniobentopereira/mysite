// Music for the Reveal: a Token with a song plays it while it is held.
//   play(song)    grabbed: start or resume { id, src }, fading in. Any other song
//                 fades out and pauses.
//   release(id)   let go: that song fades out and pauses, keeping its spot.
//   stop()        the Reveal closes: everything stops, spots are forgotten.
//   playing()     the id of the song playing, or null. onChange hears each change.
// Nothing is downloaded until the first play (a grab, so browsers allow sound).
// Songs loop. Fades go through Web Audio, so they also work where a song's own
// volume can't be changed (iPhones).
const FADE_IN = 0.35; // seconds
const FADE_OUT = 0.7;

export function createMusic({ onChange = () => {} } = {}) {
  let ctx = null; // Web Audio, made at the first play
  const tracks = new Map(); // id -> { audio, gain, pausing }
  let current = null;

  function track({ id, src }) {
    if (!tracks.has(id)) {
      ctx ??= new AudioContext();
      const audio = new Audio(src);
      audio.loop = true;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      ctx.createMediaElementSource(audio).connect(gain).connect(ctx.destination);
      tracks.set(id, { audio, gain, pausing: null });
    }
    return tracks.get(id);
  }
  // Glide its volume from where it is now to `to` over `secs`
  function fade(t, to, secs) {
    const g = t.gain.gain, now = ctx.currentTime;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(to, now + secs);
  }
  function fadeOut(t) {
    fade(t, 0, FADE_OUT);
    clearTimeout(t.pausing);
    t.pausing = setTimeout(() => t.audio.pause(), FADE_OUT * 1000);
  }
  const set = (id) => { if (current !== id) { current = id; onChange(id); } };

  return {
    playing: () => current,

    play(song) {
      if (current && current !== song.id) fadeOut(tracks.get(current));
      const t = track(song);
      clearTimeout(t.pausing);
      ctx.resume().catch(() => {}); // can't: play() below finds out too
      fade(t, 1, FADE_IN);
      set(song.id);
      // Blocked or failed (no sound allowed, file missing): it isn't playing
      t.audio.play().catch(() => { if (current === song.id && t.audio.paused) set(null); });
    },

    release(id) {
      if (current !== id) return;
      fadeOut(tracks.get(id));
      set(null);
    },

    stop() {
      for (const t of tracks.values()) {
        clearTimeout(t.pausing);
        t.audio.pause();
        t.audio.removeAttribute('src'); // drop the download
        t.audio.load();
      }
      tracks.clear();
      ctx?.close().catch(() => {});
      ctx = null;
      set(null);
    },
  };
}
