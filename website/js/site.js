window.resumeData = {
  profile: {
    name: ['鄧凱文', 'Kevin'],
    role: ['平面及多媒體設計師', 'Graphic and Multimedia Designer'],
    bio: [
      '我在香港從事平面與多媒體設計，曾為珠海科技創新促進會設計品牌角色、海報及展板。在《榫卯光影》中，我把佛山滿洲窗的三維掃描轉化為粒子投影。我本科主修視覺傳達設計，現於香港嶺南大學修讀藝術科技與商業管理碩士課程，並在 M+ 博物館上課。',
      'I’m a Hong Kong–based graphic and multimedia designer. I designed characters, posters and exhibition panels for the Zhuhai Science and Technology Innovation Promotion Association. For Mortise Tenon Light Shadow, I turned 3D scans of Foshan windows into a particle projection. I studied visual communication design and now attend classes at M+ Museum as part of my MSc in Arts Technology and Business at Lingnan University.'
    ],
    location: ['中國香港九龍區', 'Kowloon, Hong Kong, China']
  },
  education: [
    [['香港嶺南大學', 'Lingnan University, Hong Kong'],
      ['ATB 藝術科技與商業管理碩士（在讀）', 'Master of Science in Arts Technology and Business (ATB), in progress']],
    [['東莞城市學院', 'Dongguan City University'],
      ['視覺傳達專業（本科）', 'Undergraduate degree in Visual Communication Design']]
  ],
  undergraduateDetails: [
    ['主修課程包括色彩構成、版式設計、品牌視覺識別、插畫、包裝、字體設計、圖形創意、圖像處理、數碼媒體藝術及互動設計。', 'Coursework covered colour theory, layout, brand identity, illustration, packaging, typography, graphic ideation, image processing, digital media art and interaction design.'],
    { id: 'drawing-work', text: ['以 Procreate 創作手繪作品。', 'Created digital drawings with Procreate.'] },
    { id: 'particle-work', text: ['以 TouchDesigner 製作粒子特效。', 'Created particle effects with TouchDesigner.'] },
    ['使用 Luma 進行三維掃描及 MeshLab 處理模型。', 'Used Luma for 3D scanning and MeshLab for model processing.'],
    ['連續三年獲校級獎學金及優秀學生榮譽。', 'I received a university scholarship and outstanding student honours for three consecutive years.']
  ],
  experience: [
    {
      icon: 'graphics',
      title: ['珠海科技創新促進會｜美工', 'Graphic Designer, Zhuhai Science and Technology Innovation Promotion Association'],
      period: ['2025 年 · 三個月', '2025 · Three months'],
      duties: [
        { id: 'brand-work', text: ['設計 IP 角色形象，製作品牌宣傳物料、海報及展板。', 'Designed brand characters, promotional materials, posters and display boards.'] },
        { id: 'aigc-work', text: ['維護微信公眾號，運用生成式 AI 製作圖片、影片及帳號內容。', 'Maintained the WeChat Official Account and used generative AI to produce images, videos and content for the account.'] },
      ]
    },
    {
      icon: 'space',
      title: ['室內設計公司實習生｜繪圖與建模輔助', 'Interior Design Intern · Drafting and Modelling'],
      period: ['2024 年 1 月至 3 月', 'January–March 2024'],
      duties: [
        ['使用 CAD 繪製平面圖，整理施工圖，並協助基礎建模。', 'Used CAD to draw floor plans, organised construction drawings and assisted with basic modelling.'],
        ['協助設計師製作方案表現圖、整理材料表及輸出圖紙。', 'Helped designers prepare presentation drawings, compile material schedules and produce drawing sets.']
      ]
    },
    {
      icon: 'show',
      title: ['校內藝術交流展覽志願者', 'Campus Art Exchange Exhibition Volunteer'],
      period: ['2023 年 4 月', 'April 2023'],
      duties: [
        ['參與校內教授主辦的兩岸藝術交流畫展，負責展場佈置、作品陳列及物料搬運。', 'Helped set up a cross-strait art exhibition organised by a university professor, displayed artworks and moved supplies.'],
        ['協助維持現場秩序及引導觀眾。', 'Helped manage the exhibition floor and guide visitors.']
      ]
    },
    {
      icon: 'drawing',
      title: ['美術畫室助教｜基礎繪畫指導', 'Art Studio Teaching Assistant · Drawing Fundamentals'],
      period: ['2021 年 7 月至 2022 年 9 月', 'July 2021–September 2022'],
      duties: [
        ['協助主教老師教授素描基礎，為學生提供個別指導與示範。', 'Assisted the lead instructor with introductory drawing classes and gave students individual guidance and demonstrations.'],
        ['教學內容包括結構素描、光影表現、靜物與石膏寫生。', 'Covered structural drawing, light and shade, still life and drawing from plaster casts.'],
        ['協助學生提升觀察、造型及繪畫表達能力。', 'Helped students develop observation, form and expression in their drawings.']
      ]
    }
  ],
  skills: [
    { slug: 'aigc', name: ['AIGC 創作', 'Generative AI content creation'], label: 'AIGC',
      title: ['生成式創作', 'Generative media'], cover: 'aigc-soundscape.jpg', source: '#aigc-work' },
    { slug: 'graphic-design', name: 'Photoshop / Adobe Illustrator', label: 'Ps / Ai',
      title: ['品牌與平面', 'Brand & print'], cover: 'moon-visual.webp', source: '#brand-work' },
    { slug: 'adobe-xd', name: 'Adobe XD', label: 'Adobe XD',
      entry: ['介面設計 · 健護達', 'Adobe XD · HealthGuard'],
      title: ['介面與互動設計', 'UI & interaction'], cover: 'healthguard.jpg' },
    { slug: 'procreate', name: 'Procreate', label: 'Procreate',
      title: ['數碼繪畫', 'Digital drawing'], cover: 'buddha-study.jpg', source: '#drawing-work' },
    { slug: 'touchdesigner', name: 'TouchDesigner', label: 'TouchDesigner',
      title: ['粒子與投影', 'Particles & projection'], cover: 'manchu-cover.jpg', source: '#work-manchu' },
    { slug: 'luma-ai', name: 'Luma AI', label: 'Luma AI',
      title: ['現場採集', 'Field capture'], cover: 'manchu-luma.jpg', source: '#work-manchu' },
    { slug: 'meshlab', name: 'MeshLab', label: 'MeshLab',
      title: ['模型與色彩', 'Model & colour'], cover: 'manchu-4.2.jpg', source: '#work-manchu' }
  ],
  languages: [
    [['雅思', 'IELTS'], ['總分 6 分，寫作 6.5 分', 'Overall 6.0, Writing 6.5']],
    [['粵語', 'Cantonese'], ['可以溝通', 'Conversational']]
  ],
  strengths: [
    ['美術功底紮實，具備獨立審美與創意思維。', 'Strong fine art foundations, independent visual judgement and creative thinking.'],
    ['熟悉品牌設計全流程，注重細節與執行。', 'Familiar with the brand design process, with close attention to detail and follow-through.'],
    ['良好的溝通能力與團隊協作意識。', 'Clear communication and a collaborative approach.'],
    ['學習能力強，能快速掌握新工具與新知識。', 'Quick to learn new tools and concepts.'],
    ['責任心強，善於管理時間，能在壓力下工作。', 'Dependable, able to manage time and work under pressure.']
  ],
  interests: [
    '攝影、籃球、閱讀、旅行、設計',
    'Photography, basketball, reading, travel and design'
  ],
  contact: [
    {label: ['程式碼主頁', 'GitHub profile'], value: '@Kevin-kd-23', href: 'https://github.com/Kevin-kd-23'}
  ]
};

;
'use strict';

const { caseRecords, archiveChapters, archiveScenes, archivePreviewUrl, moonDetails, windowFilms, windowProcess, manchuCover, installationPhoto, manchuProject, printDescriptions, skillArtwork, skillPrototypes, soundscape } = (() => {
  const pair = (zh, en) => [zh, en];

  const manchuProject = {
    kind:'manchu', title:pair('榫卯光影','Mortise Tenon Light Shadow'),
    category:pair('畢業設計 · 光影裝置','Graduation project · Light installation'),
    description:pair('我在佛山採集嶺南滿洲窗的木格與彩色玻璃，把三維掃描轉為會流動、消散與重組的粒子，再將光影投回眼睛造型的裝置。','I scanned the wooden latticework and coloured glass of Foshan’s Manchu windows, turned the scans into particles that drift apart and regroup, and projected the moving light onto an eye-shaped installation.')
  };
  const manchuCover = 'assets/manchu-cover.jpg';
  const installationPhoto = 'assets/manchu-installation.jpg';
  const windowFilms = [
    {file:'assets/manchu-13.webm', label:pair('滿洲窗 13','Window 13')},
    {file:'assets/manchu-17.webm', label:pair('滿洲窗 17','Window 17')},
    {file:'assets/manchu-6.webm', label:pair('滿洲窗 6','Window 6')}
  ];
  const windowProcess = {
    'luma-ai':{tool:'Luma AI',title:pair('現場採集','Field capture'),image:'assets/manchu-luma.jpg',
      note:pair('我在清暉園、梁園、祖廟與嶺南天地從多個角度拍攝滿洲窗，用 Luma AI 重建窗格、玻璃紋樣和顏色。採集的 23 組資料中，我選了 19 組作後續製作。','I photographed the windows from multiple angles at Qinghui Garden, Liang Garden, Foshan Ancestral Temple and Lingnan Tiandi. I used Luma AI to reconstruct the latticework and coloured glass, selecting 19 of the 23 captures for further work.')},
    meshlab:{tool:'MeshLab',title:pair('整理模型與色彩','Model and colour refinement'),image:'assets/manchu-4.2.jpg',
      note:pair('彩色玻璃的反光讓部分掃描出現色差。我在 MeshLab 中對照現場採樣的 RGB 數值校準模型顏色，整理帶有位置與顏色資訊的點雲，供 TouchDesigner 讀取。','Reflections in the glass shifted the colours in some scans. In MeshLab, I checked the model colours against RGB samples from the site and prepared the point cloud with its position and colour data for TouchDesigner.')},
    touchdesigner:{tool:'TouchDesigner',title:pair('粒子與投影','Particles and projection'),image:'assets/manchu-5.6.jpg',
      note:pair('我沿窗格篩選特徵點，把金紅、鈷藍、銅綠映射到粒子上，用噪聲控制流動與消散。最後透過 KantanMapper 調整投影邊界，讓圖像貼合「嶺南文化之眼」的形狀。','I selected points along the lattice and mapped the glass colours onto them: ruby red, cobalt blue and copper green. Noise drove the particles’ drift and dispersal. With KantanMapper, I fitted the projection to the contours of the Eye of Lingnan installation.')}
  };

  const moonProject = {
    kind:'moon', title:pair('月滿中秋 · 十二韻月華','Mid-Autumn Moon · Twelve Zodiac Signs'),
    category:pair('中秋月餅禮盒 · 包裝設計','Mid-Autumn mooncake gift box · Packaging design'),
    description:pair('本科小組設計項目。以十二生肖環繞滿月，將同一組圖案延伸至雙開門禮盒與獨立月餅包裝。','An undergraduate group project. Twelve zodiac animals circle a full moon, a motif that carries across the double-door gift box and individual mooncake packs.')
  };
  const moonDetails = [
    ['visual',pair('主視覺','Key visual'),pair('十二生肖各佔一格，兔、龍、蛇等輪廓隨圓環轉向。深藍底上的白色線條，把這些獨立圖案連成一輪滿月。','Each zodiac animal occupies a segment of the circle. The rabbit, dragon and snake turn with the ring, their white outlines forming a full moon against deep blue.')],
    ['box',pair('雙開門禮盒正視圖','Gift box front view'),pair('兩扇盒門沿圓心分開。合起時，中央的圓紋連成一體，四角的金色紋樣框住盒面。','The two doors meet at the centre of the moon. When closed, they complete the circle, framed by gold motifs in the four corners.')],
    ['dieline',pair('包裝刀版展開圖','Packaging dieline'),pair('攤開刀版，可以看見圓紋在正面的位置，以及角花和品名如何沿摺線延伸到側面。','The flat dieline shows where the moon sits on the front panel and how the corner ornaments and lettering carry around the folds.')],
    ['range',pair('全系列應用樣機','Packaging and digital mockups'),pair('外盒保留完整的生肖圓紋，獨立小盒則取其中一個圖案，配上金色花卉線描。手機畫面展示同一主視覺在數碼媒介上的效果。','The outer box carries the full zodiac circle. Each small pack pairs a single emblem with gold floral linework. The phone mockup shows the motif at screen scale.')]
  ];
  const archiveChapters = [
    {
      kind:'archive-room', title:pair('梵高的房間','Van Gogh’s Room'),
      description:pair('從紅床毯上的鑰匙，到木櫃的抽屜，再到窗邊的花瓶，線索散在房間不同高度。玩家順着物件移動，最後把向日葵插回瓶中。','A key on the red bedspread leads to a wooden drawer and then to the vase by the window. The player follows these objects through the room to put the sunflowers back in place.'),
      duration:29, still:'room-plan.jpg', note:pair('房間俯視圖用來校對家具的位置，以及玩家走近抽屜和花瓶的路線。','The overhead layout helped check furniture placement and the route to the drawer and vase.')
    },
    {
      kind:'archive-court', title:pair('戈爾康達','Golconda'),
      description:pair('飛越紅屋頂，從不同角度辨認懸在庭院上方的人影。二十五個身影之中，有一個拿着 Phillies 咖啡券，把尋人任務接到下一段記憶。','Fly above the red roofs and look at the suspended figures from different angles. One of the twenty-five holds a Phillies café voucher, the clue that leads into the next memory.'),
      duration:39, still:'court-survey.jpg', note:pair('對照山牆、圓窗與門洞，從多個相似的掃描庭院中辨認遊戲場景。','The gable, round window and doorways distinguish this courtyard from similar spaces in the scan.')
    },
    {
      kind:'archive-cafe', title:pair('最後一杯咖啡','The Last Cup of Coffee'),
      description:pair('走進實地掃描的 Phillies 咖啡館，沿紅色吧椅來到客人面前。倒咖啡、伸手、收起銀戒指，最後一段記憶就在吧枱兩側的短短距離內完成。','Inside a scan of Phillies café, the red stools lead to a guest at the counter. Pouring coffee, reaching for a hand and collecting a silver ring bring the final memory to a close.'),
      duration:47, still:'hand-test.jpg', note:pair('近距離檢查握手時的指尖與衣袖，據此調整抬手幅度。','A close-up of the fingertips and sleeve helped refine how far the hand lifts during the handshake.')
    }
  ].map((chapter,i) => ({
    ...chapter,
    category:pair('第404號檔案館 · 第'+(i+1)+'關','Archive 404 · Chapter '+(i+1)),
    clip:'assets/'+chapter.kind+'.webm', poster:'assets/'+chapter.kind+'.jpg'
  }));

  const archiveProject = { kind:'vr', title:pair('第404號檔案館','Archive 404'),
      category:pair('VR 遊戲 · 第一人稱空間敘事','VR game · First-person spatial storytelling'),
      description:pair('我從親自掃描的咖啡館出發，把梵高的房間、紅屋頂庭院和 Phillies 咖啡館串成三關。玩家透過插花、尋人和倒咖啡，逐步完成記憶歸檔。', 'I built three connected levels around a café I scanned. The player arranges sunflowers, searches a rooftop courtyard and pours coffee at Phillies to piece together a memory.') };

  const archivePreviewUrl = 'assets/archive404-preview.webm';

  const archiveScenes = [
    { time:64, chapter: 'archive-room',
      caption:pair('以俯視圖校對家具和可行走的地面。','A top-down view used to check the furniture and walkable floor.'),
      note:pair('我把房間設計成一串動作：在紅床毯上拿鑰匙、拉開木櫃抽屜，再把向日葵插進藍花瓶。校對時，我逐一檢查玩家能否走近、拾起和放下物件。','I built the room around a sequence of actions: take the key from the red blanket, open the drawer and place the sunflowers in the blue vase. I checked the approach, pickup and placement for each object.') },
    { time:138, chapter: 'archive-court',
      caption:pair('對照山牆、門洞及窗列，辨認目標庭院。','Wall projections matched against the gable, entrance and windows.'),
      note:pair('原始掃描裡有幾座相似的院子。我用中央山牆、圓窗和門洞找回正確的位置，再把玩家的飛行範圍收進紅屋頂之間。25 個懸浮身影中，真身手上的咖啡券指向下一關。','Several courtyards looked alike in the scan. I matched the gable, round window and entrance, then confined flight to the red rooftops. Among 25 floating figures, the real one holds a coffee voucher for the next scene.') },
    { time:236, chapter: 'archive-cafe',
      caption:pair('近距離檢查抬手後的指尖與衣料輪廓。','A close-up check of the fingers and fabric with the hands raised.'),
      note:pair('我從 Atlas 掃描的 Phillies 咖啡館出發，讓玩家隔著吧台倒咖啡、握手，再收起銀戒指。握手已能觸發時，近看仍有手指拉長的問題；我改小抬手幅度，分段檢查指尖和袖口。','I started with my Atlas scan of the Phillies café. The player pours coffee, holds the character’s hands and collects a silver ring. A close-up revealed stretched fingers even after the interaction worked. I reduced the lift and checked the fingertips and sleeve through the movement.') }
  ].map(scene => {
    const chapter = archiveChapters.find(item => item.kind === scene.chapter);
    return { ...scene, title: chapter.title, image: 'assets/' + chapter.still, poster: chapter.poster };
  });

  const printDescriptions = {
    moon:pair('中秋月餅禮盒小組設計，以 Adobe Illustrator 及 Photoshop 製作。','Group mooncake packaging project using Adobe Illustrator and Photoshop.'),
    manchu:pair('以 Luma AI 掃描滿洲窗，經 MeshLab 校色，再以 TouchDesigner 製作粒子投影裝置。','A particle projection installation made from Luma AI window scans, refined in MeshLab and animated in TouchDesigner.'),
    vr:pair('以第一人稱探索三個記憶場景，透過物件互動推進敘事。','A first-person game in which object interactions connect three memory spaces.')
  };

  const skillArtwork = {
    'graphic-design': [
      { file: 'moon-cover.webp', title: moonProject.title, caption: moonProject.category, project: moonProject },
      { file: 'nice-spring.jpg', title: pair('納愛斯，迎新春', 'Chinese New Year for Nice'), caption: pair('春節廣告設計', 'Lunar New Year advertising poster') },
      { file: 'autumn-equinox.jpg', title: pair('秋分', 'Autumn Equinox'), caption: pair('二十四節氣海報設計', 'Poster from the Chinese solar terms calendar') }
    ],
    procreate: [
      { file: 'buddha-study.jpg', title: pair('佛像臨摹', 'Buddhist Figure Study'), caption: pair('Procreate 臨摹練習 · 原作畫師 Merasgar', 'Procreate drawing study after an illustration by Merasgar') }
    ]
  };

  const skillPrototypes = {
    'adobe-xd': {
      title: pair('健護達', 'HealthGuard'),
      file: 'healthguard.html',
      description: pair(
        '我把飲食、睡眠和運動記錄整合在同一個健康管理介面。從拍照記錄一餐，到為跑步計時，都可以在原型中親手試一遍。',
        'I designed a health app that brings meals, sleep and exercise together. Try logging a meal from a photo or timing a run in the interactive prototype.'
      ),
      note: pair('包含 21 張 Adobe XD 原始畫板。拍照識別、定位及手錶同步為模擬功能。', 'Includes 21 original Adobe XD artboards. Photo recognition, GPS and watch syncing are simulated.')
    }
  };

  const soundscape = {
    title: pair('360° 沉浸式音頻場景','360° Immersive Soundscape'),
    description: pair('我用 AIGC 製作了這個聲音探索小遊戲，讓人可以親自體驗我們小組構想的產品。拖動視角尋找彩色聲源，再用滾輪切換聲音過濾模式，聽聽同一個空間有何不同。','I made this sound-exploration game with generative AI to demonstrate our group’s product concept. Drag to look around the coloured sound sources, then scroll to switch audio filters and hear the same space differently.'),
    url: 'https://kevin-kd-23.github.io/-/',
    clip: 'assets/aigc-soundscape.webm',
    poster: 'assets/aigc-soundscape.jpg'
  };

  // Reuse the skill pages' originals. Packaging and the three making-of
  // studies already belong to complete cases on the shelf.
  const artworkNotes = {
    'nice-spring':pair('紅色的新春圖案沿着牙膏管排列，外圈的橙色花紋把視線帶回中央。','Red New Year motifs run down the toothpaste tube. An orange floral border draws the eye back to the centre.'),
    'autumn-equinox':pair('「秋」字的筆畫圍出一扇窗，露出金黃色的秋景。','The strokes of 秋, the Chinese character for autumn, frame a glimpse of gold.'),
    'buddha-study':pair('深紅色背景襯托出人物輪廓，亮部集中在頭飾、肩膀和手臂。','Deep red frames the figure in this study. Light falls across the headdress, shoulders and arms.')
  };
  const prints = Object.values(skillArtwork).flat().filter(item=>!item.project).map(item=>{
    const kind = item.file.split('.')[0];
    return {kind, title:item.title, category:item.caption, description:artworkNotes[kind] || item.caption,
      poster:'assets/'+item.file, artwork:true};
  });
  const caseRecords = [
    manchuProject, moonProject, archiveProject, ...archiveChapters,
    { ...soundscape, kind:'soundscape', category:pair('AIGC · 聲音探索遊戲','AIGC · Sound exploration game'), duration:43 },
    { ...skillPrototypes['adobe-xd'], kind:'healthguard', category:pair('Adobe XD · 互動原型','Adobe XD · Interactive prototype'),
      poster:'assets/healthguard.jpg', prototype:'adobe-xd' },
    ...prints
  ];

  return { caseRecords, archiveChapters, archiveScenes, archivePreviewUrl, moonDetails, windowFilms, windowProcess, manchuCover, installationPhoto, manchuProject, printDescriptions, skillArtwork, skillPrototypes, soundscape };
})();

