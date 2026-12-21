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
