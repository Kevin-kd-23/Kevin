'use strict';

function writeText(node, value) {
  if (!Array.isArray(value)) {
    node.textContent = value;
    return;
  }
  node.replaceChildren();
  for (const [index, text] of value.entries()) {
    const line = document.createElement('span');
    line.lang = index === 0 ? 'zh-HK' : 'en';
    line.textContent = text;
    node.append(line);
  }
}
const { profile, skills, contact } = window.resumeData;
const byId = id => document.getElementById(id);
function element(tag, text) {
  const node = document.createElement(tag);
  writeText(node, text);
  return node;
}
function link(text, url) {
  const node = element('a', text);
  node.href = url;
  return node;
}
function addPairs(container, pairs) {
  for (const [title, description] of pairs) {
    container.append(element('dt', title), element('dd', description));
  }
}
function addList(container, items, withLinks = false) {
  for (const item of items) {
    const row = element('li', item.text ?? item);
    if (withLinks && item.id) row.id = item.id;
    container.append(row);
  }
}
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
// Keep the full-size assets for case studies, inspection and print.
const compactMedia = matchMedia('(max-width: 860px), (hover: none) and (pointer: coarse)');
function previewURL(src) {
  if (!compactMedia.matches && !navigator.connection?.saveData) return mediaURL(src);
  const kind = /\.(webm|mp4)$/.test(src) ? '.mp4' : '.webp';
  return mediaURL(src.replace(/^assets\//,'assets/sm-').replace(/\.[^.]+$/,kind));
}
const pair = (zh, en) => [zh, en];
const small = (tag, value, className) => {
  const node = element(tag, value);
  node.className = className;
  return node;
};
function animateIn(node) {
  if (!reducedMotion.matches && node.animate) {
    node.animate([{ opacity: .5, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
      { duration: 260, easing: 'cubic-bezier(.16,.75,.25,1)' });
  }
}
function mediaURL(src) {
  const version = document.documentElement.dataset.media;
  return version && src.startsWith('assets/') ? src + '?v=' + version : src;
}

function workFigure(src,caption) {
  const figure = document.createElement('figure');
  const image = document.createElement('img');
  image.src = mediaURL(src);
  image.alt = '';
  image.loading = 'lazy';
  figure.append(image,element('figcaption',caption));
  return figure;
}
const artView = byId('art-view');
const folioNumber = (i,n) => [i+1,n].map(x=>String(x).padStart(2,'0')).join(' / ');
const caseDialog = byId('case-dialog');
const head = document.querySelector('.site-head');
function clamp(value) { return Math.min(1,Math.max(0,value)); }
const viewWork = pair('點擊查看作品', 'View work');

writeText(byId('name'), profile.name);
writeText(byId('role'), profile.role);
writeText(byId('bio'), profile.bio);
writeText(byId('location'), profile.location);

const data = window.resumeData;
for (const role of data.experience) {
  const entry = document.createElement('details');
  const summary = document.createElement('summary');
  const date = element('span', role.period);
  date.className = 'period';
  summary.append(element('strong', role.title), date);
  const list = document.createElement('ul');
  addList(list, role.duties, true);
  entry.append(summary, list);
  if (role.note) entry.append(element('p', role.note));
  byId('roles').append(entry);
}
addPairs(byId('tools'), skills.map(skill => [skill.name, viewWork]));
addPairs(byId('schools'), data.education);
addList(byId('undergrad'), data.undergraduateDetails, true);
addPairs(byId('language-list'), data.languages);
addList(byId('strength-list'), data.strengths);
writeText(byId('interest-list'), data.interests);
for (const item of contact) {
  byId('links').append(element('strong', item.label), link(item.value, item.href));
}

byId('print').addEventListener('click', () => window.print());


const roles = [...byId('roles').querySelectorAll('details')];