;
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

;
'use strict';

const { openArt, enableInspection } = (() => {
  // One inspector serves both the printed pieces and the original process images.
  const artPlane = byId('art-plane');
  const artImage = artPlane.querySelector('img');
  let artSet = [], artIndex = 0, artScale = 1, panX = 0, panY = 0, drag = null;
  let pausedForArt;
  function positionArt() {
    const w = Math.max(0, (artImage.offsetWidth * artScale - artPlane.clientWidth) / 2);
    const h = Math.max(0, (artImage.offsetHeight * artScale - artPlane.clientHeight) / 2);
    panX = Math.max(-w, Math.min(w,panX));
    panY = Math.max(-h, Math.min(h,panY));
    artImage.style.transform = 'translate('+panX+'px,'+panY+'px) scale('+artScale+')';
    artPlane.classList.toggle('magnified',artScale>1);
    byId('art-fit').textContent = Math.round(artScale*100)+'%';
    byId('art-less').disabled = artScale <= 1;
    byId('art-more').disabled = artScale >= 5;
  }
  function zoomArt(level,x=0,y=0) {
    const next = Math.max(1, Math.min(5, level));
    panX = x + (panX-x) * next/artScale;
    panY = y + (panY-y) * next/artScale;
    artScale = next;
    positionArt();
  }
  function displayArt(index) {
    artIndex = (index+artSet.length)%artSet.length;
    const item = artSet[artIndex];
    writeText(byId('art-title'),item.title);
    artImage.alt = item.title.join(' / ');
    artImage.src = mediaURL(item.src);
    byId('art-count').value=folioNumber(artIndex,artSet.length);
    for (const id of ['art-prev','art-next']) byId(id).disabled=artSet.length===1;
    drag = null;
    panX = panY = 0;
    zoomArt(1);
  }
  function openArt(items,index) {
    artSet = items;
    pausedForArt = document.querySelector('#case-dialog[open] video, #skill-page:not([hidden]) video');
    if (pausedForArt?.paused) pausedForArt = null;
    pausedForArt?.pause();
    displayArt(index);
    artView.showModal();
    artPlane.focus({preventScroll:true});
  }
  function enableInspection(image,items,position=()=>0) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'inspect';
    button.setAttribute('aria-haspopup','dialog');
    button.setAttribute('aria-label','放大查看圖片 / Inspect image');
    image.replaceWith(button);
    button.append(image);
    button.addEventListener('click',()=>openArt(items,position()));
  }
  artView.addEventListener('close',()=>{
    if (artView.open) return;
    if (pausedForArt?.isConnected && pausedForArt.getClientRects().length) pausedForArt.play().catch(()=>{});
    pausedForArt=null;
    drag=null;
    artImage.removeAttribute('src');
    artSet=[];
  });
  artImage.addEventListener('load',positionArt);
  new ResizeObserver(()=>{if(artView.open) positionArt()}).observe(artPlane);
  byId('art-prev').onclick=()=>displayArt(artIndex-1);
  byId('art-next').onclick=()=>displayArt(artIndex+1);
  byId('art-fit').onclick=()=>zoomArt(1);
  byId('art-more').onclick=()=>zoomArt(artScale+.5);
  byId('art-less').onclick=()=>zoomArt(artScale-.5);
  function zoomAtPointer(event,level) {
    const r=artPlane.getBoundingClientRect();
    zoomArt(level,event.clientX-r.left-r.width/2,event.clientY-r.top-r.height/2);
  }
  artPlane.addEventListener('wheel', event=>{
    if (event.ctrlKey || event.metaKey || !event.deltaY) return;
    event.preventDefault();
    zoomAtPointer(event,artScale * Math.exp(-Math.sign(event.deltaY)*.17));
  },{passive:false});
  artPlane.addEventListener('pointerdown',event=>{
    if (!event.isPrimary || event.button!==0) return;
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,left:panX,top:panY};
    artPlane.setPointerCapture(event.pointerId);
  });
  artPlane.addEventListener('pointermove',event=>{
    if (!drag || event.pointerId!==drag.id || artScale===1) return;
    panX=drag.left+event.clientX-drag.x;
    panY=drag.top+event.clientY-drag.y;
    positionArt();
  });
  artPlane.addEventListener('pointerup',event=>{
    if (!drag || event.pointerId!==drag.id) return;
    const x=event.clientX-drag.x, y=event.clientY-drag.y;
    drag=null;
    if(Math.hypot(x,y)<6) zoomAtPointer(event,artScale===1?2.4:1);
    else if(artScale===1 && Math.abs(x)>45 && Math.abs(x)>Math.abs(y)) displayArt(artIndex-Math.sign(x));
  });
  artPlane.addEventListener('lostpointercapture',()=>{drag=null;});
  artView.addEventListener('keydown',event=>{
    if(event.ctrlKey||event.metaKey||event.altKey) return;
    const key = event.key;
    if(key==='ArrowRight'||key==='ArrowLeft') displayArt(artIndex+(key==='ArrowRight'?1:-1));
    else if(key==='+'||key==='=') zoomArt(artScale+.5);
    else if(key==='-') zoomArt(artScale-.5);
    else if(key==='0') zoomArt(1);
    else if(key==='Enter' && event.target===artPlane) zoomArt(artScale===1?2.4:1);
    else return;
    event.preventDefault();
  });

  return { openArt, enableInspection };
})();

;
'use strict';

