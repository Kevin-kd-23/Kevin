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
function addList(container, items) {
  for (const item of items) container.append(element('li', item));
}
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
  addList(list, role.duties);
  entry.append(summary, list);
  if (role.note) entry.append(element('p', role.note));
  byId('roles').append(entry);
}
addPairs(byId('tools'), skills);
addPairs(byId('schools'), data.education);
addList(byId('undergrad'), data.undergraduateDetails);
addPairs(byId('language-list'), data.languages);
addList(byId('strength-list'), data.strengths);
writeText(byId('interest-list'), data.interests);
for (const item of contact) {
  byId('links').append(element('strong', item.label), link(item.value, item.href));
}

byId('print').addEventListener('click', () => window.print());

