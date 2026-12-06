# 09: Music

**What to build:** Grabbing the Djavan vinyl plays Djavan's song; grabbing the Hermeto Token (still a stand-in) plays Hermeto's. One small music module owned by the Reveal, driven by the physics grab and release events: grab starts or resumes with a short fade-in; release fades out and pauses, keeping the position; the song loops at the end; starting one pauses the other; closing the Reveal stops both and forgets positions. Audio is created on the first grab, so song files download only then. The controller publishes the playing song (`djavan` / `hermeto` / none). 3D Tokens learn whether their song is playing through the `update` input (`aim` gains a `playing` flag); the vinyl slides its disc halfway out of the sleeve's side and spins it while playing, and slides it back after.

**Blocked by:** 08

**Status:** ready-for-agent

- [ ] Grab → plays (fade in); release → fades out and pauses; re-grab resumes from the same spot
- [ ] Loops at the end; only one song at a time; close stops everything
- [ ] Song files not requested until the first grab (test)
- [ ] Published playing state
- [ ] Token contract gains the `playing` flag without breaking Norte Tokens
- [ ] Vinyl disc slides halfway out and spins while playing, slides back after
- [ ] Automated grab test if reliable in headless Chrome; otherwise a manual check
- [ ] No sound in the simple version (no Tokens)

## Manual checks (Antonio)

- [ ] Grab and release the vinyl: the fade in and out feels right
- [ ] Switching between the vinyl and Hermeto switches songs
- [ ] Closing the Reveal stops the music
- [ ] The disc sliding out and spinning looks good