const { showCase, currentProject, processPlates, buildWindowFilms } = (() => {
  function archiveVideo() {
    const video = document.createElement('video');
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.disablePictureInPicture = true;
    video.disableRemotePlayback = true;
    video.setAttribute('controlslist','nodownload noremoteplayback');
    video.addEventListener('contextmenu',event => event.preventDefault());
    return video;
  }
  function buildWindowFilms(host) {
    const video = archiveVideo();
    video.className = 'window-film';
    video.controls = true;
    video.poster = mediaURL(manchuCover);
    const clips = document.createElement('div');
    clips.className = 'window-clips';
    clips.setAttribute('role','group');
    clips.setAttribute('aria-label','選擇影片節選 / Choose an excerpt');
    function select(index) {
      const film = windowFilms[index];
      video.src = mediaURL(film.file);
      video.setAttribute('aria-label',film.label.join(' / '));
      Array.from(clips.children).forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
      video.play().catch(()=>{});
    }
    windowFilms.forEach((film,i)=>{
      const button = element('button',film.label);
      button.addEventListener('click',()=>select(i));
      clips.append(button);
    });
    host.append(element('h3',pair('粒子影像節選','Particle studies · Excerpts')),clips,video);
    return ()=>select(0);
  }
  const processPlates = Object.values(windowProcess).map(stage=>({src:stage.image,title:stage.title}));
  processPlates.push({src:installationPhoto,title:pair('裝置展出現場','Installation view')});
  function buildWindowCase(body) {
    body.classList.add('window-case');
    const play = buildWindowFilms(body);
    const story=document.createElement('section');
    story.className='process';
    const nav=document.createElement('div');
    nav.className='process-tabs';
    nav.setAttribute('role','group');
    nav.setAttribute('aria-label','製作過程 / Process');
    const stages=[...Object.values(windowProcess),{tool:'',note:pair('《榫卯光影》裝置展出現場','Mortise Tenon Light Shadow on display')}];
    const figure=workFigure(processPlates[0].src,stages[0].note);
    const img=figure.querySelector('img');
    let current=0;
    enableInspection(img,processPlates,()=>current);
    function choose(index) {
      current=index;
      const plate=processPlates[index];
      img.src = mediaURL(plate.src); img.alt=plate.title.join(' / ');
      [...nav.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
      writeText(figure.querySelector('figcaption'),stages[index].note);
      animateIn(figure);
    }
    for(const [i,stage] of stages.entries()) {
      const button=element('button',processPlates[i].title);
      const frame = new Image();
      frame.src = mediaURL(processPlates[i].src); frame.alt='';
      button.prepend(frame);
      if (stage.tool) button.append(small('span',stage.tool,'process-tool'));
      button.addEventListener('click',()=>choose(i));
      nav.append(button);
    }
    nav.addEventListener('keydown',event=>{
      if (!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(event.key)) return;
      event.preventDefault();
      const next=(current+(['ArrowLeft','ArrowUp'].includes(event.key)?-1:1)+stages.length)%stages.length;
      nav.children[next].focus();
      choose(next);
    });
    story.append(element('h3',pair('從滿洲窗到裝置','From window to installation')),nav,figure);
    body.append(story);
    choose(0);
    return play;
  }
  const windowPreview = archiveVideo();
  const archivePreview = archiveVideo();


  function makeCover(record) {
    const cover = document.createElement('div');
    cover.setAttribute('aria-hidden','true');
    cover.className = 'vhs-image';
    const posters = {manchu:manchuCover,moon:'assets/moon-cover.webp',vr:'assets/archive404-cover.jpg'};
    const image = new Image();
    image.decoding = 'async';
    image.dataset.cover = previewURL(record.poster || posters[record.kind]);
    image.alt = '';
    cover.append(image);
    if (record.clip) cover.append(archiveVideo());
    else if (record.kind === 'manchu') cover.append(windowPreview);
    else if (record.kind === 'vr') cover.append(archivePreview);
    cover.addEventListener('contextmenu',event => event.preventDefault());
    return cover;
  }
  function buildArchivePlayer(host) {
    const scenes = archiveScenes;
    const frame = document.createElement('div');
    frame.className = 'vr-frame';
    archivePreview.pause();
    const video = archiveVideo();
    video.className = 'vr-film';
    video.src = mediaURL(archivePreviewUrl);
    video.poster = mediaURL('assets/archive404-cover.jpg');
    video.preload = 'metadata';
    video.setAttribute('aria-label','第404號檔案館實機錄影 / Archive 404 gameplay');
    const bar = document.createElement('div');
    bar.className = 'vr-transport';
    const play = element('button',pair('播放','Play'));
    const clock = document.createElement('output');
    const seek = document.createElement('input');
    seek.type = 'range'; seek.min = '0'; seek.step = '.1'; seek.value = '0'; seek.disabled = true;
    seek.setAttribute('aria-label','影片進度 / Video position');
    const mute = element('button',pair('開啟聲音','Unmute'));
    const full = element('button',pair('全螢幕','Fullscreen'));
    const feedback = document.createElement('p');
    feedback.setAttribute('role','status');
    bar.append(play,seek,clock,mute);
    if (frame.requestFullscreen) {
      bar.append(full);
      frame.append(caseDialog.querySelector('.case-header .work-back').cloneNode(true));
    }
    frame.append(video,bar,feedback);
    host.append(frame);
    const chapterBar = document.createElement('div');
    chapterBar.className = 'vr-scenes';
    chapterBar.setAttribute('role','group');
    chapterBar.setAttribute('aria-label','跳到場景 / Jump to a scene');
    const notes = document.createElement('details');
    notes.className = 'vr-notes';
    const summary = element('summary',pair('場景製作筆記','Scene production notes'));
    const note = document.createElement('p');
    const figure = document.createElement('figure');
    const img = document.createElement('img');
    img.loading = 'lazy'; img.alt = '';
    const caption = document.createElement('figcaption');
    figure.append(img,caption);
    notes.append(summary,note,figure);
    host.append(chapterBar,notes);
    const plates = scenes.map(scene => ({src:scene.image,title:scene.title}));
    enableInspection(img,plates,()=>Math.max(0,sceneIndex));
    function timecode(s) {
      const seconds = Math.floor(s);
      return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
    }
    let sceneIndex = -1;
    function setScene(index) {
      if (sceneIndex === index) return;
      sceneIndex = index;
      const scene = scenes[index];
      writeText(note,scene.note);
      img.src = mediaURL(scene.image);
      writeText(caption,scene.caption);
      Array.from(chapterBar.children).forEach((b,i) => b.setAttribute('aria-pressed',String(i === index)));
    }
    let pendingTime = archivePreview.currentTime || null;
    function startPlayback() {
      const result = video.play();
      result?.catch(error => {
        if (!video.isConnected || error.name === 'AbortError') return;
        writeText(feedback,error.name === 'NotAllowedError' ? pair('點播放開始觀看。','Select Play to start.') : pair('影片未能播放，請使用新版 Edge 或 Chrome。','Playback is unavailable. Try a current version of Edge or Chrome.'));
      });
    }
    scenes.forEach((scene,i) => {
      const b = element('button',scene.title);
      const still = new Image();
      still.src = mediaURL(scene.poster);
      still.alt = '';
      b.prepend(still,small('span',timecode(scene.time),'vr-stamp'));
      b.addEventListener('click',() => {
        pendingTime = scene.time;
        if (video.readyState >= 1) { video.currentTime = pendingTime; pendingTime = null; }
        setScene(i); notes.open = true; startPlayback();
      });
      chapterBar.append(b);
    });
    function syncTime() {
      const t = video.currentTime;
      seek.value = t;
      const duration = Number.isFinite(video.duration) ? video.duration : 0;
      clock.textContent = timecode(t)+' / '+timecode(duration);
      seek.setAttribute('aria-valuetext',clock.textContent);
      setScene(Math.max(0,scenes.findLastIndex(scene => scene.time <= t)));
    }
    video.addEventListener('loadedmetadata',() => {
      seek.max = video.duration; seek.disabled = false;
      if (pendingTime !== null) { video.currentTime = pendingTime; pendingTime = null; }
      syncTime();
    });
    video.addEventListener('timeupdate',syncTime);
    video.addEventListener('play',() => { writeText(play,pair('暫停','Pause')); feedback.textContent = ''; });
    video.addEventListener('pause',() => writeText(play,pair('播放','Play')));
    video.addEventListener('ended',() => writeText(play,pair('重播','Replay')));
    video.addEventListener('error',() => writeText(feedback,pair('未能載入實機影片。','The gameplay video could not be loaded.')));
    function togglePlay() { if (video.paused) startPlayback(); else video.pause(); }
    video.addEventListener('click',togglePlay);
    play.addEventListener('click',togglePlay);
    seek.addEventListener('input',() => { video.currentTime = Number(seek.value); });
    mute.addEventListener('click',() => {
      video.muted = !video.muted;
      writeText(mute,video.muted ? pair('開啟聲音','Unmute') : pair('靜音','Mute'));
    });
    full.addEventListener('click',async () => {
      try {
        if (document.fullscreenElement === frame) await document.exitFullscreen();
        else await frame.requestFullscreen();
      } catch { writeText(feedback,pair('此視窗無法使用全螢幕。','Fullscreen is unavailable in this window.')); }
    });
    frame.addEventListener('fullscreenchange',() => writeText(full,document.fullscreenElement === frame ? pair('離開全螢幕','Exit fullscreen') : pair('全螢幕','Fullscreen')));
    syncTime();
    return startPlayback;
  }
  function stopArchivePlayer() {
    const video = byId('case-body').querySelector('video');
    if (video) {
      video.pause();
      if (video.matches('.vr-film') && video.readyState >= 1) archivePreview.currentTime = video.ended ? 0 : video.currentTime;
      video.removeAttribute('src');
      video.load();
      video.remove();
    }
  }

  function setProjectAddress(kind) {
    // file:// only permits hash changes in some browsers.
    if (location.protocol === 'file:') return;
    const address = new URL(location.href);
    if (kind) {
      address.hash = '';
      address.searchParams.set('project', kind);
    }
    else address.searchParams.delete('project');
    if (address.href !== location.href) history.replaceState(history.state, '', address);
  }
  caseDialog.addEventListener('close', () => {
    if (caseDialog.open) return;
    stopArchivePlayer();
    setProjectAddress(null);
  });
  let activeCase = 0;
  let caseOpener = null;
  function currentProject() {
    return { activeCase, caseOpener };
  }
  function buildGiftBox(body) {
    const stage = document.createElement('section');
    stage.className = 'gift-stage';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gift-toggle';
    const box = document.createElement('span');
    box.className = 'gift-fold';
    const visual = new Image();
    visual.src = mediaURL('assets/moon-visual.webp');
    visual.alt = '';
    box.append(visual);
    const label = document.createElement('span');
    label.className = 'gift-label';
    const caption = document.createElement('p');
    caption.className = 'gift-caption';
    caption.setAttribute('aria-live','polite');
    function setDoors(open) {
      button.setAttribute('aria-expanded', String(open));
      writeText(label, open ? pair('合上禮盒','Close the box') : pair('打開禮盒看主視覺','Open to see the key visual'));
      writeText(caption,moonDetails[open ? 0 : 1][2]);
    }
    button.addEventListener('click', () => setDoors(button.getAttribute('aria-expanded') !== 'true'));
    setDoors(false);
    button.append(box,label);
    button.setAttribute('aria-describedby','gift-description');
    caption.id = 'gift-description';
    stage.append(button,caption);
    body.append(stage);
  }

  function showCase(index,opener=null) {
    const record = caseRecords[index];
    if (!record) return;
    stopArchivePlayer();
    let beginVideo;
    activeCase = index;
    if (!caseDialog.open) caseOpener = opener || (document.body.classList.contains('viewing-skill') ? document.activeElement : null);
    const backLabel = caseDialog.querySelector('.case-header .work-back > span:last-child');
    const backToWork = pair('返回作品頁','Back to work');
    const fromOverview = caseOpener?.closest('#overview');
    writeText(backLabel, fromOverview ? pair('返回作品總覽','Back to all work') : caseOpener ? backToWork : pair('返回精選作品','Back to selected work'));
    byId('case-count').value = folioNumber(index,caseRecords.length);
    caseDialog.dataset.project = record.kind;
    const category = element('p',record.category);
    category.id = 'case-type';
    const title = element('h2',record.title);
    title.id = 'case-title';
    const body = byId('case-body');
    body.classList.remove('window-case');
    const intro = document.createElement('header');
    intro.className = 'case-intro';
    intro.append(category,title,small('p',record.description,'case-copy'));
    body.replaceChildren(intro);
    if (record.prototype || record.artwork) {
      const image = new Image();
      image.src = mediaURL(record.poster);
      image.alt = record.title.join(' / ');
      const plate = small('div','','vhs-plate');
      plate.append(image);
      body.append(plate);
      if (record.prototype) {
        const tryIt = link(pair('在新分頁體驗原型 ↗','Try the prototype in a new tab'),mediaURL('assets/'+record.file));
        tryIt.className='soundscape-play';
        tryIt.target='_blank';
        tryIt.rel='noopener noreferrer';
        const preview = tryIt.cloneNode(false);
        preview.className='vhs-app';
        preview.append(image);
        plate.append(preview,element('small',record.note));
        intro.append(tryIt);
      } else {
        enableInspection(image,[{src:record.poster,title:record.title}]);
      }
    } else if (record.kind === 'manchu') {
      beginVideo = buildWindowCase(body);
    } else if (record.clip) {
      const video = archiveVideo();
      video.controls = true;
      video.className = 'window-film';
      video.src = mediaURL(record.clip);
      video.poster = mediaURL(record.poster);
      video.setAttribute('aria-label',record.title.join(' / '));
      body.classList.add('window-case');
      body.append(video);
      if (record.url) {
        const play = link(pair('在新分頁試玩 ↗','Play in a new tab'),record.url);
        play.target='_blank';
        play.rel='noopener noreferrer';
        play.className='soundscape-play';
        intro.append(play);
      }
      if (record.still) {
        body.append(element('h3',pair('製作筆記','Production note')),workFigure('assets/'+record.still,record.note));
        const image = body.querySelector('figure img');
        enableInspection(image,[{src:'assets/'+record.still,title:record.title}]);
      }
      beginVideo = () => video.play().catch(() => {});
    } else if (record.kind === 'moon') {
      const spread = document.createElement('div');
      spread.className = 'gift-spread';
      intro.append(small('p',pair('鄧凱文 · Adobe Illustrator、Photoshop','Kevin · Adobe Illustrator and Photoshop'),'gift-credit'));
      spread.append(intro);
      buildGiftBox(spread);
      const plates = moonDetails.map(([file,title]) => ({src:'assets/moon-'+file+'.webp',title}));
      const inspect = small('button',pair('放大查看圖稿','Inspect artwork'),'gift-inspect');
      inspect.addEventListener('click', () => openArt(plates,spread.querySelector('.gift-toggle').ariaExpanded==='true' ? 0 : 1));
      intro.append(inspect);
      body.append(spread);
      for (const [file,title,caption] of moonDetails.slice(2)) {
        const section = document.createElement('section');
        section.className = 'moon-stage';
        const figure = workFigure('assets/moon-'+file+'.webp',caption);
        figure.querySelector('img').alt = title.join(' / ');
        enableInspection(figure.querySelector('img'),plates,()=>plates.findIndex(plate=>plate.title===title));
        section.append(element('h3',title),figure);
        body.append(section);
      }
    } else {
      body.append(small('p',pair('鄧凱文 · Windows 桌面瀏覽器實機','Kevin · Gameplay captured in a Windows desktop browser'),'vr-credit'));
      beginVideo = buildArchivePlayer(body);
    }
    const related = document.createElement('nav');
    related.className = 'case-related';
    related.setAttribute('aria-label','相關履歷章節 / Related CV sections');
    const more = link(pair('查看設計技能','Explore design skills'),'#skills');
    related.append(more,link(pair('聯絡 Kevin','Contact Kevin'),'#contact'));
    for (const anchor of related.children) {
      anchor.addEventListener('click',event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        caseDialog.close();
        const destination = document.querySelector(anchor.hash);
        if (anchor.hash === '#education') destination.querySelector('details').open = true;
        destination.tabIndex = -1;
        destination.focus({preventScroll:true});
      });
    }
    const copy = small('button',pair('複製作品連結','Copy project link'),'share-work');
    copy.type='button';
    copy.setAttribute('aria-live','polite');
    const address=new URL(document.querySelector('#contact .site-signature').href);
    address.searchParams.set('project',record.kind);
    copy.addEventListener('click',async()=>{
      try {
        await navigator.clipboard.writeText(address.href);
        writeText(copy,pair('已複製','Link copied'));
      } catch {
        const field=element('input','');
        field.readOnly=true;
        field.value=address.href;
        field.setAttribute('aria-label','作品連結 / Project link');
        copy.replaceWith(field);
        field.focus();
        field.select();
      }
    });
    related.append(copy);
    body.append(related);
    const other = caseRecords[(index+1)%caseRecords.length];
    writeText(byId('switch-case'),pair('下一個項目 · '+other.title[0],'Next · '+other.title[1]));
    const playing = byId('skill-page-body').querySelector('video:not([hidden])');
    if (playing && !playing.paused) playing.pause();
    if (!caseDialog.open) caseDialog.showModal();
    caseDialog.scrollTop = 0;
    animateIn(body);
    if (beginVideo) beginVideo();
    if (!caseOpener || fromOverview) setProjectAddress(record.kind);
  }
  // Only the centre sleeve plays. Stop it when reading a case or leaving the shelf.
  const previewUpdates = [];
  const gallery = byId('projects');
  const shelf = gallery.querySelector('.vhs-shelf');
  let inView = false;
  const dialogObserver = new MutationObserver(() => {
    for (const update of previewUpdates) update();
  });
  dialogObserver.observe(gallery, { attributes: true, attributeFilter: ['data-active','data-turning'] });
  new IntersectionObserver(entries => {
    inView = entries.at(-1).intersectionRatio >= .45;
    for (const update of previewUpdates) update();
  },{threshold:[0,.45]}).observe(shelf);
  for (const dialog of document.querySelectorAll('dialog')) {
    dialogObserver.observe(dialog, { attributes: true, attributeFilter: ['open'] });
  }

  caseRecords.forEach((record,i) => {
    const button = document.createElement('button');
    button.className = 'project-card';
    button.setAttribute('aria-haspopup','dialog');
    button.setAttribute('aria-label',['查看作品', 'View work', ...record.title,...record.category].join(' / '));
    button.append(makeCover(record));
    button.addEventListener('click',() => {
      const origin = button.getBoundingClientRect();
      showCase(i);
      if (compactMedia.matches || reducedMotion.matches || !origin.width || origin.bottom < 0 || origin.top > innerHeight) return;
      const box = caseDialog.getBoundingClientRect();
      const inset = [origin.top-box.top, box.right-origin.right, box.bottom-origin.bottom, origin.left-box.left];
      caseDialog.animate([{clipPath:'inset('+inset.map(n=>Math.max(0,n)+'px').join(' ')+')'},
        {clipPath:'inset(0px)'}],{duration:520, easing:'cubic-bezier(.65,0,.18,1)'});
    });
    const exhibit = document.createElement('article');
    exhibit.className = 'exhibit';
    exhibit.id = 'work-' + record.kind;
    exhibit.dataset.kind = record.kind;
    exhibit.append(button);
    if (record.clip) enableCoverPreview(button.querySelector("video"),record.clip);
    byId('cases').append(exhibit);
  });
  function stepCase(by) {
    showCase((activeCase+by+caseRecords.length)%caseRecords.length);
  }
  byId('switch-case').addEventListener('click',()=>{ stepCase(1); byId('case-next').focus({preventScroll:true}); });
  byId('case-prev').addEventListener('click',()=>stepCase(-1));
  byId('case-next').addEventListener('click',()=>stepCase(1));
  caseDialog.addEventListener('keydown',event=>{
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || document.fullscreenElement || event.target.closest('video,input,.process-tabs')) return;
    if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const next=event.key==='ArrowRight';
    stepCase(next?1:-1);
    byId(next?'case-next':'case-prev').focus({preventScroll:true});
  });
  function enableCoverPreview(video,url) {
    video.loop = true;
    video.preload = 'none';
    const cover = video.parentElement;
    const toggle = document.createElement('button');
    toggle.className = 'vhs-preview';
    const exhibit = cover.closest('.exhibit');
    toggle.dataset.preview=exhibit.dataset.kind;
    toggle.hidden=true;
    shelf.append(toggle);
    let userPaused = reducedMotion.matches || !!navigator.connection?.saveData;
    let pending;
    function updateToggle() {
      const paused = video.paused;
      toggle.dataset.paused = paused;
      toggle.setAttribute('aria-label',paused ? '播放預覽 / Play preview' : '暫停預覽 / Pause preview');
      toggle.title = toggle.getAttribute('aria-label');
    }
    function syncPreview() {
      clearTimeout(pending);
      if (!inView || gallery.hasAttribute('data-turning') || gallery.dataset.active !== exhibit.dataset.kind ||
          userPaused || document.hidden || document.querySelector('dialog[open]')) {
        video.pause();
        return;
      }
      if (video.hasAttribute('src')) return playPreview();
      // Passing over a sleeve while scrubbing must not start a full film.
      pending=setTimeout(playPreview,compactMedia.matches ? 380 : 180);
    }
    function playPreview() {
      if (!video.hasAttribute('src')) video.src = previewURL(url);
      if (video.paused) video.play().catch(updateToggle);
    }
    toggle.addEventListener('click',() => {
      userPaused = !video.paused;
      clearTimeout(pending);
      if (userPaused) video.pause();
      else playPreview();
    });
    video.addEventListener('playing',() => cover.classList.add('has-frame'));
    video.addEventListener('error',() => cover.classList.remove('has-frame'));
    video.addEventListener('play',updateToggle);
    video.addEventListener('pause',updateToggle);
    updateToggle();
    previewUpdates.push(syncPreview);
    reducedMotion.addEventListener('change',() => { userPaused = reducedMotion.matches; syncPreview(); });
    document.addEventListener('visibilitychange',syncPreview);
  }
  enableCoverPreview(windowPreview,windowFilms[0].file);
  enableCoverPreview(archivePreview,archivePreviewUrl);
    let suspendedFilm;
    document.addEventListener('visibilitychange',() => {
      const film = document.querySelector('dialog[open] video');
      if (document.hidden) {
        suspendedFilm = film && !film.paused ? film : null;
        suspendedFilm?.pause();
      } else if (suspendedFilm) {
        if (suspendedFilm === film) film.play().catch(() => {});
        suspendedFilm = null;
      }
    });
  for (const dialog of document.querySelectorAll('dialog')) {
    for (const close of dialog.querySelectorAll('[data-close]')) {
      close.addEventListener('click',() => dialog.close());
    }
    dialog.addEventListener('click',event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  }

  return { showCase, currentProject, processPlates, buildWindowFilms };
})();

;
'use strict';

