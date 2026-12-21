'use strict';

// These stable project IDs are also used in the PDF and DOCX.
(() => {
  const requested = new URLSearchParams(location.search).get('project');
  const index = caseRecords.findIndex(record => record.kind === requested);
  if (index >= 0 && !location.hash) {
    byId('projects').scrollIntoView({behavior:'instant'});
    showCase(index);
  }
})();

// Refresh an outdated landing page once. After the reader starts interacting,
// a new release is always opt-in so an open film or project is never interrupted.
(() => {
  const revision = document.documentElement.dataset.release;
  if (!revision || !/^https?:$/.test(location.protocol)) return;
  let checking = false;
  let lastCheck = 0;
  let reminder;
  let untouched=true;
  const events=['pointerdown','keydown','wheel','touchstart','scroll'];
  function interaction() {
    untouched=false;
    for (const name of events) window.removeEventListener(name,interaction);
  }
  for (const name of events) window.addEventListener(name,interaction,{passive:true});

  async function checkVersion(initial=false) {
    if (document.hidden || checking || Date.now() - lastCheck < 60000) return;
    checking = true;
    lastCheck = Date.now();
    try {
      const url = new URL('release.json', document.baseURI);
      url.searchParams.set('check', lastCheck);
      const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(10000) });
      if (!response.ok) return;
      const { version } = await response.json();
      if (!/^[a-f0-9]{16}$/.test(version)) return;
      if (version === revision) {
        reminder?.remove();
        reminder = null;
        return;
      }
      const landing=new URL(location.href);
      if (initial===true && untouched && !document.hidden && !landing.searchParams.has('v') &&
          !landing.searchParams.has('project') && !landing.hash && !window.scrollY &&
          performance.now()<4000 && !document.querySelector('dialog[open]')) {
        landing.searchParams.set('v',version);
        location.replace(landing);
        return;
      }
      if (!reminder) {
        reminder = element('a', pair('網站已更新，查看新版', 'View the updated site'));
        reminder.id = 'release-link';
        document.body.append(reminder);
      }
      const refresh = () => {
        const target = new URL(location.href);
        target.searchParams.set('v', version);
        reminder.href = target.href;
      };
      refresh();
      reminder.onclick = refresh;
    } catch {
      // Reading offline and unsupported clients can continue with their current copy.
    } finally {
      checking = false;
    }
  }
  checkVersion(true);
  window.addEventListener('pageshow', checkVersion);
  document.addEventListener('visibilitychange', checkVersion);
  setInterval(checkVersion, 90000);
})();
