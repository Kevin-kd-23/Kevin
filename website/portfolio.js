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

// Notify readers of a later release without interrupting an open work or playing film.
(() => {
  const revision = document.documentElement.dataset.release;
  if (!revision || !/^https?:$/.test(location.protocol)) return;
  let checking = false;
  let lastCheck = 0;
  let reminder;

  async function checkVersion() {
    if (document.hidden || checking || Date.now() - lastCheck < 60000) return;
    checking = true;
    lastCheck = Date.now();
    try {
      const url = new URL('release.json', document.baseURI);
      url.searchParams.set('check', Math.floor(lastCheck / 60000));
      const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(10000) });
      if (!response.ok) return;
      const { version } = await response.json();
      if (!/^[a-f0-9]{16}$/.test(version)) return;
      if (version === revision) {
        reminder?.remove();
        reminder = null;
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
  window.addEventListener('pageshow', checkVersion);
  document.addEventListener('visibilitychange', checkVersion);
  setInterval(checkVersion, 90000);
})();