// The VHS archive lives inside one section. Its arc follows the document's native
// scroll on desktop; dragging, keys and the catalogue work at every screen size.
function createTapeDeck(gallery) {
  const deck = gallery.querySelector('.vhs-window');
  const shelf = deck.querySelector('.vhs-shelf');
  const stage = byId('cases');
  const cursor = shelf.querySelector('.vhs-cursor');
  const open = byId('vhs-open');
  const ruler = deck.querySelector('.vhs-ruler input');
  const index = byId('vhs-index');
  const originals = [...stage.querySelectorAll('.exhibit')];
  const count = originals.length;
  const steps = count - 1;
  const pin = matchMedia('screen and (min-width:901px) and (min-height:620px) and (prefers-reduced-motion:no-preference)');
  const number = i => String(i+1).padStart(2,'0');
  const wrap = value => ((value % count) + count) % count;
  const relative = value => wrap(value + count/2) - count/2;
  const smooth = t => t*t*(3-2*t);
  ruler.max = steps;
  gallery.style.setProperty('--steps',steps);

  // Each work owns one sleeve, keyboard target and permanent URL.
  const tapes = originals.map((tape,i) => {
    const record = caseRecords[i];
    const front = tape.querySelector('.project-card');
    const art = front.querySelector('img');
    const code = 'K–' + number(i);
    tape.classList.add('vhs-tape');
    tape.dataset.vhs = i;
    const spine = small('div','','vhs-spine');
    spine.setAttribute('aria-hidden','true');
    const thumb = art.cloneNode();
    thumb.draggable = art.draggable = false;
    spine.append(element('b',number(i)),thumb,element('strong',record.title),element('i','VHS'));
    tape.append(spine);
    const band = small('span','','vhs-band');
    band.append(element('b','K.'),element('i','VHS'),element('span',code));
    const print = small('span',record.title,'vhs-title');
    const end = small('span','','vhs-end');
    end.append(element('i',''),element('b','KEVIN'),element('span','▶'));
    front.prepend(band);
    if (!record.artwork && record.kind !== 'moon') front.append(print);
    front.append(end);
    const anchor = link(number(i),'#'+tape.id);
    anchor.setAttribute('aria-label',number(i)+' · '+record.title.join(' / '));
    anchor.append(small('span',record.title,'vhs-tooltip'));
    anchor.addEventListener('click',event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== anchor.hash) history.pushState(null,'',anchor.hash);
      jump(i);
    });
    index.append(anchor);
    return {tape,front,jump:anchor,preview:shelf.querySelector('[data-preview="'+record.kind+'"]')};
  });

  // The spines and fronts share one request per artwork. Warm the shelf
  // on the first scroll towards it, or immediately on navigation intent.
  const galleryLinks = document.querySelectorAll('a[href="#projects"]');
  function loadCovers() {
    arrival.disconnect();
    stage.removeAttribute('data-waiting');
    for (const link of galleryLinks) {
      link.removeEventListener('pointerenter',loadCovers);
      link.removeEventListener('focus',loadCovers);
      link.removeEventListener('click',loadCovers);
    }
    for (const img of stage.querySelectorAll('img[data-cover]')) {
      const isActive = img.closest('.exhibit').dataset.kind === gallery.dataset.active;
      img.fetchPriority = isActive ? 'high' : 'low';
      img.src = img.dataset.cover;
      delete img.dataset.cover;
    }
  }
  if (compactMedia.matches) stage.setAttribute('data-waiting','');
  const arrival = new IntersectionObserver(entries => {
    if (entries.some(entry=>entry.isIntersecting)) loadCovers();
  },{rootMargin:compactMedia.matches ? '160px 0px 90px' : '300px 0px -36px'});
  arrival.observe(compactMedia.matches ? shelf : gallery);
  for (const link of galleryLinks) {
    link.addEventListener('pointerenter',loadCovers);
    link.addEventListener('focus',loadCovers);
    link.addEventListener('click',loadCovers);
  }

  let H, width, depth, gap, falloff;
  let position = 0, target = 0, selected = -1;
  let tiltX = 0, tiltY = 0, aimX = 0, aimY = 0;
  let frame = 0, last = 0, drag, swallow = false, wheelTimer;
  const arc = [];
  const perspective = 1400;
  let measured = '';
  function measure() {
    H = shelf.offsetHeight;
    if (!H) return;
    const gutter=Math.max(0,gallery.getBoundingClientRect().left);
    const mast=head.offsetHeight, pad=getComputedStyle(document.documentElement).scrollPaddingTop;
    const shelfWidth=shelf.offsetWidth;
    const signature=[H,shelfWidth,gutter,mast,pad].join('/');
    if (measured===signature) return;
    measured=signature;
    gallery.style.setProperty('--gutter',gutter+'px');
    gallery.style.setProperty('--mast',mast+'px');
    gallery.style.setProperty('--scroll-pad',pad);
    width = H * .177;
    depth = H * 474/900;
    gap = H * .037;
    falloff = H * (shelfWidth < 760 ? 1.05 : 1.38);
    shelf.style.setProperty('--ws',width+'px');
    shelf.style.setProperty('--depth',depth+'px');
    // Integrate perspective scale along the shelf to pack distant spines.
    arc.length = 0;
    for (let x=0, sum=0; x<=falloff*2; x++) {
      arc.push(sum);
      sum += 1/(1+Math.pow(x/falloff,1.6));
    }
    draw();
  }
  function caption(line,text,dir) {
    const next = element('span',text);
    const old = line.lastElementChild;
    line.replaceChildren(next);
    if (!old || reducedMotion.matches || compactMedia.matches) return;
    line.prepend(old);
    old.setAttribute('aria-hidden','true');
    const settings = {duration:440,easing:'cubic-bezier(.2,.8,.2,1)'};
    old.animate([{transform:getComputedStyle(old).transform},{transform:'translateY('+(-dir*106)+'%)'}],settings).onfinish=()=>old.remove();
    next.animate([{transform:'translateY('+(dir*106)+'%)'},{transform:'none'}],settings);
  }
  function activate(i,dir) {
    if (selected === i) return;
    const record = caseRecords[i];
    const focusInside = stage.contains(document.activeElement);
    selected = i;
    gallery.dataset.active = record.kind;
    tapes.forEach(({tape,front,jump,preview},j)=>{
      const active = i === j;
      tape.classList.toggle('is-current',active);
      front.tabIndex = active ? 0 : -1;
      front.setAttribute('aria-hidden',String(!active));
      if (preview) preview.hidden = !active;
      if (active) jump.setAttribute('aria-current','location');
      else jump.removeAttribute('aria-current');
    });
    if (focusInside) tapes[i].front.focus({preventScroll:true});
    const duration = record.clip ? ' · 0:'+String(record.duration).padStart(2,'0') : '';
    caption(open.children[0],record.title[0],dir);
    caption(open.children[1],record.title[1],dir);
    caption(open.children[2],record.category.map(s=>s+duration),dir);
    ruler.value = i;
    ruler.setAttribute('aria-valuetext',record.title.join(' / '));
    byId('vhs-count').value = folioNumber(i,count);
  }
  function place(node,r) {
    const distance = Math.abs(r);
    const openBy = smooth(clamp(1-distance));
    const extra = distance >= 1 ? Math.sign(r)/2 : (r+Math.sin(Math.PI*r)/Math.PI)/2;
    const offset = r*(width+gap)+(depth-width+gap*1.55)*extra;
    const along = Math.abs(offset)/falloff;
    const scale = 1/(1+Math.pow(along,1.6));
    const z = perspective*(1-1/scale)+openBy*H*.1;
    const x = Math.sign(offset)*arc[Math.min(arc.length-1,Math.round(Math.abs(offset)))]/scale;
    const y = H*(.21*(1-scale)+.012*openBy)/scale;
    // Keep the exposed surface near zero rotation for accurate pointer hits.
    const faceForward = distance < .985;
    const turn = Math.sign(offset)*Math.min(1,along)*26*(1-openBy) + (tiltY-90)*openBy + (faceForward ? 90 : 0);
    node.style.transform = 'translate3d('+x+'px,'+y+'px,'+z+'px) rotateX('+(tiltX*openBy)+'deg) rotateY('+turn+'deg)';
    // Avoid invalidating every nested label and thumbnail on each phone frame.
    if (!compactMedia.matches) {
      node.style.setProperty('--shade',(openBy*.55+(1-scale)*.44).toFixed(3));
      node.style.setProperty('--dimmer',((1-openBy)*.82).toFixed(3));
      node.style.setProperty('--fade',clamp(count-2*distance).toFixed(3));
    }
    node.classList.toggle('is-left',r<0);
    node.classList.toggle('is-open',faceForward);
  }
  function draw() {
    if (!H) return;
    const current = wrap(Math.round(position));
    tapes.forEach(({tape},i)=>place(tape,relative(i-position)));
    const turning = !!drag?.moved || Math.abs(position-target)>.22;
    gallery.toggleAttribute('data-turning',turning);
    const changed=selected!==current;
    activate(current,Math.sign(target-position) || 1);
    const mark = wrap(position);
    if (compactMedia.matches) {
      if (changed || !turning) ruler.parentElement.style.setProperty('--at',100*current/steps+'%');
    } else ruler.parentElement.style.setProperty('--at',100*(mark>steps ? current : mark)/steps+'%');
  }
  function animate(now) {
    frame = 0;
    const dt = Math.min(.05,(now-last)/1000);
    last = now;
    const approach = (a,b,k) => reducedMotion.matches || Math.abs(a-b)<.001 ? b : a+(b-a)*(1-Math.exp(-dt*k));
    position = approach(position,target,drag ? 18 : compactMedia.matches ? 16 : 8.4);
    tiltX = approach(tiltX,aimX,10);
    tiltY = approach(tiltY,aimY,10);
    draw();
    if (position!==target || tiltX!==aimX || tiltY!==aimY) wake();
  }
  function wake() { if (!frame) frame=requestAnimationFrame(animate); }

  function select(i,immediate=false) {
    target = i;
    if (immediate || reducedMotion.matches) { position = i; draw(); }
    else wake();
    const box = gallery.getBoundingClientRect();
    const top = box.top+scrollY-head.offsetHeight;
    if (pin.matches) {
      window.scrollTo({top:top+(box.height-deck.offsetHeight)*wrap(i)/steps,behavior:'instant'});
    } else if (immediate) {
      window.scrollTo({top,behavior:'instant'});
    }
  }
  function jump(i,immediate=false) {
    select(Math.round(position)+relative(i-Math.round(position)),immediate);
  }
  function sync(box) {
    if (!pin.matches || drag || !H) return;
    const travel = Math.max(1,box.height-deck.offsetHeight);
    const i = Math.round(steps*clamp((head.offsetHeight-box.top)/travel));
    if (i===wrap(Math.round(target))) return;
    target = Math.round(target)+relative(i-Math.round(target));
    if (box.top>=innerHeight || box.bottom<=0) position=target;
    wake();
  }
  function step(dir) { select(Math.round(target)+dir); }
  byId('vhs-prev').onclick = ()=>step(-1);
  byId('vhs-next').onclick = ()=>step(1);
  open.onclick = ()=>tapes[selected].front.click();
  ruler.oninput = ()=>jump(ruler.valueAsNumber);
  function keydown(event) {
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey ||
        document.querySelector('dialog[open]') || event.target===ruler) return;
    if (!deck.contains(event.target)) {
      const rect=shelf.getBoundingClientRect();
      if (rect.top < head.offsetHeight || rect.bottom > innerHeight || event.target!==document.body) return;
    }
    if (event.key==='ArrowLeft' || event.key==='ArrowRight') {
      event.preventDefault();
      step(event.key==='ArrowRight' ? 1 : -1);
    } else if (event.target===document.body && event.key==='Enter') open.click();
  }
  window.addEventListener('keydown',keydown);

  function rest() {
    aimX=aimY=0;
    shelf.classList.remove('over-sleeve');
    wake();
  }
  shelf.addEventListener('pointerleave',rest);
  shelf.addEventListener('dragstart',event=>event.preventDefault());
  shelf.addEventListener('pointerdown',event=>{
    if (!event.isPrimary || event.button!==0 || event.target.closest('.vhs-preview')) return;
    swallow=false;
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,start:position,moved:false};
  });
  shelf.addEventListener('pointermove',event=>{
    if (drag?.id===event.pointerId) {
      const dx=drag.x-event.clientX;
      if (!drag.moved) {
        if (Math.abs(dx)<7 || Math.abs(dx)<Math.abs(drag.y-event.clientY)) return;
        shelf.setPointerCapture(event.pointerId);
        drag.moved=swallow=true;
        shelf.classList.add('pulling');
        rest();
      }
      target=drag.start+dx/Math.max(84,width+gap);
      wake();
      return;
    }
    if (event.pointerType==='touch' || reducedMotion.matches) return;
    const rect=shelf.getBoundingClientRect();
    const x=event.clientX-rect.left, y=event.clientY-rect.top;
    const hover=!!event.target.closest('.is-current .project-card');
    shelf.classList.toggle('over-sleeve',hover);
    cursor.style.transform='translate3d('+x+'px,'+y+'px,0)';
    aimX=hover ? (1-2*y/H)*5 : 0;
    aimY=hover ? (x-rect.width/2)/depth*14 : 0;
    wake();
  });
  function drop(event) {
    if (drag?.id!==event.pointerId) return;
    // Touch starts with implicit capture on the image. Transferring that
    // capture to the shelf must not end the swipe.
    if (event.type==='lostpointercapture' && event.target!==shelf) return;
    const {moved,start}=drag;
    drag=null;
    if (!moved) return;
    shelf.classList.remove('pulling');
    const diff=target-start;
    select(event.type==='pointerup' ? Math.round(start)+(Math.abs(diff)>.28 ? Math.round(diff)||Math.sign(diff) : 0) : Math.round(start));
  }
  for (const type of ['pointerup','pointercancel','lostpointercapture']) window.addEventListener(type,drop);
  shelf.addEventListener('click',event=>{
    if (swallow && event.detail) {
      event.stopPropagation(); event.preventDefault(); swallow=false; return;
    }
    const tape=event.target.closest('.vhs-tape');
    if (!tape || event.target.closest('.vhs-preview')) return;
    const i=Number(tape.dataset.vhs);
    if (i!==selected || !event.target.closest('.project-card')) {
      event.stopPropagation();
      jump(i);
    }
    rest();
  },true);
  shelf.addEventListener('wheel',event=>{
    if (event.ctrlKey || Math.abs(event.deltaX)<=Math.abs(event.deltaY)) return;
    event.preventDefault();
    if (wheelTimer) return;
    step(Math.sign(event.deltaX));
    wheelTimer=setTimeout(()=>{wheelTimer=0;},220);
  },{passive:false});
  const resize=new ResizeObserver(measure);
  compactMedia.addEventListener('change',()=>{
    for (const {tape} of tapes) {
      for (const name of ['--shade','--dimmer','--fade']) tape.style.removeProperty(name);
    }
    measured='';
    measure();
  });
  resize.observe(shelf);
  resize.observe(head);
  activate(0,1);
  // Pinned desktop links need the travel distance during initial navigation.
  if (pin.matches) measure();
  return {sync,jump,pin};
}

;
'use strict';

const { wheelLayout, restoreCover, scheduleReading } = (() => {
  const gallery = byId('projects');
  const progressLine = head.querySelector('.reading-progress');
  const navLinks = [...head.querySelectorAll('nav a')];
  const desktopLayout = matchMedia('(min-width:901px)');
  const exhibits = [...byId('cases').children];
  const deck = createTapeDeck(gallery);
  const overview=byId('overview');
  const grid=overview.querySelector('.overview-grid');
  const indexButton=byId('overview-open');
  indexButton.addEventListener('click',()=>{
    if (!grid.childElementCount) caseRecords.forEach((record,i)=>{
      const card=small('button','','overview-item');
      card.type='button';
      card.setAttribute('aria-haspopup','dialog');
      const art=exhibits[i].querySelector('.vhs-image img');
      const image=new Image();
      image.alt='';
      image.decoding='async';
      image.src=art.dataset.cover || art.src;
      const label=element('strong',record.title);
      card.append(image,label,element('small',record.category));
      card.addEventListener('click',()=>{
        overview.close();
        showCase(i,card);
      });
      grid.append(card);
    });
    overview.showModal();
    overview.scrollTop=0;
  });

  caseDialog.addEventListener('click',async event => {
    if (!event.target.closest('.work-back')) return;
    if (document.fullscreenElement && caseDialog.contains(document.fullscreenElement)) {
      try { await document.exitFullscreen(); } catch { /* The browser may already be exiting fullscreen. */ }
    }
    if (!caseDialog.open) return;
    const { activeCase, caseOpener } = currentProject();
    const exhibit = exhibits[activeCase];
    caseDialog.close();
    if (caseOpener?.closest('#overview')) {
      overview.showModal();
      caseOpener.focus({preventScroll:true});
      caseOpener.scrollIntoView({block:'nearest',behavior:'instant'});
      return;
    }
    if (caseOpener) { caseOpener.focus({preventScroll:true}); return; }
    const hash = '#' + exhibit.id;
    if (location.hash !== hash) history.replaceState(history.state,'',hash);
    deck.jump(activeCase,true);
    exhibit.querySelector('.project-card').focus({preventScroll:true});
  });
  function restoreCover() {
    const index = exhibits.findIndex(tape => '#'+tape.id === location.hash);
    if (index >= 0) deck.jump(index,true);
  }
  window.addEventListener('hashchange',restoreCover);
  if (location.hash) window.addEventListener('load',restoreCover,{once:true});

  let scrollFrame = 0;

  function markCurrent(links,current) {
    for (const a of links) {
      if (a === current) {
        if (!a.hasAttribute('aria-current')) a.setAttribute('aria-current','location');
      } else if (a.hasAttribute('aria-current')) a.removeAttribute('aria-current');
    }
  }
  function syncReading() {
    scrollFrame = 0;
    const limit = document.documentElement.scrollHeight - innerHeight;
    const mast = head.offsetHeight;
    const chapterLine = mast + 24;
    const galleryBox = gallery.getBoundingClientRect();
    const inCV = galleryBox.bottom<=mast+1;
    const tops = inCV ? navLinks.map(a => document.querySelector(a.hash).getBoundingClientRect().top) : [];
    const atEnd = limit > 0 && limit - scrollY < 4;
    progressLine.style.transform = 'scaleX(' + (limit > 0 ? clamp(scrollY / limit) : 0) + ')';
    const chapter = atEnd ? 'end' : galleryBox.bottom <= mast ? 'contact'
      : galleryBox.top <= chapterLine ? 'gallery' : 'paper';
    if (head.dataset.chapter!==chapter) head.dataset.chapter=chapter;
    let active = chapter==='gallery' ? navLinks.find(a=>a.hash==='#projects') : null;
    // The wide navigation groups experience and skills under one label.
    tops.forEach((top,i) => {
      if (top > chapterLine) return;
      if (navLinks[i].hash === '#skills' && desktopLayout.matches) return;
      active = navLinks[i];
    });
    if (active?.hash==='#projects' && inCV) {
      active=navLinks.find(link=>link.hash==='#experience');
    }
    if (active?.hash==='#education' && byId('strengths').getBoundingClientRect().top<=chapterLine) {
      active=navLinks.find(link=>link.hash==='#about');
    }
    markCurrent(navLinks,atEnd ? navLinks.at(-1) : active);
    deck.sync(galleryBox);
    if (!inCV || reducedMotion.matches || !desktopLayout.matches) return;
    const bioBox = byId('about').getBoundingClientRect();
    if(bioBox.top<innerHeight && bioBox.bottom>0) {
      const angle=clamp((innerHeight-bioBox.top)/(innerHeight+bioBox.height))*85;
      byId('about').style.setProperty('--sun-angle',angle.toFixed(2)+'deg');
    }

  }
  function scheduleReading() { if (!scrollFrame) scrollFrame = requestAnimationFrame(syncReading); }
  window.addEventListener('scroll',scheduleReading,{passive:true});
  window.addEventListener('resize',scheduleReading);
  deck.pin.addEventListener('change',scheduleReading);
  reducedMotion.addEventListener('change',scheduleReading);
  if ('ResizeObserver' in window) new ResizeObserver(scheduleReading).observe(document.body);
  scheduleReading();

  return { wheelLayout:deck.pin, restoreCover, scheduleReading };
})();

