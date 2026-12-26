// Serialized into an extra HTML file in the local private WebKit build only.
// The disposable club lives in memory, even on a device with a save on this origin.
export function preview(storage) {
  const params = new URLSearchParams(location.search);
  const off = params.get('voice') === 'off';
  const renamed = params.get('name') === 'barrow';
  const keys = new Map(Object.entries(storage));
  if (renamed) {
    const club = JSON.parse(keys.get('nrl-sim-save-slot-1'));
    Object.assign(club.squad[0], { name: 'Leon Baker', commentaryName: 'barrow' });
    keys.set('nrl-sim-save-slot-1', JSON.stringify(club));
  }
  keys.set('nrlsim.iosInstallHintShown', '1');
  keys.set('nrl-sim-labs', JSON.stringify({ visible: true, on: {}, hintsSeen: [], commentary: off ? 'off' : 'caller-c' }));
  Object.defineProperty(window, 'localStorage', { value: {
    get length() { return keys.size; }, key: i => [...keys.keys()][i] ?? null,
    getItem: k => keys.get(k) ?? null, setItem: (k, v) => keys.set(k, String(v)),
    removeItem: k => keys.delete(k), clear: () => keys.clear(),
  } });
  addEventListener('DOMContentLoaded', () => {
    const panel = document.createElement('section');
    panel.style.cssText = 'position:fixed;inset:0;z-index:2147483647;overflow:auto;background:#051933;color:white;text-align:center;font:16px system-ui;pointer-events:auto';
    panel.innerHTML = `<h2>${off ? 'Crowd only' : 'Caller C'} · ${renamed ? 'Leon Baker, called Barrow' : 'Marlow’s try'}</h2>
      <p>Disposable club · Turn your phone sideways</p><p id="last-action"></p>
      <button disabled id="check-sound">Check sound</button>
      <button disabled id="play-try">Play the try</button>
      <p role="status"></p><a style="color:#87e5ff" href="?voice=${off ? 'on' : 'off'}&name=${renamed ? 'barrow' : 'auto'}">Switch Caller C ${off ? 'on' : 'off'}</a>
      <p><a style="color:#87e5ff" href="?name=${renamed ? 'auto' : 'barrow'}">Try ${renamed ? 'Marlow' : 'a renamed player'}</a></p>`;
    document.body.append(panel);
    for (const button of panel.querySelectorAll('button')) button.style.cssText = 'background:#ffd831;color:#051933;font:bold 17px system-ui;padding:14px;border-radius:10px;cursor:pointer';
    const check = panel.querySelector('#check-sound'), play = panel.querySelector('#play-try'), status = panel.querySelector('[role=status]');
    try {
      const key = 'caller-c-last-action', last = sessionStorage.getItem(key);
      if (last) panel.querySelector('#last-action').textContent = 'Page reopened after ' + last;
      document.addEventListener('click', e => {
        const control = e.target.closest('#play-try,[data-hud="advance"],[data-skip-pill],[data-skip],[data-back-to-club]');
        if (control) sessionStorage.setItem(key, control.textContent.trim().slice(0, 40));
      }, true);
    } catch { /* Optional reload diagnostic. */ }
    const startup = setTimeout(() => {
      clearInterval(watch);
      status.textContent = 'Club did not load. Refresh or open in Safari.';
    }, 30000);
    const watch = setInterval(() => {
      const resume = document.querySelector('[data-nrl-continue-1]:enabled');
      if (!resume) return;
      clearInterval(watch);
      clearTimeout(startup);
      check.disabled = false;
      async function start(sample) {
        check.disabled = play.disabled = true;
        status.textContent = 'Starting sound…';
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 7000);
        const timeout = new Promise((_, reject) => controller.signal.addEventListener('abort', reject));
        let source, gain;
        try {
          // This is an explicit listening tap. Ask iOS to use its media route
          // before creating or resuming Web Audio, including after a retry.
          try {
            const session = navigator.audioSession;
            if (session && session.type !== 'playback') session.type = 'playback';
          } catch { /* Session selection is optional. Still try normal Web Audio. */ }
          const context = await Promise.race([window.__callerCAudio(), timeout]);
          if (context.state !== 'running') throw Error('paused');
          if (sample) {
            const fetched = await fetch(off ? 'audio/sfx/whistle.m4a' : 'audio/caller-c/break.m4a', { signal: controller.signal });
            const clip = await Promise.race([context.decodeAudioData(await fetched.arrayBuffer()), timeout]);
            source = context.createBufferSource();
            source.buffer = clip;
            gain = context.createGain();
            gain.gain.value = .8;
            source.connect(gain);
            gain.connect(context.destination);
            status.textContent = off ? 'Listen for a whistle.' : 'Listen for “Straight through!”';
            const finished = new Promise(resolve => { source.onended = resolve; });
            source.start();
            await Promise.race([finished, timeout]);
            if (context.state !== 'running') throw Error('paused');
            status.textContent = 'Heard it? Tap Play the try.';
            check.textContent = 'Replay sound';
            check.disabled = play.disabled = false;
          } else {
            status.textContent = 'Watch the next ten seconds.';
            resume.click();
            panel.remove();
          }
        } catch {
          try { source?.stop(); } catch { /* May never have started. */ }
          check.textContent = 'Retry sound';
          check.disabled = false;
          status.textContent = 'Check volume and Silent Mode, then retry or open in Safari.';
        } finally {
          clearTimeout(timer);
          source?.disconnect();
          gain?.disconnect();
        }
      }
      check.onclick = () => start(true);
      play.onclick = () => start(false);
    }, 80);
  });
}
