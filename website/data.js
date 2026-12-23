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