;
'use strict';

(() => {
  function enableSkillWheel() {
    const list = byId('tools');
    const viewport = list.parentElement;
    let queued = 0;
    let autoMovement = null;
    for (const [index,term] of list.querySelectorAll('dt').entries()) {
      const row = document.createElement('div');
      row.className = 'skill-row';
      const { name, slug, entry } = skills[index];
      const label = viewWork;
      if (entry) writeText(term,entry);
      const cover = new Image();
      cover.alt='';
      cover.loading='lazy';
      cover.decoding='async';
      cover.fetchPriority='low';
      cover.draggable=false;
      cover.src = previewURL('assets/'+skills[index].cover);
      const identity=document.createElement('span');
      identity.append(...term.childNodes);
      term.append(cover,identity);
      const action = link(label,'#/work/'+slug);
      action.id = 'skill-entry-'+slug;
      action.setAttribute('aria-label',[entry || name,label].flat().join(' / '));
      action.addEventListener('click',event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        queued = 0;
        autoMovement?.finish();
        const order = Array.from(list.querySelectorAll('.skill-row:not([aria-hidden]) a'),a=>a.id);
        history.replaceState({skillOrder:order},'','#'+action.id);
        history.pushState({fromSkill:slug},'',action.hash);
        renderSkillRoute();
      });
      term.nextElementSibling.replaceChildren(action);
      row.append(term,term.nextElementSibling);
      list.append(row);
    }
    if (list.childElementCount < 2) return;

    let sliding = false;
    let visible = false;
    const desktop = matchMedia('(min-width:901px) and (hover:hover) and (pointer:fine)');
    const section = byId('skills');
    function syncAuto() {
      const allowed = desktop.matches && visible && !document.hidden && !reducedMotion.matches
        && !section.matches(':hover,:focus-within') && !document.querySelector('dialog[open]')
        && !document.body.classList.contains('viewing-skill');
      if (autoMovement && autoMovement.playState !== 'finished') {
        if (!desktop.matches || reducedMotion.matches) autoMovement.finish();
        else if (allowed) autoMovement.play();
        else autoMovement.pause();
      } else if (allowed && !sliding && list.animate) step(1,true);
    }
    function step(direction,automatic = false) {
      if (sliding) {
        queued = direction;
        if (!automatic) autoMovement?.finish();
        return;
      }
      const forward = direction > 0;
      const edge = forward ? list.firstElementChild : list.lastElementChild;
      const height = edge.getBoundingClientRect().height;
      if (forward) list.append(edge);
      else list.prepend(edge);
      if (reducedMotion.matches || !list.animate || !height) return;

      // The outgoing row remains visible at the clipped edge until the wrap finishes.
      const outgoing = edge.cloneNode(true);
      outgoing.querySelector('[id]')?.removeAttribute('id');
      const outgoingLink = outgoing.querySelector('a');
      outgoingLink.tabIndex = -1;
      outgoingLink.addEventListener('click',event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        edge.querySelector('a').click();
      });
      outgoing.setAttribute('aria-hidden','true');
      outgoing.style.height = height+'px';
      outgoing.style.top = forward ? -height+'px' : '100%';
      list.append(outgoing);
      sliding = true;
      const movement = list.animate([
        {transform:'translateY('+direction*height+'px)'},
        {transform:'translateY(0)'}
      ],automatic ? {duration:7000,easing:'linear'} : {duration:220,easing:'cubic-bezier(.22,.7,.22,1)'});
      if (automatic) autoMovement = movement;
      function finish() {
        outgoing.remove();
        sliding = false;
        autoMovement = null;
        const next = queued;
        queued = 0;
        if (next) step(next);
        else syncAuto();
      }
      movement.finished.then(finish,finish);
    }

    let accumulated = 0;
    let lastWheel = 0;
    viewport.addEventListener('wheel',event => {
      if (!desktop.matches) return;
      if (event.ctrlKey || event.metaKey || event.shiftKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      event.preventDefault();
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1);
      if (event.timeStamp-lastWheel > 180 || Math.sign(delta) !== Math.sign(accumulated)) accumulated = 0;
      lastWheel = event.timeStamp;
      accumulated += delta;
      if (Math.abs(accumulated) >= 32) {
        step(Math.sign(accumulated));
        accumulated = 0;
      }
    },{passive:false});
    viewport.addEventListener('keydown',event => {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      viewport.focus({preventScroll:true});
      step(event.key === 'ArrowDown' ? 1 : -1);
    });
    for (const button of byId('skills').querySelectorAll('[data-skill-step]')) {
      button.addEventListener('click',() => step(Number(button.dataset.skillStep)));
    }
    new IntersectionObserver(entries => { visible = entries.at(-1).isIntersecting; syncAuto(); }).observe(viewport);
    for (const type of ['pointerenter','pointerleave','focusin','focusout']) {
      section.addEventListener(type,() => queueMicrotask(syncAuto));
    }
    for (const preference of [desktop,reducedMotion]) preference.addEventListener('change',syncAuto);
    document.addEventListener('visibilitychange',syncAuto);
    const overlays = new MutationObserver(syncAuto);
    for (const dialog of document.querySelectorAll('dialog')) overlays.observe(dialog,{attributes:true,attributeFilter:['open']});
  }
  enableSkillWheel();
  const homeTitle = document.title;
  const skillPage = byId('skill-page');
  const skillReturn = byId('skill-return');
  function showSoundscape(content,workNotes) {
    const title = element('h2', soundscape.title);
    const intro = element('p', soundscape.description);
    const play = link(pair('在新分頁試玩','Play in a new tab'), soundscape.url);
    play.className = 'soundscape-play';
    play.target = '_blank';
    play.rel = 'noopener noreferrer';
    const recording = document.createElement('video');
    recording.controls = true;
    recording.playsInline = true;
    recording.preload = 'none';
    recording.setAttribute('controlslist','nodownload');
    recording.poster = mediaURL(soundscape.poster);
    recording.src = mediaURL(soundscape.clip);
    recording.setAttribute('aria-label','遊戲實錄 / Gameplay recording');
    const figure = document.createElement('figure');
    figure.className = 'soundscape-recording';
    figure.append(recording,element('figcaption',pair('遊戲實錄 · 約 43 秒','Gameplay recording · 43 seconds')));
    const lead = document.createElement('section');
    lead.className='soundscape-lead';
    const text = document.createElement('div');
    text.append(title,intro,play);
    lead.append(text,figure);
    content.replaceChildren(lead);
    const archive = document.createElement('section');
    archive.className = 'archive-selection';
    const archiveTitle = element('h2',caseRecords.find(item => item.kind === 'vr').title);
    archiveTitle.id = 'aigc-archive-title';
    archive.setAttribute('aria-labelledby',archiveTitle.id);
    const chapters = document.createElement('div');
    chapters.className = 'archive-selection-grid';
    for (const chapter of archiveChapters) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'archive-chapter-link';
      button.setAttribute('aria-haspopup','dialog');
      const still = document.createElement('span');
      still.className = 'chapter-still';
      const poster = document.createElement('img');
      poster.src = mediaURL(chapter.poster);
      poster.alt = '';
      poster.loading = 'lazy';
      still.append(poster);
      const caption = document.createElement('span');
      caption.className = 'chapter-caption';
      caption.append(element('strong',chapter.title),element('small',pair('觀看片段 · '+chapter.duration+' 秒','Watch clip · '+chapter.duration+' s')));
      button.append(still,caption);
      button.addEventListener('click',() => showCase(caseRecords.indexOf(chapter),button));
      chapters.append(button);
    }
    archive.append(archiveTitle,chapters);
    content.append(archive);
    content.append(element('h3',pair('微信公眾號內容製作','WeChat content production')),element('p',workNotes));
  }
  function showPrototype(content,skill) {
    const { title, file, description, note } = skillPrototypes[skill.slug];
    const open = link(pair('在新分頁體驗原型 ↗','Try the prototype in a new tab'),mediaURL('assets/'+file));
    open.target = '_blank';
    open.rel = 'noopener noreferrer';
    const preview = open.cloneNode(false);
    preview.className = 'prototype-preview';
    preview.setAttribute('aria-label',title.join(' / ')+' · '+[...open.children].map(line => line.textContent).join(' / '));
    const image = new Image();
    image.src = mediaURL('assets/'+skill.cover);
    image.alt = '';
    image.width = 1680;
    image.height = 1050;
    preview.append(image);
    open.className = 'soundscape-play';
    const intro = document.createElement('div');
    intro.append(element('h2',title),element('p',description),open,element('small',note));
    const spread = document.createElement('section');
    spread.className = 'study-spread prototype-study';
    spread.append(intro,preview);
    content.replaceChildren(spread);
  }
  function syncShelf(index) {
    const menu=byId('shelf-links');
    const tiles=skills.map(({ label, slug, title, name },i)=>{
      const anchor=link(label,'#/work/'+slug);
      anchor.title=title.join(' / ');
      anchor.setAttribute('aria-label',anchor.title+' · '+[name].flat().join(' / '));
      if (index===i) anchor.setAttribute('aria-current','page');
      anchor.addEventListener('click',event=>{
        if (event.ctrlKey||event.altKey||event.shiftKey||event.metaKey) return;
        event.preventDefault();
        if(i===index) return;
        // One return, even after viewing several skills.
        history.replaceState(history.state,'',anchor.hash);
        renderSkillRoute();
      });
      return anchor;
    });
    menu.replaceChildren(...tiles);
  }
  function showSkillArtwork(content,works) {
    const collection=document.createElement('div');
    collection.className='print-collection';
    const originals = works.filter(item => !item.project);
    const plates = originals.map(work => ({src: 'assets/' + work.file, title: work.title}));
    works.forEach(item => {
      const button=document.createElement('button');
      button.type='button';
      button.className='print-piece';
      button.setAttribute('aria-haspopup','dialog');
      const mount=document.createElement('span');
      mount.className='print-mount';
      const img = new Image();
      img.src = mediaURL('assets/'+item.file);
      img.alt='';
      img.draggable=false;
      mount.append(img);
      const label=document.createElement('span');
      label.className='print-caption';
      const mark=small('span',item.project ? '↗' : '+','piece-open');
      mark.setAttribute('aria-hidden','true');
      label.append(element('strong',item.title),element('small',item.caption),mark);
      button.append(mount,label);
      button.addEventListener('click',()=>{
        if(item.project) showCase(caseRecords.indexOf(item.project),button);
        else openArt(plates,originals.indexOf(item));
      });
      collection.append(button);
    });
    content.replaceChildren(collection);
  }

  function renderSkillRoute() {
    const slug = location.hash.slice('#/work/'.length);
    const index = location.hash.startsWith('#/work/') ? skills.findIndex(skill => skill.slug === slug) : -1;
    const leavingShelf = !skillPage.hidden && index<0;
    if(artView.open) artView.close();
    if(caseDialog.open) caseDialog.close();
    document.body.classList.toggle('viewing-skill',index >= 0);
    skillPage.hidden = index < 0;
    if (index < 0) {
      byId('skill-page-body').replaceChildren();
      document.title = homeTitle;
      const entry = /^#skill-entry-/.test(location.hash) && byId(location.hash.slice(1));
      if (entry) {
        for (const id of history.state?.skillOrder || []) {
          const row = byId(id)?.closest('.skill-row');
          if (row) byId('tools').append(row);
        }
        const restore = () => {
          if (location.hash !== '#'+entry.id) return;
          entry.scrollIntoView({block:'center',behavior:'instant'});
          entry.focus({preventScroll:true});
        };
        restore();
        requestAnimationFrame(restore);
      } else if(leavingShelf) {
        const destination=byId(location.hash.slice(1));
        if (destination) requestAnimationFrame(()=>{
          if(wheelLayout.matches && destination.matches('.exhibit')) restoreCover();
          else destination.scrollIntoView({block:'start',behavior:'instant'});
        });
      }
      return;
    }
    const { name, source, title } = skills[index];
    skillPage.dataset.skill=slug;
    const heading = byId('skill-page-title');
    writeText(heading,title);
    byId('shelf-tool').textContent = Array.isArray(name) ? skills[index].label : name;
    syncShelf(index);
    document.title = [name].flat()[0]+' · Kevin';
    const startSlug = history.state?.fromSkill || slug;
    skillReturn.href = '#skill-entry-' + startSlug;
    writeText(skillReturn.lastElementChild, pair('返回職業技能', 'Back to skills'));
    const content = byId('skill-page-body');
    if (Object.hasOwn(skillPrototypes, slug)) {
      showPrototype(content,skills[index]);
    } else if (Object.hasOwn(skillArtwork, slug)) {
      showSkillArtwork(content,skillArtwork[slug]);

    } else if (source === '#work-manchu') {
      const stage = windowProcess[slug];
      const text=document.createElement('div');
      text.append(element('h2',manchuProject.title),element('p',stage.note));
      const project=small('button',pair('查看完整裝置作品','See the full installation'),'soundscape-play');
      project.addEventListener('click',()=>showCase(caseRecords.indexOf(manchuProject),project));
      text.append(project);
      const spread=document.createElement('section');
      spread.className='study-spread';
      const figure=workFigure(stage.image,stage.title);
      enableInspection(figure.querySelector('img'),processPlates,()=>Object.keys(windowProcess).indexOf(slug));
      spread.append(text,figure);
      content.replaceChildren(spread);
      if (slug === 'touchdesigner') buildWindowFilms(content)();
    } else {
      const notes = Array.from(document.querySelector(source)?.querySelectorAll('span[lang]') || [],span=>span.textContent);
      if (slug === 'aigc') showSoundscape(content,notes);
      else content.replaceChildren(element('p',notes));
    }
    window.scrollTo({top:0,behavior:'instant'});
    heading.focus({preventScroll:true});
    animateIn(content);
  }
  skillReturn.addEventListener('click',event=>{
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (history.state?.fromSkill) {
      event.preventDefault();
      history.back();
    }
  });
  window.addEventListener('hashchange',renderSkillRoute);
  renderSkillRoute();
})();

;
'use strict';

