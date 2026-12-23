'use strict';

(() => {
  // A two-page print edition, typeset from the same records as the screen edition.
  function printHeading(zh,en) { return element('h2',pair(zh,en)); }
  function definitionList(pairs) {
    const list=document.createElement('dl');
    addPairs(list,pairs);
    return list;
  }
  function printPage(subtitle) {
    const page=document.createElement('section');
    page.className='print-page';
    const head=document.createElement('header');
    head.append(element('h1',data.profile.name),small('p',subtitle,'compact'));
    head.append(document.querySelector('#contact .site-signature').cloneNode(true));
    page.append(head);
    byId('print-sheet').append(page);
    return page;
  }
  const firstPage = printPage(data.profile.role);
  const printHead = firstPage.querySelector('header');
  printHead.classList.add('cv-identity');
  printHead.append(small('p',data.profile.location,'compact'));
  if (data.portrait) {
    const portrait = new Image();
    portrait.className = 'cv-portrait';
    portrait.alt = data.profile.name.join(' / ');
    portrait.src = data.portrait;
    printHead.append(portrait);
  }
  firstPage.append(element('p',data.profile.bio));
  const columns=document.createElement('div');
  columns.className='print-columns';
  const left=document.createElement('div');
  left.append(printHeading('教育背景','Education'),definitionList(data.education));
  const courseList=document.createElement('ul');
  addList(courseList,data.undergraduateDetails);
  left.append(courseList,printHeading('個人優勢','Strengths'));
  const strengthList=document.createElement('ul');
  addList(strengthList,data.strengths);
  left.append(strengthList);
  const right=document.createElement('div');
  right.append(printHeading('聯絡','Contact'));
  const book=link(pair('精選作品集 PDF','Portfolio PDF'),document.querySelector('#contact .site-signature').href+'assets/kevin-portfolio.pdf');
  const bookLine=small('p','','compact');
  bookLine.append(book);
  right.append(bookLine);
  for (const item of data.contact) {
    const p=small('p',item.label,'compact');
    p.append(document.createElement('br'),link(item.href.startsWith('https:')?item.href:item.value,item.href));
    right.append(p);
  }
  const skillsList=document.createElement('ul');
  addList(skillsList,data.skills.map(skill => skill.name));
  right.append(printHeading('職業技能','Skills'),skillsList,printHeading('語言能力','Languages'),
    definitionList(data.languages));
  left.append(printHeading('興趣愛好','Interests'),element('p',data.interests));
  columns.append(left,right);
  firstPage.append(columns);

  const secondPage=printPage(pair('工作與實踐經歷','Work and experience'));
  for (const role of data.experience) {
    const job=document.createElement('article');
    job.append(element('h3',role.title),small('p',role.period,'compact small'));
    const duties=document.createElement('ul');
    addList(duties,role.duties);
    job.append(duties);
    if (role.note) job.append(small('p',role.note,'small'));
    secondPage.append(job);
  }
  secondPage.append(printHeading('精選作品','Selected work'));
  for (const record of caseRecords.filter(record => Object.hasOwn(printDescriptions,record.kind))) {
    const project=document.createElement('article');
    const title=small('h3',record.title,'compact');
    const target=link('',document.querySelector('#contact .site-signature').href+'?project='+encodeURIComponent(record.kind));
    target.append(...title.childNodes);
    title.append(target);
    project.append(title,element('p',printDescriptions[record.kind]));
    secondPage.append(project);
  }
})();
