(function () {
  'use strict';
  const descriptions = [
    'ARISE 利用视觉语言模型在机器人执行动作前检查并修正运动轨迹，并从以往的失败案例中学习，持续完善可跨任务复用的技能树。',
    '我们系统研究如何利用第一视角人类视频预训练世界动作模型。在预训练阶段仅使用 1.75 万小时第一视角数据、不使用机器人数据，并匹配训练样本数量时，该方案获得了机器人预训练相对从零训练所带来提升的约 90%。',
    'StereoHand 融合几何基础模型特征与双目约束，统一实现具有真实尺度的世界坐标系手部运动重建与相机轨迹估计。',
    'Dexify 通过可微世界模型训练策略，将人类手物交互转换为物理可行的灵巧机器人手运动轨迹。',
    'ViDiHand2 结合视频扩散先验与显式手部几何，实现开放场景视频中的三维手部运动重建。',
    'Real2Gym 是一个智能体驱动的 Real2Sim2Real 框架，将人类与机器人示范转换为可交互仿真环境，并将仿真中获得的技能迁移到实体机器人。',
    'InfiniHand 是一个端到端流式前馈框架，直接从未标定的第一视角视频联合估计 MANO 参数、相机轨迹与手部位置。',
    'InternW0-Δ 是在多源数据上预训练的统一世界动作模型，在多项仿真基准与实体机器人平台上取得更优表现。',
    'GeoVerse 在预训练三维基础模型的几何潜空间中进行生成，并注入视频生成模型的外观先验，实现世界一致的新视角合成。',
    'MIRAGE 以激光雷达与惯性测量提供的真实尺度运动为锚点，根据匹配支持与跨模态一致性调节在线位姿修正，实现准确位姿估计和高保真高斯重建。',
    'AquaFlow 利用基础模型与光学模型，实现水下场景的单目高斯泼溅 SLAM 与高保真流式重建。',
    'M³ 将多视角基础模型与稠密匹配结合，用于单目高斯泼溅 SLAM。',
    'SoMA 从真实机器人操作中学习可变形物体动力学，实现动作条件驱动、长时序稳定且多视角一致的高保真神经仿真。',
    'EAG-PT 以统一的二维高斯表示结合路径追踪，实现基于物理的光照传输、室内场景重建与编辑。',
    'PLANING 以松耦合三角形与高斯表示实现单目流式重建，兼顾准确几何、高保真渲染与高效平面抽象。',
    'ARTDECO 将三维基础模型先验与结构化场景表示结合，仅使用单目视频即可对多样化真实场景进行稳健、可泛化的三维重建。',
    'AnySplat 是面向未标定图像集合的前馈新视角合成网络，同时支持稀疏与密集视角输入。',
    'MV-CoLight 通过两阶段框架，在二维图像和三维场景中实现光照一致的物体合成。',
    'HaloGS 以松耦合双重表示结合三角形几何与高斯外观，在紧凑几何表示下实现高保真渲染。',
    'RoboSplat 利用三维高斯泼溅生成新的操作示范，用于基于 RGB 的机器人策略学习。',
    'Horizon-GS 通过新的训练策略统一航拍与地面视角的重建和渲染，克服视角差异，生成高保真场景。',
    'Bootstrap-GS 从新视角生成与原始训练集兼容的伪真值并反馈训练，减少伪影、提升指标，也可用于其他高斯表示方法。',
    'Octree-GS 使用多分辨率八叉树锚点与细节层次选择，在不同观察距离下实现稳定的实时场景渲染。',
    'SMHDR 将 SAM 引导的掩码建模与课程学习结合，提升高动态范围图像重建质量。'
  ];
  const news = [
    '🎉 我们开源了 Real2Gym，将物理验证的环境合成与智能体技能积累结合，构建统一的 Real2Sim2Real 框架。',
    '🎉 即时三维重建工作 PLANING 被 NeurIPS 2026 接收。',
    '🎉 即时三维重建工作 M3 被 SIGGRAPH Asia 2026 接收。',
    '🎉 一篇 Real-to-Sim 神经仿真论文被 ICML 2026 接收。',
    '🎉 一篇物理光照传输论文被 SIGGRAPH 2026 接收。',
    '🎉 即时三维重建工作 ARTDECO 被 ICLR 2026 接收。',
    '🎉 多视角物体合成工作 MV-CoLight 被 NeurIPS 2025 接收。',
    '🎉 一篇无位姿新视角合成论文被 SIGGRAPH Asia 2025（ACM TOG）接收。',
    '🎉 HDR 图像重建工作 SMHDR 被 IJCV 2025 接收。',
    '🎉 细节层次三维高斯工作 Octree-GS 被 TPAMI 2025 接收。',
    '🎉 一篇单次示范机器人操作论文被 RSS 2025 接收。',
    '🎉 空地一体场景重建工作 Horizon-GS 被 CVPR 2025 接收。',
    '🎓 毕业于同济大学。'
  ];
  const translations = [];
  function register(el, zh) { if (el) translations.push({el, en:el.innerHTML, zh}); }
  const intro = Array.from(document.querySelectorAll('.page__content > p')).filter(el => /^(I am|My research interests)/.test(el.textContent.trim()));
  register(intro[0], '我是上海交通大学与上海人工智能实验室联合培养的博士三年级学生，导师为 <a href="https://scholar.google.com/citations?user=KNWTvgEAAAAJ"><strong>戴勃教授</strong></a>。目前，我在京东探索研究院空间与具身智能实验室担任 TGT 科研实习生。此前，我在上海人工智能实验室物理智能中心实习，由 <a href="https://mulinyu.github.io/"><strong>于沐霖博士</strong></a>和 <a href="https://inspirelt.github.io/"><strong>鲁涛博士</strong></a>共同指导。本科毕业于同济大学。');
  register(intro[1], '我的研究方向是具身智能与智能体驱动的 Real2Sim。我在计算机视觉、图形学与机器人领域的顶级会议和期刊发表了多篇论文，包括 CVPR、NeurIPS、SIGGRAPH、ICLR、RSS、TPAMI、IJCV 和 TOG，Google Scholar 总引用超过 1,000 次。');
  register(document.querySelector('#-publications + p'), '†：通讯作者；*：共同贡献。论文标题与作者姓名保留原文。');
  document.querySelectorAll('.paper-box-text > ul > li').forEach((el,i)=>register(el,descriptions[i]));
  document.querySelectorAll('#-news + ul > li').forEach((el,i)=>register(el,el.querySelector('em').outerHTML+': &nbsp;'+news[i]));
  const labels = {'Homepage':'主页','About Me':'关于我','News':'动态','Publications':'论文','Internships':'实习经历','Educations':'教育经历','Project':'项目主页','Code':'代码','Paper':'论文','Real2Sim Code':'Real2Sim 代码','Agent Code':'智能体代码'};
  document.querySelectorAll('.greedy-nav a, .paper-button').forEach(el=>{if(labels[el.textContent.trim()]) register(el,labels[el.textContent.trim()]);});
  ['#-news','#-publications','#-internships','#-educations'].forEach((sel,i)=>register(document.querySelector(sel),['🔥 最新动态','📝 学术论文','💻 实习经历','📖 教育经历'][i]));

  register(document.querySelector('.author__bio'),'上海交通大学');
  function setLanguage(lang) {
    const zh = lang === 'zh';
    document.documentElement.lang = zh ? 'zh-CN' : 'en';
    translations.forEach(item=>{if(item.zh) item.el.innerHTML=zh?item.zh:item.en;});
    document.querySelectorAll('[data-en][data-zh]').forEach(el=>{el.textContent=zh?el.dataset.zh:el.dataset.en;});
    document.querySelectorAll('[data-language]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.language===lang)));
    document.querySelectorAll('.cv-link').forEach(el=>{el.href='/assets/files/CV_Kerui_Ren_'+(zh?'ZH':'EN')+'.pdf';el.title=zh?'下载中文简历':'Download English CV';el.setAttribute('aria-label',el.title);});
    try {localStorage.setItem('homepage-language',lang);} catch (_) {}
    const url = new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
    window.dispatchEvent(new Event('resize'));
  }
  document.querySelectorAll('[data-language]').forEach(el=>el.addEventListener('click',()=>setLanguage(el.dataset.language)));
  let saved='en';try {saved=localStorage.getItem('homepage-language')||'en';} catch (_) {}
  setLanguage(new URLSearchParams(location.search).get('lang')==='zh'?'zh':new URLSearchParams(location.search).get('lang')==='en'?'en':saved);
}());