(() => {
  const email = contact.find(item => item.href.startsWith('mailto:'));
  function openLinkedDuty() {
    const id = location.hash.slice(1);
    if (!byId(id)?.matches('#roles li, #undergrad li')) return;
    byId(id).closest('details').open = true;
    byId(id).scrollIntoView({block:'center'});
  }
  window.addEventListener('hashchange',openLinkedDuty);
  if (location.hash) requestAnimationFrame(openLinkedDuty);
  const toggleRoles = byId('toggle-roles');
  toggleRoles.setAttribute('aria-controls','roles');
  function syncRoles() {
    const allOpen = roles.every(entry => entry.open);
    toggleRoles.setAttribute('aria-expanded',String(allOpen));
    writeText(toggleRoles, allOpen ? pair('收起全部','Collapse all') : pair('展開全部經歷','Expand all experience'));
  }
  syncRoles();
  toggleRoles.addEventListener('click',() => {
    const open = !roles.every(entry => entry.open);
    roles.forEach(entry => { entry.open = open; });
    syncRoles();
  });
  roles.forEach(entry => entry.addEventListener('toggle',syncRoles));
  byId('copy-mail').hidden = !email;
  if (email) byId('copy-mail').addEventListener('click',async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(email.value);
      copied = true;
    } catch {
      const field = document.createElement('textarea');
      field.value = email.value;
      field.style.cssText = 'position:fixed;left:0;top:0;opacity:0';
      document.body.append(field);
      field.select();
      try { copied = document.execCommand('copy'); } finally { field.remove(); byId('copy-mail').focus(); }
    }
    writeText(byId('copy-status'),copied ? pair('電郵地址已複製','Email address copied') : pair('請選取電郵地址複製','Select the email address to copy it'));
  });

  // Search the rendered CV, including the text inside collapsed experience entries.
  const finder = byId('finder');
  const query = byId('query');
  const entries = [];
  function searchKey(value) {
    // Normalise common input variants for the actual Chinese portfolio vocabulary.
    const variants = {
      '設':'设','計':'计','視':'视','覺':'觉','傳':'传','達':'达','學':'学','歷':'历','經':'经','與':'与',
      '實':'实','踐':'践','藝':'艺','術':'术','灣':'湾','聯':'联','絡':'络','語':'语','粵':'粤','門':'门',
      '碩':'硕','畢':'毕','業':'业','獎':'奖','號':'号','廣':'广','創':'创','會':'会',
      '體':'体','個':'个','優':'优','勢':'势','興':'兴','愛':'爱','電':'电','郵':'邮','職':'职','責':'责',
      '書':'书','製':'制','覽':'览','內':'内','圖':'图','輔':'辅','畫':'画','鄧':'邓','凱':'凯','東':'东',
      '嶺':'岭','動':'动','數':'数','碼':'码','讀':'读','級':'级','獲':'获','項':'项','攝':'摄','籃':'篮',
      '護':'护','飲':'饮','錶':'表','應':'应','軟':'软'
    };
    return [...value.normalize('NFKC').toLowerCase()].map(c => variants[c] || c).join('');
  }
  function addResult(label, target, text, open) {
    let keywords = searchKey(label.join(' ')+' '+text);
    if (/generative ai|生成式\s*ai|aigc/.test(keywords)) keywords += ' aigc generative ai 生成式ai 生成式 ai';
    entries.push({ label, text:keywords, target, open });
  }
  for (const [i,record] of caseRecords.entries()) {
    if (record.prototype) continue; // Keep the original prototype search result.
    addResult(record.title,byId('projects'),[...record.category,...record.description].join(' '),()=>showCase(i));
  }
  for (const skill of skills) {
    const prototype = skillPrototypes[skill.slug];
    if (!prototype) continue;
    const entry = byId('skill-entry-'+skill.slug);
    const keywords = [skill.name,skill.title,prototype.description,prototype.note,'UI UX app'].flat().join(' ');
    addResult(prototype.title,entry,keywords,() => entry.click());
  }
  for (const [i,role] of data.experience.entries()) addResult(role.title,roles[i],role.period.join(' ')+' '+role.duties.flatMap(item => item.text ?? item).join(' '),() => {roles[i].open = true;});
  for (const id of ['about','education','skills','languages','strengths','interests','contact']) {
    const section = byId(id);
    const label = [...section.querySelector('h2').children].map(span => span.textContent);
    addResult(label,section,section.textContent, id==='education' ? () => { section.querySelector('details').open = true; } : null);
  }
  addResult(data.profile.name,byId('top'),data.profile.role.join(' ')+' '+data.profile.location.join(' '));
  function showResults() {
    const terms = searchKey(query.value).trim().split(/\s+/);
    const visible = entries.filter(item => terms.every(t => item.text.includes(t)));
    const list = byId('matches');
    list.replaceChildren();
    for (const item of visible) {
      const b = element('button',item.label);
      b.addEventListener('click',() => {
        finder.close();
        if (item.open) item.open();
        if (caseDialog.open || !byId('skill-page').hidden) return;
        const section = item.target.closest('section');
        if (section) history.replaceState(null,'','#'+section.id);
        item.target.scrollIntoView({block:'start'});
        const focus = item.target.matches('details') ? item.target.querySelector('summary') : item.target;
        if (!focus.matches('summary')) focus.tabIndex=-1;
        focus.focus({preventScroll:true});
      });
      list.append(b);
    }
    writeText(byId('found-count'),visible.length ? pair(visible.length+' 個結果',visible.length+' results') : pair('沒有相符結果，可試 AIGC 或 Photoshop。','No matches. Try AIGC or Photoshop.'));
  }
  function openIndex() {
    if (document.body.classList.contains('viewing-skill')) return;
    if (document.querySelector('dialog[open]')) return;
    query.value=''; showResults(); finder.showModal(); query.focus();
  }
  byId('open-index').addEventListener('click',openIndex);
  query.addEventListener('input',showResults);
  document.addEventListener('keydown',event => {
    if (event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key==='/' && !event.target.closest('input,textarea,[contenteditable]') && !document.querySelector('dialog[open]')) {
      event.preventDefault();openIndex();return;
    }
    if (!finder.open) return;
    const buttons=[...byId('matches').children];
    if (!buttons.length) return;
    if (event.key==='Enter' && document.activeElement===query) {event.preventDefault();buttons[0].click();}
    if (!['ArrowDown','ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    const index=buttons.indexOf(document.activeElement);
    const next=event.key==='ArrowDown' ? (index+1)%buttons.length : (index<0 ? buttons.length-1 : (index+buttons.length-1)%buttons.length);
    buttons[next].focus();
  });
  // Small original illustrations for the CV. The résumé data remains separate.
  function printIcon(name) {
    const shapes = {
      graphics: '<g transform="rotate(-10 44 50)"><path fill="#ffb791" d="M17 21H72V87H17z"/><path fill="#2a44d6" d="M25 14H81V78H25z"/><path fill="#fff9e8" stroke="none" d="M33 25H72V39H68L64 32H58V60L63 62V65H42V62L47 60V32H41L37 39H33z"/></g><path class="accent" fill="#fffdf7" d="M58 53L91 68L76 72L70 86Z"/><path stroke="#ff7043" d="M10 34L4 31M15 23L9 15M24 18L22 10"/>',
      space: '<g transform="translate(0 3)"><path fill="#ffc548" d="M13 30L48 10L84 30V71L48 91L13 71Z"/><path fill="#ff815b" d="M48 91V50L84 30V71Z"/><path fill="#fff5db" d="M13 30L48 10L84 30L48 50Z"/><path d="M22 35L57 15M32 41L67 21M39 45L75 25M48 50L48 91" stroke-width="1.5"/><path fill="#181920" d="M65 61L77 54V74L65 81Z"/></g><path class="accent" fill="#3154e1" d="M10 79L42 60L42 96ZM24 79L35 72V85Z" fill-rule="evenodd"/>',
      show: '<g transform="rotate(8 49 52)"><path d="M21 32L51 8L78 32"/><circle cx="51" cy="8" r="3" fill="#141621"/><path fill="#bfcbff" d="M9 26H89V84H9Z"/><path fill="#fff9e9" d="M17 34H81V76H17Z"/><circle class="accent" fill="#ff784d" stroke="none" cx="60" cy="48" r="10"/><path fill="#2443cd" stroke="none" d="M18 67L36 45L56 66L68 54L80 66V75H18Z"/><path d="M10 26L17 34M81 34L89 26M9 84L17 76M89 84L81 76" stroke-width="1.5"/></g>',
      drawing: '<path d="M9 60Q25 45 33 50C44 59 4 76 11 82Q14 90 62 77T83 87" stroke="#2b44ce" stroke-width="5"/><g class="accent"><g transform="rotate(39 57 49)"><path fill="#ffbd34" d="M45 11H69V69L57 93L45 69Z"/><path fill="#ff8254" d="M45 13Q45 6 51 6H63Q69 6 69 13V23H45Z"/><path fill="#fce5bc" d="M45 69L51 66L57 69L63 66L69 69L57 93Z"/><path d="M57 25V67M45 29H69"/><path fill="#17181e" d="M53 85H61L57 93Z"/></g></g>',
      camera: '<g transform="rotate(-9 50 50)"><path fill="#ffd05c" d="M12 30H32L38 19H62L69 30H88V81H12Z"/><rect x="12" y="39" width="76" height="34" fill="#ff8756"/><circle cx="50" cy="56" r="22" fill="#fff8e9"/><circle cx="50" cy="56" r="14" fill="#1d2686"/><circle cx="45" cy="51" r="4" fill="white" stroke="none"/><path d="M18 25H26M74 34H80"/></g><path class="accent" fill="#fff8c0" d="M80 4L83 14L94 17L83 20L80 31L77 20L66 17L77 14Z"/>',
      ball: '<g class="accent"><circle cx="50" cy="50" r="39" fill="#ff784c"/><g transform="rotate(27 50 50)"><path d="M50 11V89M11 50H89M21 24C47 32 47 69 21 76M79 24C53 32 53 69 79 76"/></g><path d="M24 36Q28 26 40 23" stroke="#ffd59b" stroke-width="4"/></g>',
      book: '<g transform="rotate(-7 50 50)"><path fill="#2344da" d="M8 25Q31 19 50 30Q70 21 92 25V82Q70 78 50 87Q32 78 8 82Z"/><path fill="#f9f5da" d="M14 17Q31 13 50 25Q70 14 85 17V72Q69 71 50 81Q33 72 14 72Z"/><path d="M50 25V81M21 30L42 34M21 40L42 44M21 50L42 54M21 60L34 63M58 34L78 30M58 44L78 40M58 54L78 50"/><path class="accent" fill="#ff784c" d="M65 14L76 12V46L70 42L65 48Z"/></g>',
      travel: '<path d="M9 82C14 60 45 63 39 82Q32 98 26 83Q20 69 52 56" stroke-dasharray="4 6"/><g class="accent"><path fill="#c7caf6" d="M6 36L93 9L53 86L42 58L24 73L29 48Z"/><path fill="#2446df" d="M29 48L93 9L42 58L24 73Z"/><path fill="#fffaf1" d="M6 36L93 9L29 48ZM42 58L93 9L53 86Z"/></g>',
      design: '<path d="M9 71Q21 5 90 16" stroke="#193cc3" stroke-width="4"/><g class="accent"><path fill="#f9edc6" d="M29 25L74 41L78 65L61 80L38 73Z"/><path d="M29 25L52 49"/><circle fill="#ff734b" cx="54" cy="51" r="5"/><path fill="#7da78f" d="M58 78L76 61L91 77L73 93Z"/></g><path fill="#ffd666" d="M5 66H16V77H5ZM84 11H95V22H84Z"/>'
    };
    const icon=document.createElement('span');
    icon.className='ink-icon icon-'+name;
    icon.setAttribute('aria-hidden','true');
    icon.innerHTML='<svg viewBox="0 0 100 100" fill="none" stroke="#191a20" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round">'+shapes[name]+'</svg>';
    return icon;
  }

  function arrangeCV() {
    const grid=document.querySelector('.resume-grid');
    const roles=byId('roles');
    const experience=byId('experience');
    const head=document.createElement('div');
    head.className='experience-head';
    head.append(experience.querySelector('h2'),byId('toggle-roles'));
    experience.prepend(head);
    [...roles.querySelectorAll('summary')].forEach((summary,i)=>{
      summary.prepend(printIcon(data.experience[i].icon || 'graphics'));
      summary.parentElement.addEventListener('toggle',()=>{
        if (summary.parentElement.open) animateIn(summary.nextElementSibling);
        scheduleReading();
      });
    });
    // Keep the actual content, controls and anchor IDs in document flow.
    const chapters=[experience,byId('skills'),byId('about'),byId('education'),byId('strengths'),byId('contact')];
    byId('education').append(byId('languages'));
    byId('strengths').append(byId('interests'));
    grid.replaceChildren(...chapters);
    const profileButton=document.createElement('button');
    profileButton.type='button';
    profileButton.className='profile-sun';
    profileButton.setAttribute('aria-label','切換配色 / Change colours');
    profileButton.innerHTML='<span class="sun-rays"></span><span class="sun-look"><i class="eye"></i><i class="eye"></i></span>';
    profileButton.addEventListener('click',()=>{
      document.querySelector('.poster-eyes').click();
      if (!reducedMotion.matches) profileButton.querySelector('.sun-look').animate(
        [{transform:'rotate(-7deg)'},{transform:'rotate(9deg) translateY(-15%)'},{transform:'rotate(-7deg)'}],{duration:460});
    });
    byId('about').querySelector('h2').after(profileButton);
    const hobbies=byId('interest-list');
    const cn=data.interests[0].split('、');
    const en=data.interests[1].split(/, | and /);
    hobbies.replaceChildren();
    ['camera','ball','book','travel','design'].forEach((key,i)=>{
      const tile=element('button',pair(cn[i],en[i][0].toUpperCase()+en[i].slice(1)));
      tile.type='button';
      tile.prepend(printIcon(key));
      tile.addEventListener('click',()=>{
        if(reducedMotion.matches) return;
        const icon=tile.firstElementChild;
        for(const run of icon.getAnimations()) run.cancel();
        const poses=[
          ['scale(.91)','scale(1.2) rotate(-12deg)','scale(.96) rotate(5deg)'],
          ['translateY(6%) scaleY(.88)','translateY(-37%) rotate(160deg)','translateY(6%) scaleY(.83) rotate(320deg)'],
          ['rotate(-10deg)','rotate(9deg) scale(1.25)','rotate(-4deg) scale(1.1)'],
          ['translate(-8%,6%)','translate(28%,-27%) rotate(10deg)','translate(12%,-17%) rotate(-7deg)'],
          ['rotate(-15deg)','rotate(22deg) translateY(-8%)','rotate(-8deg)']
        ];
        icon.animate(['none',...poses[i],i===1?'rotate(360deg)':'none'].map(transform=>({transform})),{duration:640,easing:'ease-in-out'});
      });
      hobbies.append(tile);
    });
    chapters.forEach((chapter,i)=>{
      const copy = document.createElement('div');
      copy.className='drift-copy';
      copy.append(...chapter.childNodes);
      chapter.append(copy);
      chapter.classList.add('drift-chapter');
      const title = copy.querySelector('h2');
      const label = [...title.children].map(line=>line.textContent);
      const nav = link(String(i+1).padStart(2,'0'),'#'+chapter.id);
      nav.setAttribute('aria-label',label.join(' / '));
      nav.append(small('span',label,'drift-tip'));
      byId('drift-index').append(nav);
    });
  }
  arrangeCV();

  const sunLook=document.querySelector('.sun-look');
  byId('about').addEventListener('pointermove',event=>{
    if (reducedMotion.matches || event.pointerType==='touch') return;
    const r=sunLook.getBoundingClientRect();
    const dx=event.clientX-r.left-r.width/2, dy=event.clientY-r.top-r.height/2;
    const d=Math.max(r.width,Math.hypot(dx,dy));
    sunLook.style.setProperty('--pupil-x',34*dx/d+'%');
    sunLook.style.setProperty('--pupil-y',39*dy/d+'%');
  });
  scheduleReading();
})();

;
'use strict';

