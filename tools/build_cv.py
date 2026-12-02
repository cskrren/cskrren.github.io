"""Build bilingual CVs from shared publication data. Requires reportlab."""
from pathlib import Path
import json,html
from reportlab.pdfgen import canvas
from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,PageBreak,KeepTogether
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
ROOT=Path(__file__).resolve().parents[1]
FONT='/System/Library/Fonts/Supplemental/'
pdfmetrics.registerFont(TTFont('Arial',FONT+'Arial.ttf'))
pdfmetrics.registerFont(TTFont('ArialBold',FONT+'Arial Bold.ttf'))
pdfmetrics.registerFont(TTFont('CJK',FONT+'Arial Unicode.ttf'))
pdfmetrics.registerFontFamily('Arial',normal='Arial',bold='ArialBold')
pdfmetrics.registerFontFamily('CJK',normal='CJK',bold='CJK')
P=json.loads((ROOT/'tools/cv_publications.json').read_text())
BLUE=colors.HexColor('#214f70'); GRAY=colors.HexColor('#586879')
for lang in ['EN','ZH']:
 zh=lang=='ZH'; f='CJK' if zh else 'Arial'; story=[]
 def pick(en,cn):return cn if zh else en
 styles={
 'name':ParagraphStyle('name',fontName=f,fontSize=25,leading=30,textColor=BLUE,spaceAfter=8),
 'body':ParagraphStyle('body',fontName=f,fontSize=9,leading=13,spaceAfter=5),
 'small':ParagraphStyle('small',fontName=f,fontSize=8,leading=11,textColor=GRAY,spaceAfter=4),
 'title':ParagraphStyle('title',fontName=f,fontSize=10,leading=14,textColor=BLUE,spaceAfter=4),
 'section':ParagraphStyle('section',fontName=f,fontSize=12,leading=16,textColor=BLUE,spaceBefore=13,spaceAfter=8,borderWidth=0,borderPadding=3),
 }
 def para(text,style='body'):
  if zh: styles[style].wordWrap='CJK'
  return Paragraph(text,styles[style])
 def add(text,style='body'):story.append(para(text,style))
 def section(en,cn):add(pick(en,cn),'section')
 def entry(title,body):story.append(KeepTogether([para(title,'title'),para(body)]))
 add('Kerui Ren','name')
 add('renkerui@sjtu.edu.cn · '+pick('Shanghai, China','中国上海'),'small')
 add('<link href="https://cskrren.github.io/" color="#214f70">Homepage</link>  /  <link href="https://scholar.google.com/citations?user=5kW5apkAAAAJ" color="#214f70">Google Scholar</link>  /  <link href="https://github.com/cskrren" color="#214f70">GitHub</link>','small')
 add(pick('Research focus: Embodied AI, agentic Real2Sim, hand motion reconstruction, spatial intelligence and neural rendering.','研究方向：具身智能、智能体驱动的 Real2Sim、手部运动重建、空间智能与神经渲染。'))
 section('Education','教育经历')
 entry(pick('Shanghai Jiao Tong University | 2024.09 - 2029.06 (expected)','上海交通大学 | 2024.09 - 2029.06（预计）'),pick('Ph.D. in Information and Communication Engineering · GPA: 3.44/4.0.<br/>Jointly supervised with Shanghai AI Laboratory; advisor: Prof. Bo Dai.','信息与通信工程博士研究生 · GPA：3.44/4.0。<br/>与上海人工智能实验室联合培养；导师：戴勃教授。'))
 entry(pick('Tongji University | 2020.09 - 2024.07','同济大学 | 2020.09 - 2024.07'),pick('Bachelor’s degree in Computer Science and Technology · GPA: 4.72/5.0.','计算机科学与技术本科 · GPA：4.72/5.0。'))
 section('Research Experience','科研与实习经历')
 entry(pick('JD Explore Academy | 2026.11 - Present','京东探索研究院 | 2026.11 - 至今'),pick('Research Intern (Tech Genius Team, TGT), Spatial and Embodied Intelligence Lab.','科研实习生（Tech Genius Team，TGT），空间与具身智能实验室。'))
 entry(pick('Shanghai Artificial Intelligence Laboratory | 2023.11 - 2026.11','上海人工智能实验室 | 2023.11 - 2026.11'),pick('Research Intern, 2023.11 - 2026.01; Research Intern (Xingqi Program), 2026.01 - 2026.11.','科研实习生：2023.11 - 2026.01；星启计划科研实习生：2026.01 - 2026.11。'))
 research=[
 ('Agentic Real2Sim2Real','Built Real2Gym to convert demonstrations into editable, physics-validated simulation gyms and distill execution outcomes into reusable manipulation and recovery skills.','智能体驱动的 Real2Sim2Real','构建 Real2Gym，将示范转化为可编辑、经过物理验证的仿真环境，并将执行结果提炼为可复用的操作与恢复技能。'),
 ('Egocentric hand reconstruction','Developed InfiniHand for streaming estimation of MANO parameters, camera trajectories and world-space hand motion. StereoHand combines stereo constraints with geometric foundation models for metric reconstruction.','第一视角手部重建','开发 InfiniHand，流式联合估计 MANO 参数、相机轨迹与世界坐标系手部运动；StereoHand 结合双目约束与几何基础模型，实现真实尺度重建。'),
 ('Streaming scene reconstruction','Developed ARTDECO, PLANING and M3: structured Gaussian representations, loosely coupled triangle-Gaussian geometry, and foundation-model dense matching for online reconstruction and localization.','流式场景重建','开发 ARTDECO、PLANING 与 M3，研究结构化高斯表示、松耦合三角形与高斯几何，以及基础模型稠密匹配，用于在线重建与定位。'),
 ('Relighting and city-scale reconstruction','Developed MV-CoLight for illumination-consistent compositing, Octree-GS for adaptive level-of-detail rendering, and co-developed Horizon-GS for unified aerial-to-ground reconstruction.','重光照与城市级重建','开发 MV-CoLight 实现光照一致的物体合成，开发 Octree-GS 实现自适应细节层次渲染，并参与 Horizon-GS 空地一体重建。')]
 for en,desc,cn,dc in research:add('<b>'+pick(en,cn)+':</b> '+pick(desc,dc))
 section('Selected Projects','代表项目')
 entry('InternW0-Δ',pick('Core member. Contributed egocentric data processing, algorithm design and implementation, and paper writing for a streaming world-space hand reconstruction pipeline trained on 5,000+ hours of data.','核心成员。参与第一视角数据处理、算法设计与实现及论文写作，构建基于 5,000 多小时数据训练的流式世界坐标系手部重建流程。'))
 entry('LandMark',pick('Core member, 2023.11 - 2024.08. Contributed data processing, core algorithms and demos for city-scale 3DGS/NeRF modeling, real-time rendering and interactive editing.','核心成员，2023.11 - 2024.08。参与城市级 3DGS/NeRF 建模的数据处理、核心算法与演示开发，支持实时渲染和交互编辑。'))
 story.append(PageBreak())
 section('Selected Publications','代表论文')
 add(pick('First / equal-first-author papers. * Equal contribution; † Corresponding author.','第一作者或共同第一作者论文。*：共同贡献；†：通讯作者。'),'small')
 keys=['StereoHand:','Real2Gym:','InfiniHand:','GeoVerse:','M³:','MV-CoLight:','Octree-GS:','AquaFlow:','PLANING:','ARTDECO:','HaloGS:','Horizon-GS:']
 selected=[next(p for p in P if p['title'].startswith(k)) for k in keys]
 def pub(p):
  title=html.escape(p['title']);authors=html.escape(p['authors']);url=html.escape(p['url'],quote=True)
  links=' · '.join('<link href="'+html.escape(u,quote=True)+'" color="#214f70">'+html.escape(l)+'</link>' for l,u in p['links'])
  story.append(KeepTogether([para('<link href="'+url+'" color="#214f70"><b>'+title+'</b></link>','body'),para(authors+' · '+html.escape(p['venue']),'small'),para(links,'small'),Spacer(1,7)]))
 for p in selected:pub(p)
 story.append(PageBreak())
 section('Additional Publications','其他论文')
 for p in P:
  if p not in selected and not p['title'].startswith('InternW0'):pub(p)
 section('Research Profile & Technical Skills','研究方向与专业技能')
 add(pick('Python, C++, CUDA, PyTorch, Blender, Unreal Engine, COLMAP.','Python、C++、CUDA、PyTorch、Blender、Unreal Engine、COLMAP。'))
 add(pick('Languages: Mandarin (native), English.','语言：中文（母语）、英语。'))
 out=ROOT/'assets/files'/f'CV_Kerui_Ren_{lang}.pdf'
 def footer(c,d):
  c.setStrokeColor(colors.HexColor('#dce5ed'));c.line(42,37,553,37);c.setFont(f,8);c.setFillColor(GRAY);c.drawString(42,24,'Kerui Ren · '+pick('Updated December 2026','更新于 2026 年 12 月'));c.drawRightString(553,24,str(d.page))
 doc=SimpleDocTemplate(str(out),pagesize=(595.28,841.89),rightMargin=42,leftMargin=42,topMargin=36,bottomMargin=48,title=pick('Kerui Ren - Curriculum Vitae','Kerui Ren - 中文简历'),author='Kerui Ren')
 doc.build(story,onFirstPage=footer,onLaterPages=footer)
 print(out)