(() => {
  const track=byId('drift'), view=track.querySelector('.drift-view');
  const canvas=byId('drift-ribbon');
  const intro=track.querySelector('.drift-intro'), thumb=track.querySelector('.drift-meter i');
  const fallback=track.querySelector('.drift-fallback');
  const typeLayers=track.querySelectorAll('.drift-type');
  const hud=track.querySelector('.drift-hud');
  const panels=[...track.querySelectorAll('.drift-chapter')];
  const copies=panels.map(p=>p.querySelector('.drift-copy'));
  const marks=[...byId('drift-index').children];
  const words=['DESIGN CV',...panels.map(p=>p.querySelector('h2 [lang=en]').textContent.toUpperCase())];
  const narrow=matchMedia('(max-width:860px)');
  const smooth=x=>clamp(x)**2*(3-2*clamp(x));
  const mix=(a,b,t)=>a+(b-a)*t;
  const ease=t=>t*t*t*(t*(6*t-15)+10);

  // The template's curved type strip. Only the type is a WebGL texture.
  // The keyed film stays in the DOM so local file:// playback never needs
  // cross-origin access to the video pixels.
  function ribbon() {
    const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});
    if (!gl) return null;
    const program=gl.createProgram();
    const shaders=[
      [gl.VERTEX_SHADER,`
        layout(location=0) in vec2 a;
        uniform vec4 word, place;
        uniform vec2 origin;
        out vec2 v;
        out float edge;
        void main(){
          float t=(a.x-.5)*word.x+word.y;
          float th=clamp(t/9.,-1.45,1.45);
          float x=9.*sin(th),z=9.*(1.-cos(th))*.82;
          float y=(a.y-.5)*1.13-3.6*pow(smoothstep(.8,8.,t),1.25)-.012*t*t;
          float w=11.-z;
          v=vec2(a.x*word.z,word.w+(1.-a.y)*place.z);
          vec2 pos=vec2(x,y)*8.14*place.xy;
          edge=pos.x/(w*place.w);
          gl_Position=vec4(pos+origin*w,0.,w);
        }`],
      [gl.FRAGMENT_SHADER,`
        uniform sampler2D atlas;
        in vec2 v;
        in float edge;
        out vec4 colour;
        void main(){
          float alpha=texture(atlas,v).a*(1.-smoothstep(.91,1.,abs(edge)));
          colour=vec4(vec3(.043,.043,.063)*alpha,alpha);
        }`]
    ];
    for (const [type,source] of shaders) {
      const sh=gl.createShader(type);
      gl.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+source);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh,gl.COMPILE_STATUS)) return null;
      gl.attachShader(program,sh);
      gl.deleteShader(sh);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    const word=gl.getUniformLocation(program,'word'), place=gl.getUniformLocation(program,'place');
    const origin=gl.getUniformLocation(program,'origin');
    const cols=72,strip=new Float32Array((cols+1)*4);
    for(let i=0;i<=cols;i++) strip.set([i/cols,0,i/cols,1],4*i);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,strip,gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    const sheet=document.createElement('canvas');
    const row=384,em=330;
    sheet.width=2304; sheet.height=row*words.length;
    const ctx=sheet.getContext('2d');
    ctx.font=em+'px "Drift Anton"';
    ctx.letterSpacing='6px';
    ctx.textBaseline='middle';
    let start=0;
    const layout=words.map((text,i)=>{
      const m=ctx.measureText(text), width=m.width+16;
      ctx.fillText(text,8,(i+.5)*row+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
      const len=width/em*.86, centre=start+len/2;
      start+=len+2.8;
      const angle=len/18;
      return {len,centre,u:width/sheet.width,half:9*Math.sin(angle)*8.14/(11-9*(1-Math.cos(angle))*.82)};
    });
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sheet);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    const draw=(w,h,i,t,x,y,space,height)=>{
      const dpr=Math.min(1.75,devicePixelRatio||1);
      if (canvas.width!==Math.round(w*dpr) || canvas.height!==Math.round(h*dpr)) {
        canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr);
        gl.viewport(0,0,canvas.width,canvas.height);
      }
      gl.clear(gl.COLOR_BUFFER_BIT);
      const a=layout[i],b=layout[i+1],centre=mix(a.centre,b.centre,t);
      const sx=Math.min(space*.89/mix(a.half,b.half,t),height*h/w*1.22);
      gl.uniform4f(place,sx,Math.min(sx*w/h*1.13,height),1/words.length,space);
      gl.uniform2f(origin,x*2-1,1-y*2);
      layout.forEach((item,j)=>{
        if (Math.abs(item.centre-centre)>7) return;
        gl.uniform4f(word,item.len,item.centre-centre,item.u,j/words.length);
        gl.drawArrays(gl.TRIANGLE_STRIP,0,(cols+1)*2);
      });
    };
    return draw;
  }

  let drawType, loading=false, inRange=false, visible=false;
  function startType() {
    if (loading || drawType || compactMedia.matches) return;
    loading=true;
    document.fonts.load('330px "Drift Anton"','DESIGN CV').then(()=>{
      drawType=ribbon();
      track.querySelector('.drift-scene').classList.toggle('rendered',!!drawType && !compactMedia.matches);
      queueRead();
    }).catch(()=>{/* The same titles remain in the HTML fallback. */});
  }
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    drawType=null;
    canvas.closest('.drift-scene').classList.remove('rendered');
    queueRead();
  });
  canvas.addEventListener('webglcontextrestored',()=>{loading=false;startType();});

  // A quiet field of points behind the type, as in the supplied sky.
  let seed=7;
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
  const dust=small('div','','drift-dust');
  canvas.before(dust);
  for (let i=0;i<(compactMedia.matches ? 7 : 40);i++) {
    const dot=document.createElement('i');
    dot.style.cssText='left:'+rnd()*100+'%;width:'+(i%4 ? .7+rnd()*1.7 : .35+rnd()*.88)+'svh;'+
      'animation-duration:'+(38+rnd()*72)+'s;animation-delay:-'+rnd()*110+'s';
    dust.append(dot);
  }
  const sound=byId('drift-sound');
  let audio, gain;
  function setAudio(on) {
    sound.setAttribute('aria-pressed',String(on));
    sound.querySelector('b').textContent=on?'ON':'OFF';
    if (!audio) return;
    if (on) audio.resume();
    gain.gain.setTargetAtTime(on ? .30 : 0,audio.currentTime,.28);
  }
  sound.hidden=!window.AudioContext;
  sound.addEventListener('click',()=>{
    if (!audio) {
      audio=new AudioContext();
      gain=audio.createGain(); gain.gain.value=0;
      const buffer=audio.createBuffer(2,audio.sampleRate*4,audio.sampleRate);
      for(let c=0;c<2;c++){
        const data=buffer.getChannelData(c);
        let last=0;
        for(let i=0;i<data.length;i++){
          last=(last+.02*(Math.random()*2-1))/1.02;
          data[i]=last*3.5;
        }
      }
      const src=audio.createBufferSource(),lp=audio.createBiquadFilter();
      src.buffer=buffer; src.loop=true;
      lp.type='lowpass'; lp.frequency.value=520;
      const lfo=audio.createOscillator(),lg=audio.createGain();
      lfo.frequency.value=.09; lg.gain.value=240; lfo.connect(lg).connect(lp.frequency);
      src.connect(lp).connect(gain).connect(audio.destination);
      src.start(); lfo.start();
    }
    setAudio(sound.getAttribute('aria-pressed')!=='true');
  });

  let previous=-1, reading=0, pose;
  function syncLayers(rect,edges) {
    const {w,h,x,y,size,phase}=pose;
    const phone=narrow.matches;
    // Let the final fragments of one word dissolve before the next enters.
    let clear=smooth(Math.abs(phase-.5)/.31);
    const fade=(axis,a,b)=>'linear-gradient(to '+axis+',black '+(a-48)+'px,transparent '+a+
      'px,transparent '+b+'px,black '+(b+48)+'px)';
    let n=0;
    edges.forEach((box,j)=>{
      const top=box.top-rect.top, bottom=box.bottom-rect.top;
      if (top>h+48 || bottom<-48 || n>=typeLayers.length) return;
      if (phone) {
        // The large title fades out as the first line reaches it.
        const gap=Math.max(top-h*y,h*y-bottom);
        clear=Math.min(clear,smooth((gap/(size*h)-.22)/.19));
        // The phone layout has one column. Fading that title is sufficient,
        // without repainting two full-screen gradient masks on each scroll.
        return;
      }
      typeLayers[n++].style.maskImage=fade('right',box.left,box.right)+','+fade('bottom',top,bottom);
    });
    canvas.style.opacity=fallback.style.opacity=clear;
    hud.classList.toggle('reading',phone && edges.some(box=>box.bottom>rect.bottom-56 && box.top<rect.bottom-8));
    while (n<typeLayers.length) {
      const layer=typeLayers[n++];
      if (layer.style.maskImage) layer.style.removeProperty('mask-image');
    }
  }
  function read() {
    reading=0;
    if (!visible) return;
    const w=view.clientWidth,h=view.clientHeight;
    if (!w || !h) return;
    const rect=view.getBoundingClientRect(), mobile=narrow.matches;
    const frames=panels.map(p=>p.getBoundingClientRect());
    const edges=copies.map((n,j)=>frames[j].top>rect.bottom+64 || frames[j].bottom<rect.top-64
      ? frames[j] : n.getBoundingClientRect());
    const total=track.offsetHeight-h;
    const s=clamp((rect.top-track.getBoundingClientRect().top)/total);
    // Stay on a chapter for its entire expanded height. Only the space
    // between successive sections drives the transition to the next word.
    let i=0,t=0;
    for (let j=0;j<frames.length;j++){
      const end=frames[j].top-rect.top;
      const begin=j===0 ? end-h : frames[j-1].bottom-rect.bottom;
      i=j;
      t=clamp(-begin/Math.max(1,end-begin));
      if (end>=0) break;
    }
    const idx=Math.max(0,i+(t>=.5?1:0)-1);
    if (idx!==previous) {
      marks.forEach((link,j)=>j===idx?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'));
      previous=idx;
    }
    const fade=i===0 ? 1-smooth((t-.025)/.21) : 0;
    intro.style.opacity=fade;
    intro.style.visibility=fade ? 'visible':'hidden';
    thumb.style.transform='translateY('+s*1011+'%)';
    dust.style.transform='translate3d('+(s*6-3)+'%,0,0)';
    if (!compactMedia.matches) view.style.backgroundPosition=(43+12*s)+'% center';
    const side=j=>j===0||mobile ? .5 : j%2 ? .731 : .269;
    const move=reducedMotion.matches ? Math.round(t) : smooth((t-.19)/.62);
    const x=mix(side(i),side(i+1),move);
    const front=i===0 ? 1-move : 0;
    const mid=mobile ? Math.min(.39*h,.69*w)/h : 1;
    const y=mix(mobile?mid*.50:.50,.473,front);
    const space=mix(mobile ? .91 : .415,mobile ? .94 : .86,front);
    const size=mix(mobile ? mid*.98 : Math.min(.94,w/h*.61),Math.min(.95,w/h*1.24),front);
    const phase=reducedMotion.matches ? Math.round(t) : ease(t);
    pose={w,h,x,y,size,s,phase};
    syncLayers(rect,edges);
    const baseY=y-size*.071;
    if (drawType && !compactMedia.matches) drawType(w,h,i,phase,x,baseY,space,size*1.07);
    else {
      const text=words[i+Math.round(t)];
      if (fallback.textContent!==text) fallback.textContent=text;
      fallback.style.left=x*100+'%';
      fallback.style.top=baseY*100+'%';
      fallback.style.fontSize=Math.min(size*h*.345,w*space/(text.length*.54))+'px';
    }
  }
  function queueRead() { if (visible && !reading) reading=requestAnimationFrame(read); }
  function syncMedia() {
    visible=inRange && !document.hidden && !document.querySelector('dialog[open]') && !document.body.classList.contains('viewing-skill');
    track.classList.toggle('drifting',visible && !reducedMotion.matches);
    canvas.closest('.drift-scene').classList.toggle('rendered',!!drawType && !compactMedia.matches);
    if (visible) { startType(); queueRead(); }
    else setAudio(false);
  }
  // A fast jump during layout can queue both an exit and a re-entry.
  new IntersectionObserver(entries=>{
    inRange=entries.at(-1).isIntersecting;
    syncMedia();
  },{rootMargin:compactMedia.matches ? '0px 0px -150px' : '100px 0px'}).observe(track);
  const resize=new ResizeObserver(()=>{
    track.style.setProperty('--mast',head.offsetHeight+'px');
    track.style.setProperty('--scroll-pad',getComputedStyle(document.documentElement).scrollPaddingTop);
    queueRead();
  });
  for (const node of [head,view,...panels]) resize.observe(node);
  const modals=new MutationObserver(syncMedia);
  document.querySelectorAll('dialog').forEach(d=>modals.observe(d,{attributes:true,attributeFilter:['open']}));
  window.addEventListener('scroll',queueRead,{passive:true});
  compactMedia.addEventListener('change',syncMedia);
  window.addEventListener('resize',queueRead);
  window.addEventListener('pageshow',syncMedia);
  document.addEventListener('visibilitychange',syncMedia);
  reducedMotion.addEventListener('change',syncMedia);
})();

;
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

;
'use strict';

(() => {
  const hero = document.querySelector('.hero');
  // The sticky masthead can change height when the viewport or font size changes.
  function fitCover() {
    hero.style.setProperty('--mast-height', head.getBoundingClientRect().height + 'px');
  }
  fitCover();
  new ResizeObserver(() => requestAnimationFrame(fitCover)).observe(head);

  const random = (min, max) => min + Math.random() * (max - min);

  // Only the temporary glyphs move independently. Leave the real line intact
  // for wrapping, search, screen readers and printing.
  function scatterLetters(ink, event) {
    const line = ink.firstChild;
    const hit = ink.getBoundingClientRect();
    const style = getComputedStyle(ink);
    const size = parseFloat(style.fontSize);
    const viewport = document.documentElement.clientWidth;
    const lineHeight = parseFloat(style.lineHeight);
    const signature = ink.matches('#name [lang=en]');
    const layer = document.createElement('span');
    layer.className = 'burst-letters';
    layer.setAttribute('aria-hidden', 'true');
    layer.style.color = style.color;

    // Measure the original glyph positions, including kerning and line breaks,
    // even if a second tap lands while the word is still recoiling.
    const transform = ink.style.transform;
    ink.style.transform = 'none';
    const box = ink.getBoundingClientRect();
    const x = event.clientX - hit.left - (hit.width - box.width) / 2;
    const y = event.clientY - hit.top - (hit.height - box.height) / 2;
    const range = document.createRange();
    let index = 0, firstTop, last;
    for (const glyph of line.data) {
      range.setStart(line, index);
      index += glyph.length;
      range.setEnd(line, index);
      const rect = range.getBoundingClientRect();
      firstTop ??= rect.top;
      last = rect.right - box.left;
      if (glyph.trim()) addGlyph(glyph, rect.left - box.left, rect.top - firstTop, rect.width);
    }
    if (signature) addGlyph('.', last + .015 * size, 0, box.width - last);
    ink.style.transform = transform;
    ink.classList.add('scattering');
    ink.append(layer);

    function addGlyph(glyph, left, top, width) {
      const piece = document.createElement('span');
      piece.dataset.glyph = glyph;
      piece.style.left = left + 'px';
      piece.style.top = top + 'px';
      const dx = left + width / 2 - x, dy = top + lineHeight / 2 - y;
      const d = Math.hypot(dx, dy);
      const angle = d < size * .23 ? random(0, Math.PI * 2) : Math.atan2(dy, dx) + random(-.95, .95);
      const reach = Math.min(98, size * .8 + 17) * random(.68, 1.26) / (1 + d / (size * 4));
      // Redirect outward momentum vertically near the edge, especially on the K.
      const room = Math.cos(angle) < 0 ? box.left + left : viewport - box.left - left - width;
      const horizontal = Math.cos(angle) * reach;
      const fx = Math.sign(horizontal) * Math.min(Math.abs(horizontal), Math.max(0, room * .55 - size * .07));
      const fy = Math.sign(Math.sin(angle)) * Math.sqrt(Math.max(0, reach * reach - fx * fx));
      const spin = random(-52, 52) * clamp(room / (size * .9));
      const flight = n => 'translate(' + fx*n + 'px,' + fy*n + 'px) rotate(' + spin*n + 'deg)';
      layer.append(piece);
      piece.animate([
        { transform:'none', easing:'cubic-bezier(.12,.64,.22,1)' },
        { transform:flight(1), offset:.29, easing:'cubic-bezier(.42,0,.18,1)' },
        { transform:flight(-.075), offset:.76, easing:'ease-out' },
        { transform:'none' }
      ], { duration:random(600, 800), delay:Math.min(d * .32, 85) });
    }

    function restore() {
      if (!layer.isConnected) return;
      ink.classList.remove('scattering');
      layer.remove();
    }
    Promise.allSettled(layer.getAnimations({subtree:true}).map(a => a.finished)).then(restore);
    return restore;
  }

  function mountCoverType() {
    const poster = byId('type-poster');
    const stack = poster.querySelector('.poster-stack');
    const star = poster.querySelector('.paper-star');
    const selector = '#name > span[lang], .byline span[lang], .type-word';
    // One set of springs, in poster coordinates. The name and byline can have
    // negative coordinates. Only the poster words pack into rows on scroll.
    const words = Array.from(hero.querySelectorAll(selector), node => ({
      node, ink: node.matches('.type-word') ? node.firstElementChild : node,
      x:0, y:0, rotation:0, vx:0, vy:0, vr:0, dropX:0, dropY:0
    }));
    const posterWords = words.filter(w => w.ink !== w.node);
    const packedScale = .53;
    const releaseAt = .83;
    let frame = 0, last = 0, active = false;
    let pull = null, restore, reach;
    let pile = 0, speed = 0, target = 0, previousExit = 0, released = false;
    let scrollDirty = true, geometryDirty = true;

    function measure(box) {
      reach = Math.max(230, Math.min(480, hero.clientWidth * .31));
      for (const w of words) {
        const anchor = w.node.getBoundingClientRect();
        // Identity lines are their own moving anchors.
        const left = anchor.left - (w.node === w.ink ? w.x : 0);
        w.cx = left + anchor.width / 2 - box.left;
        w.cy = anchor.top + anchor.height / 2 - box.top - (w.node === w.ink ? w.y : 0);
        w.leftRoom = Math.max(0, left - 6);
        w.rightRoom = Math.max(0, hero.clientWidth - left - anchor.width - 6);
        w.tilt = Math.min(.32, 30 / anchor.width);
        w.strength = anchor.height < 32 ? .72 : 1;
      }
      const inset = Math.max(10, box.width * .035);
      const gap = Math.max(3, box.width * .009);
      const rows = [];
      let row;
      for (const w of posterWords) {
        w.width = w.node.offsetWidth * packedScale;
        w.height = w.node.offsetHeight * packedScale;
        if (!row || row.width + gap + w.width > box.width - 2 * inset) {
          row = { words: [], width: 0, height: 0 };
          rows.push(row);
        }
        row.width += (row.words.length ? gap : 0) + w.width;
        row.height = Math.max(row.height, w.height);
        row.words.push(w);
      }
      let floor = box.height - Math.max(7, box.height * .018);
      for (const shelf of rows.reverse()) {
        let left = (box.width - shelf.width) / 2;
        for (const w of shelf.words) {
          w.dropX = left + w.width / 2 - w.cx;
          w.dropY = floor - w.height / 2 - w.cy;
          left += w.width + gap;
        }
        floor -= shelf.height + gap * .5;
      }
      geometryDirty = false;
    }

    function readScroll(box) {
      const exit = clamp((head.getBoundingClientRect().bottom - box.top) / box.height);
      if (exit < previousExit) released = false;
      if (exit >= releaseAt && previousExit < releaseAt) released = true;
      previousExit = exit;
      const t = clamp((exit - .035) / .72);
      target = released ? 0 : t * t * (3 - 2 * t);
      scrollDirty = false;
    }

    function update(now) {
      frame = 0;
      const dt = Math.min(2, Math.max(.1, (now - last) / 16.67));
      last = now;
      if (geometryDirty || scrollDirty) {
        const box = poster.getBoundingClientRect();
        if (!box.height) return;
        if (geometryDirty) measure(box);
        if (scrollDirty) readScroll(box);
      }
      speed = (speed + (target - pile) * .11 * dt) * (.71 ** dt);
      pile = Math.min(1.012, Math.max(-.025, pile + speed * dt));
      const falling = Math.abs(target - pile) + Math.abs(speed) > .0004;
      if (!falling) { pile = target; speed = 0; }
      poster.style.setProperty('--ring-opacity',clamp(1 - pile * 3).toFixed(2));
      const scale = (1 - (1 - packedScale) * pile).toFixed(4);

      const drag = .75 ** dt;
      let moving = false;
      for (const w of words) {
        let tx = 0, ty = 0, tr = 0;
        const held = pull?.moved && w === pull.word;
        if (pull?.moved) {
          tx = pull.dx * w.weight;
          ty = pull.dy * w.weight;
          // Use the full cover width. The column boundary is not a wall.
          const room = tx < 0 ? w.leftRoom : w.rightRoom;
          if (Math.abs(tx) > room * .65) {
            const extra = (Math.abs(tx) - room * .65) / Math.max(1, room * .35);
            tx = Math.sign(tx) * room * (1 - .35 * Math.exp(-extra));
          }
          tr = Math.max(-8, Math.min(8, tx * .05));
        }
        if (w.wave) {
          const phase = (now - w.wave.start) / 580;
          if (phase >= 1) w.wave = null;
          else if (phase > 0) {
            const pulse = Math.sin(phase * Math.PI * 2) * (1 - phase);
            tx += w.wave.dx * pulse;
            ty += w.wave.dy * pulse;
            tr += w.wave.spin * pulse;
          }
        }
        if (held) {
          // No spring lag between the pointer and the picked-up text.
          w.x = tx + pull.startX;
          w.y = ty + pull.startY;
          w.rotation = tr;
          w.vx = w.vy = w.vr = 0;
        } else {
          w.vx = (w.vx + (tx - w.x) * .12 * dt) * drag;
          w.vy = (w.vy + (ty - w.y) * .12 * dt) * drag;
          w.vr = (w.vr + (tr - w.rotation) * .12 * dt) * drag;
          w.x += w.vx * dt; w.y += w.vy * dt; w.rotation += w.vr * dt;
        }
        const resting = !held && !w.wave && !pull?.moved &&
          Math.abs(w.x) + Math.abs(w.y) + Math.abs(w.rotation) +
          Math.abs(w.vx) + Math.abs(w.vy) + Math.abs(w.vr) < .07;
        if (resting) w.x = w.y = w.rotation = w.vx = w.vy = w.vr = 0;
        else if (!held) moving ||= !!w.wave || Math.abs(tx-w.x) + Math.abs(ty-w.y) +
          Math.abs(tr-w.rotation) + Math.abs(w.vx) + Math.abs(w.vy) + Math.abs(w.vr) > .07;
        const packed = w.node !== w.ink && pile !== 0;
        const x = w.x + w.dropX * pile, y = w.y + w.dropY * pile;
        w.ink.style.transform = resting && !packed ? '' :
          'translate('+x.toFixed(2)+'px,'+y.toFixed(2)+'px) rotate('+w.rotation.toFixed(2)+'deg)' +
          (packed ? ' scale('+scale+')' : '');
      }
      if (falling || moving) frame = requestAnimationFrame(update);
    }

    function wake() {
      if (!frame && active && !reducedMotion.matches && !document.hidden) {
        last = performance.now() - 16;
        frame = requestAnimationFrame(update);
      }
    }
    function onScroll() { scrollDirty = true; wake(); }
    function onResize() { geometryDirty = true; onScroll(); }
    function localPoint(event) {
      const box = poster.getBoundingClientRect();
      if (geometryDirty) measure(box);
      return { x:event.clientX - box.left, y:event.clientY - box.top };
    }
    function distance(w, point) {
      return Math.hypot(w.cx + w.dropX*pile + w.x - point.x, w.cy + w.dropY*pile + w.y - point.y);
    }
    function nearest(point) {
      return posterWords.reduce((a,b) => distance(a,point) < distance(b,point) ? a : b);
    }

    function press(point, hit, event) {
      if (reducedMotion.matches) {
        hit.node.classList.toggle('is-lit');
        return;
      }
      restore?.();
      if (event && (hit.node === hit.ink || pile < .15)) restore = scatterLetters(hit.ink, event);
      const now = performance.now();
      const power = Math.min(84, reach * .21);
      for (const w of words) {
        const d = distance(w, point);
        const dx = w.cx + w.dropX*pile + w.x - point.x;
        const dy = w.cy + w.dropY*pile + w.y - point.y;
        const angle = d < 12 ? random(0, 2*Math.PI) : Math.atan2(dy, dx) + random(-.38, .38);
        const force = power * w.strength * random(.78, 1.19) * (w === hit ? .36 : .24 + .76 * Math.exp(-d / reach));
        const edge = w === hit ? .25 : .78;
        w.wave = {
          start:now + Math.min(d * .32, 215),
          dx:Math.min(w.rightRoom * edge, Math.max(-w.leftRoom * edge, Math.cos(angle) * force)),
          dy:Math.sin(angle) * force, spin:random(-w.tilt, w.tilt) * force
        };
      }
      wake();
    }

    hero.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0 || pull || event.target.closest('a,button')) return;
      const node = event.target.closest(selector);
      if (!node && !poster.contains(event.target)) return;
      const point = localPoint(event);
      const handle = event.target === star;
      const hit = words.find(w => w.node === node);
      const word = handle ? null : hit || nearest(point);
      pull = { ...point, id:event.pointerId, handle, hit, word, moved:false, dx:0, dy:0 };
      for (const w of words) {
        w.weight = word === w ? 1 : .1 + .62 * Math.exp(-distance(w,point) / reach);
      }
      hero.setPointerCapture(event.pointerId);
    });

    // Follow closely at first, then gradually add resistance to long pulls.
    function stretch(delta) {
      const limit = reach * .42;
      const overflow = Math.max(0, Math.abs(delta) - limit);
      return overflow ? Math.sign(delta) * limit * (1 + .6 * (1 - Math.exp(-overflow / limit))) : delta;
    }
    hero.addEventListener('pointermove', event => {
      if (pull?.id !== event.pointerId) return;
      const point = localPoint(event);
      const dx = point.x - pull.x, dy = point.y - pull.y;
      if (!pull.moved) {
        const touch = event.pointerType === 'touch';
        if (Math.hypot(dx,dy) < (touch ? 8 : 4)) return;
        if (touch && Math.abs(dy) >= Math.abs(dx)) return;
        pull.moved = true;
        if (reducedMotion.matches) return;
        pull.startX = pull.word?.x || 0;
        pull.startY = pull.word?.y || 0;
        restore?.();
        for (const w of words) w.wave = null;
        hero.setAttribute('data-pulling','');
      }
      if (reducedMotion.matches) return;
      pull.dx = stretch(dx);
      pull.dy = stretch(dy);
      if (pull.handle) {
        const inset = star.offsetWidth / 2;
        const x = Math.min(poster.clientWidth-inset, Math.max(inset,point.x));
        const y = Math.min(poster.clientHeight-inset, Math.max(inset,point.y));
        star.style.translate = (x-star.offsetLeft-inset)+'px '+(y-star.offsetTop-inset)+'px';
        star.style.rotate = pull.dx*.8+'deg';
      }
      wake();
    });

    function releasePull(event) {
      if (pull?.id !== event.pointerId) return;
      const { moved, hit, word } = pull;
      pull = null;
      releaseStar();
      hero.removeAttribute('data-pulling');
      if (!moved && event.type === 'pointerup') {
        const point = localPoint(event);
        press(point, word || nearest(point), hit && event);
      } else wake();
    }
    function releaseStar() {
      star.style.removeProperty('translate');
      star.style.removeProperty('rotate');
    }
    for (const type of ['pointerup','pointercancel','lostpointercapture']) {
      hero.addEventListener(type, releasePull);
    }
    function activateStack() {
      if (geometryDirty) measure(poster.getBoundingClientRect());
      const point = { x:poster.clientWidth * .55, y:poster.clientHeight * .6 };
      press(point, nearest(point));
    }
    stack.addEventListener('click', event => { if (!event.detail) activateStack(); });
    stack.addEventListener('keydown', event => {
      if (!['Enter',' '].includes(event.key)) return;
      event.preventDefault();
      if (!event.repeat) activateStack();
    });

    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      const id = pull?.id;
      pull = null;
      if (id != null && hero.hasPointerCapture(id)) hero.releasePointerCapture(id);
      restore?.();
      releaseStar();
      hero.removeAttribute('data-pulling');
      pile = speed = target = 0;
      released = false;
      poster.style.removeProperty('--ring-opacity');
      for (const w of words) {
        w.wave = null;
        w.x = w.y = w.rotation = w.vx = w.vy = w.vr = 0;
        w.ink.style.removeProperty('transform');
      }
    }
    const resize = new ResizeObserver(onResize);
    for (const node of [hero, poster, stack, head, byId('name'), hero.querySelector('.byline')]) resize.observe(node);
    document.fonts.ready.then(onResize);
    new IntersectionObserver(entries => {
      const entry = entries.at(-1);
      active = entry.isIntersecting;
      if (active) {
        window.addEventListener('scroll', onScroll, { passive: true });
        if (previousExit === 1 && entry.boundingClientRect.top < 0) pile = 1;
        onResize();
      } else {
        window.removeEventListener('scroll', onScroll);
        reset();
        previousExit = entry.boundingClientRect.bottom <= 0 ? 1 : 0;
      }
    }).observe(hero);
    window.addEventListener('blur', () => { if (pull) { reset(); onResize(); } });
    reducedMotion.addEventListener('change', () => { reset(); onResize(); });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) reset();
      else onResize();
    });
  }
  mountCoverType();

  function mountPosterEyes() {
    const eyes = document.querySelector('.poster-eyes');
    const poster = eyes.parentElement;
    const palettes = ['blue', 'persimmon', 'pine'];
    let paletteIndex = 0;
    let lookFrame = 0;
    let pointer;
    function look() {
      lookFrame = 0;
      const box = eyes.getBoundingClientRect();
      const dx = pointer.clientX - box.left - box.width / 2;
      const dy = pointer.clientY - box.top - box.height / 2;
      const distance = Math.max(box.width, Math.hypot(dx,dy));
      eyes.style.setProperty('--pupil-x', 34 * dx / distance + '%');
      eyes.style.setProperty('--pupil-y', 42 * dy / distance + '%');
    }
    function follow(event) {
      if (reducedMotion.matches || event.pointerType === 'touch') return;
      pointer = event;
      if (!lookFrame) lookFrame = requestAnimationFrame(look);
    }
    new IntersectionObserver(entries => {
      if (entries.at(-1).isIntersecting) {
        window.addEventListener('pointermove',follow, {passive:true});
      } else {
        window.removeEventListener('pointermove',follow);
      }
    }).observe(eyes);
    eyes.addEventListener('click', event => {
      event.stopPropagation();
      paletteIndex = (paletteIndex + 1) % palettes.length;
      poster.dataset.palette = palettes[paletteIndex];
      const colour=getComputedStyle(poster);
      byId('contact').style.setProperty('--contact-bg',colour.getPropertyValue('--poster-bg'));
      byId('about').style.setProperty('--profile-bg',colour.getPropertyValue('--poster-bg'));
      byId('about').style.setProperty('--profile-sun',colour.getPropertyValue('--poster-accent'));
      if (reducedMotion.matches) return;
      eyes.querySelector('.eye').animate([
        {scale:'1 1'}, {scale:'1 .08',offset:.36}, {scale:'1 1'}
      ], {duration:360,easing:'ease-in-out'});
    });
  }
  mountPosterEyes();
})();

;
'use strict';

(() => {
  const video = document.getElementById('cybernetic');
  const hero = video.closest('.hero');
  const scene = video.parentElement;
  const still = scene.querySelector('img');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  // The supplied clip turns from profile to front, then right and holds.
  // Times mark the three poses in this particular recording.
  const rest = 0.94, front = 1.93, end = 3.2, step = 1 / 24;
  let target = rest, active = false, frame = 0, last = 0, touchTimer;

  function requestPose() {
    if (!active || document.hidden || frame || video.seeking || video.readyState < 1 || video.error) return;
    if (Math.abs(target - video.currentTime) >= step / 2) frame = requestAnimationFrame(turn);
  }

  function turn(time) {
    frame = 0;
    if (!active || document.hidden || video.seeking || video.error) return;
    const gap = target - video.currentTime;
    if (Math.abs(gap) < step / 2) return;
    const elapsed = time - last > 140 ? 16.7 : Math.min(65, time - last);
    last = time;
    const ease = motion.matches ? 1 : 1 - Math.exp(-elapsed / 84);
    const delta = Math.min(Math.abs(gap), Math.max(step, Math.abs(gap) * ease));
    video.currentTime = Math.max(0, video.currentTime + Math.sign(gap) * delta);
  }

  function follow(event) {
    if (!active || motion.matches || !event.isPrimary || document.hidden) return;
    if (document.querySelector('dialog[open]') || event.target.closest?.('a,button')) return;
    if (!video.hasAttribute('src') && !video.error) {
      video.preload = 'auto';
      video.src = previewURL('assets/cybernetic.mp4');
    }
    clearTimeout(touchTimer);
    const box = video.getBoundingClientRect();
    const centre = box.left + box.width * .7;
    const x = Math.max(0, Math.min(innerWidth, event.clientX));
    target = x < centre
      ? front * Math.pow(x / Math.max(1, centre), 1.3)
      : front + (end - front) * (x - centre) / Math.max(1, innerWidth - centre);
    requestPose();
  }

  function relax() {
    clearTimeout(touchTimer);
    target = rest;
    requestPose();
  }
  // A vertical swipe should never open a decoder. Track only a tap or a
  // purposeful horizontal drag, leaving scroll and pinch to the browser.
  let touch;
  function start(event) {
    if (event.pointerType !== 'touch') return follow(event);
    touch = active && event.isPrimary && hero.contains(event.target) && !event.target.closest('a,button')
      ? { id:event.pointerId, x:event.clientX, y:event.clientY } : null;
  }
  function move(event) {
    if (event.pointerType !== 'touch') return follow(event);
    if (touch?.id !== event.pointerId) return;
    if (!touch.drag) {
      const x = Math.abs(event.clientX-touch.x), y = Math.abs(event.clientY-touch.y);
      if (Math.max(x,y)<9) return;
      if (x<=y) { touch=null; return; }
      touch.drag = true;
    }
    follow(event);
  }
  function endTouch(event) {
    if (touch?.id !== event.pointerId) return;
    if (event.type==='pointerup') follow(event);
    if (touch.drag || event.type==='pointerup') touchTimer = setTimeout(relax,950);
    touch=null;
  }

  // Let each seek finish before requesting another frame, including on slow decoders.
  // The still and video have the same crop. Do not expose the decoder's
  // blank first frame or hide the still when the connection fails.
  video.addEventListener('loadedmetadata', () => { video.currentTime=rest; });
  video.addEventListener('seeked', () => {
    if (video.readyState>=2 && (!motion.matches || !still.naturalWidth)) scene.classList.add('is-live');
    requestPose();
  });
  video.addEventListener('error', () => {
    scene.classList.remove('is-live');
    if (still.complete && !still.naturalWidth) hero.classList.add('portrait-missing');
  });
  function recoverStill() {
    if (video.error) hero.classList.add('portrait-missing');
    else if (!video.hasAttribute('src')) {
      video.preload='auto';
      video.src=previewURL('assets/cybernetic.mp4');
    }
  }
  still.addEventListener('error',recoverStill);
  if (still.complete && !still.naturalWidth) recoverStill();
  new IntersectionObserver(entries => {
    active = entries.at(-1).isIntersecting;
    if (active) requestPose();
    else relax();
  }).observe(video);
  window.addEventListener('pointermove', move, { passive:true });
  window.addEventListener('pointerdown', start, { passive:true });
  window.addEventListener('pointerup', endTouch, { passive:true });
  window.addEventListener('pointercancel', endTouch, { passive:true });
  document.documentElement.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'touch') relax();
  });
  document.addEventListener('visibilitychange', relax);
  motion.addEventListener('change', () => {
    scene.classList.toggle('is-live',!motion.matches && !video.error && video.readyState>=2);
    relax();
  });
})();

;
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
