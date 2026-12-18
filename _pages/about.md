---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

I am a third-year PhD candidate jointly supervised by Shanghai Jiao Tong University and Shanghai Artificial Intelligence Laboratory, under the primary guidance of [**Prof. Bo Dai**](https://scholar.google.com/citations?user=KNWTvgEAAAAJ). Currently, I am a TGT intern at the Spatial and Embodied Intelligence Lab, JD Explore Academy. Previously, I was a research intern at the Physical Intelligence Center of Shanghai AI Lab, co-advised by [**Dr. Mulin Yu**](https://mulinyu.github.io/) and [**Dr. Tao Lu**](https://inspirelt.github.io/). Prior to my doctoral studies, I received my Bachelor of Engineering degree from Tongji University.

My research interests lie in embodied AI and agentic real2sim. I have published papers in top-tier conferences and journals across computer vision, graphics, and robotics, including CVPR, NeurIPS, SIGGRAPH, ICLR, RSS, TPAMI, IJCV, and TOG, with my publications accumulating over 1,000 Google Scholar citations.

# 🔥 News
- *2026.09*: &nbsp;🎉 We open-sourced Real2Gym, a unified Real2Sim2Real framework that couples physics-verified environment synthesis with agentic skill accumulation.
- *2026.09*: &nbsp;🎉 Our PLANING on On-the-fly Reconstruction was accepted to NeurIPS 2026.
- *2026.07*: &nbsp;🎉 Our M3 on On-the-fly Reconstruction was accepted to SIGGRAPH Asia 2026.
- *2026.05*: &nbsp;🎉 One paper on Real-to-Sim Neural Simulator was accepted to ICML 2026.
- *2026.04*: &nbsp;🎉 One paper on Physically-based Light Transport was accepted to SIGGRAPH 2026.
- *2026.01*: &nbsp;🎉 Our ARTDECO on On-the-fly Reconstruction was accepted to ICLR 2026.
- *2025.09*: &nbsp;🎉 Our MV-CoLight on Multi-view Object Compositing was accepted to NeurIPS 2025.
- *2025.08*: &nbsp;🎉 One paper on Unposed Novel View Synthesis was accepted to SIGGRAPH Asia 2025 (ACM TOG).
- *2025.06*: &nbsp;🎉 Our SMHDR on Multi-view HDR Reconstruction was accepted to IJCV 2025.
- *2025.05*: &nbsp;🎉 Our Octree-GS on LOD-Structured 3D Gaussians was accepted to TPAMI 2025.
- *2025.04*: &nbsp;🎉 One paper on One-Shot Manipulation was accepted to RSS 2025.
- *2025.02*: &nbsp;🎉 Our Horizon-GS on Aerial-to-Ground Scene Reconstruction was accepted to CVPR 2025.
- *2024.07*: &nbsp;🎓 Graduated from Tongji University.

# 📝 Publications

(†: corresponding author; * :equal contribution)

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">arXiv 2026</div><img src='images/ARISE.png' alt="ARISE action rehearsal and skill tree overview" loading="lazy" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[ARISE: Rehearsing Robot Actions with a Self-Evolving Stage-Structured Skill Tree](https://arxiv.org/abs/2612.24235)

Mu Huang, Yubin Hu†, Liangjun Xing, **Kerui Ren**, Tao Lu, Bo Dai†, Yinghao Xu

<a class="paper-button" href="https://robbyant-research.github.io/ARISE/">Project</a> <a class="paper-button" href="https://github.com/Wrioste/ARISE">Code</a> <a class="paper-button" href="https://arxiv.org/pdf/2612.24235">Paper</a>
- ARISE uses a vision-language model to check and revise robot trajectories before execution. It learns from past failures to refine a skill tree that robots can reuse across tasks.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">arXiv 2026</div><img src='images/LendMeYourHands-teaser.webp' alt="Lend Me Your Hands project teaser" loading="lazy" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Lend Me Your Hands: Exploring Egocentric-Only Pretraining of World Action Models](https://arxiv.org/abs/2612.15069v1)

Kaiwen Song, Tenghui Wang, **Kerui Ren**, Yuping He, Jinkai Cui, Haoyu Guo, Chunhua Shen, Tao Lu, Junting Dong†, Mulin Yu†, Juyong Zhang†

<a class="paper-button" href="https://kevin2000a.github.io/lend_me_your_hands/">Project</a> <a class="paper-button" href="https://github.com/kevin2000A/LendMeYourHands">Code</a> <a class="paper-button" href="https://arxiv.org/pdf/2612.15069v1">Paper</a>
- We study how to pretrain world action models on egocentric human video. With 17.5k hours of egocentric data and no robot data during pretraining, the resulting recipe achieves about 90% of the improvement provided by robot pretraining under a matched training-sample budget.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">arXiv 2026</div><img src='images/StereoHand-teaser.webp' alt="StereoHand teaser" loading="lazy" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[StereoHand: Geometry-Aware Hand Motion Reconstruction from Egocentric Stereo Videos](https://arxiv.org/abs/2611.36203)

**Kerui Ren**, Linning Xu, Tenghui Wang, Weipeng Zhong, Kaiwen Song, Mulin Yu, Tao Lu, Bo Dai

<a class="paper-button" href="https://stereohand.github.io/">Project</a> <a class="paper-button" href="https://github.com/stereohand/StereoHand">Code</a> <a class="paper-button" href="https://arxiv.org/pdf/2611.36203">Paper</a>
- We present StereoHand, a unified framework that combines geometric foundation features and stereo constraints to reconstruct metric world-space hand motion and track camera trajectories.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">arXiv 2026</div><img src='images/Dexify-teaser.png' alt="Dexify teaser" loading="lazy" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Dexify: Dexterous Hand–Object Retargeting Made Easy with a Differentiable World Model](https://arxiv.org/abs/2611.41056)

Tenghui Wang, Kaiwen Song, **Kerui Ren**, Xijie Yang, Xinzhe Wang, Xingyu Miao, Yuanbo Xiangli, Tao Lu, Mulin Yu, Feng Gao

<a class="paper-button" href="https://sanbens.github.io/dexify/">Project</a> <a class="paper-button" href="https://github.com/sanbens/dexify">Code</a> <a class="paper-button" href="https://arxiv.org/pdf/2611.41056">Paper</a>
- We introduce Dexify, a policy trained through a differentiable world model to turn human hand–object interactions into physically feasible dexterous robot-hand trajectories.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">arXiv 2026</div><img src='images/ViDiHand2-teaser.png' alt="ViDiHand2 teaser" loading="lazy" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[ViDiHand2: Unifying Video Diffusion Priors and Hand Geometry for 3D Hand Motion Reconstruction in the Wild](https://arxiv.org/abs/2611.30597v2)

Yuxi Wang, Yufei Liu, Chengkai Jin, Qingyue Chen, Wenqi Ouyang, Tianyi Wei, **Kerui Ren**, Siyuan Huang, Zhiqi Shen, Hongsheng Li, Xingang Pan

<a class="paper-button" href="https://vidihand2.github.io/">Project</a> <a class="paper-button" href="https://github.com/NTUYWANG103/ViDiHand">Code</a> <a class="paper-button" href="https://arxiv.org/pdf/2611.30597v2">Paper</a>
- We present ViDiHand2, combining video diffusion priors with explicit hand geometry for 3D hand motion reconstruction in unconstrained videos.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">arxiv 2026</div><img src='images/Real2Gym.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Real2Gym: Building Gyms from Videos, Bringing Skills to Robots](https://arxiv.org/abs/2609.37089)

**Kerui Ren\***, Yingxiang Xu\*, Kaiwen Song, Lingning Xu, Mu Huang, Bo Dai, Mulin Yu†, Tao Lu†

<a class="paper-button" href="https://real2gym.github.io/">Project</a> <a class="paper-button" href="https://github.com/real2gym/Real2Gym">Real2Sim Code</a> <a class="paper-button" href="https://github.com/real2gym/R2G_Agent">Agent Code</a> <a class="paper-button" href="https://arxiv.org/pdf/2609.37089">Paper</a>
- We introduce Real2Gym, an agentic Real2Sim2Real framework that turns human and robot demonstrations into interactive simulation gyms and brings skills acquired in simulation to physical robots.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">arxiv 2026</div><img src='images/InfiniHand.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[InfiniHand: Streaming World-Space Hand Motion Estimation from Egocentric Video](https://arxiv.org/abs/2609.35743)

**Kerui Ren**, Kaiwen Song, Weiguang Zhao, Yuxi Wang, Yufei Liu, Bo Dai, Haoyu Guo, Chunhua Shen, Mulin Yu†, Tao Lu†, Junting Dong

<a class="paper-button" href="https://infinihand.github.io/">Project</a> <a class="paper-button" href="https://github.com/infinihand/InfiniHand">Code</a> <a class="paper-button" href="https://arxiv.org/pdf/2609.35743">Paper</a>
- we present InfiniHand, an end-to-end streaming feed-forward framework that jointly estimates MANO parameters, camera trajectories, and hand locations directly from uncalibrated egocentric video.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">technical report</div><img src='images/InternW0.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[InternW0-Δ: A World Action Model Bridging Predictive Dynamics and Actions with 20K+ Hours of Open Data](https://arxiv.org/abs/2609.31394)

Physical Intelligence Team

<a class="paper-button" href="https://internrobotics.github.io/InternW0-Delta/">Project</a> <a class="paper-button" href="https://github.com/InternRobotics/InternW0-Delta">Code</a>
<a class="paper-button" href="https://arxiv.org/pdf/2609.31394">Paper</a>
- We introduce InternW0-Δ, a unified WAM pretrained on a heterogeneous corpus that outperforms prior methods across simulation benchmarks and real-robot platforms.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICLR 2027</div><img src='images/GeoVerse.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[GeoVerse: World-Consistent Novel View Synthesis in Geometric Latent Space](https://arxiv.org/abs/2609.35734)

**Kerui Ren**, Tao Lu, Linning Xu, Changjian Jiang, Mu Huang, Chunhua Shen, Mulin Yu†, Bo Dai†

<a class="paper-button" href="https://geoverse-nvs.github.io/">Project</a>  <a class="paper-button" href="https://github.com/geoverse-nvs/GeoVerse">Code</a> <a class="paper-button" href="https://arxiv.org/pdf/2609.35734">Paper</a>
- We propose GeoVerse, a framework that synthesizes world-consistent novel views by performing generation within the geometric latent space of a pretrained 3D foundation model and injecting appearance priors from a video generative model.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">arxiv 2026</div><img src='images/Mirage.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[MIRAGE: Metric Inference and Reliability-Aware Gaussian Estimation from Feed-Forward Vision](https://arxiv.org/abs/2610.12568)

Xinzhe Wang, Changjian Jiang, Kaiwen Song, Xudong Li, **Kerui Ren**, Ran Yi, Lizhuang Ma, Chunhua Shen, Linning Xu, Tao Lu, Mulin Yu†

<a class="paper-button" href="https://hiroxzwang.github.io/publications/mirage/">Project</a> <a class="paper-button" href="https://arxiv.org/pdf/2610.12568">Paper</a>
- We propose MIRAGE, which anchors feed-forward visual geometry to LiDAR--IMU metric motion and regulates online pose corrections according to correspondence support and cross-modal agreement, jointly enabling accurate metric pose estimation and high-fidelity Gaussian reconstruction.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">arxiv 2026</div><img src='images/AquFlow.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[AquaFlow: A Monocular Gaussian Splatting SLAM for Underwater Streaming Reconstruction](https://arxiv.org/abs/2608.22906)

Yingxiang Xu\*, **Kerui Ren\***, Wenqi Guo, Changjian Jiang, Tao Lu, Linning Xu, Mulin Yu†

<a class="paper-button" href="https://arxiv.org/pdf/2608.22906">Paper</a>
- AquaFlow is a monocular Gaussian Splatting SLAM framework powered by foundation and optical models for high-fidelity underwater reconstruction.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">SIGGRAPH Asia 2026</div><img src='images/M3.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[M³: Dense Matching Meets Multi-View Foundation Models for Monocular Gaussian Splatting SLAM](https://arxiv.org/abs/2603.16844)

**Kerui Ren**, Guanghao Li, Changjian Jiang, Yingxiang Xu, Tao Lu, Linning Xu, Junting Dong, Jiangmiao Pang, Mulin Yu†, Bo Dai†

<a class="paper-button" href="https://city-super.github.io/M3/">Project</a> <a class="paper-button" href="https://github.com/InternRobotics/M3">Code</a> <a class="paper-button" href="https://arxiv.org/pdf/2603.16844">Paper</a>
- M³ is a Monocular Gaussian Splatting SLAM with a Multi-view foundation model for dense Matching.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICML 2026</div><img src='images/SoMA.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[SoMA: A Real-to-Sim Neural Simulator for Robotic Soft-body Manipulation](https://arxiv.org/abs/2602.02402)

Mu Huang, Hui Wang, **Kerui Ren**, Linning Xu, Yunsong Zhou, Mulin Yu, Bo Dai, Jiangmiao Pang

<a class="paper-button" href="https://city-super.github.io/SoMA/">Project</a> <a class="paper-button" href="https://github.com/Wrioste/SoMA">Code</a> <a class="paper-button" href="https://arxiv.org/pdf/2602.02402">Paper</a>
- SoMA is a Gaussian splat neural simulator that models deformable object dynamics from real-world robot manipulation, enabling action-conditioned, stable long-horizon simulation with high-fidelity, multi-view–consistent rendering.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">SIGGRAPH 2026</div><img src='images/EAGPT.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[EAG-PT: Emission-Aware Gaussians and Path Tracing for Indoor Scene Reconstruction and Editing](https://arxiv.org/abs/2601.23065)

Xijie Yang, Mulin Yu, Changjian Jiang, **Kerui Ren**, Tao Lu, Jiangmiao Pang, Dahua Lin, Bo Dai, Linning Xu

<a class="paper-button" href="https://arxiv.org/pdf/2601.23065">Paper</a>
- Emission-Aware Gaussians and Path Tracing (EAG-PT), aiming for physically based light transport with a unified 2D Gaussian representation.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">NeurIPS 2026</div><img src='images/PLANING.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[PLANING: A Loosely Coupled Triangle-Gaussian Framework for Streaming 3D Reconstruction](https://arxiv.org/abs/2601.22046)

Changjian Jiang\*, **Kerui Ren\***, Xudong Li, Kaiwen Song, Guanghao Li, Linning Xu, Tao Lu, Junting Dong, Yu Zhang†, Bo Dai, Mulin Yu†

<a class="paper-button" href="https://city-super.github.io/PLANING/">Project</a> <a class="paper-button" href="https://github.com/InternRobotics/PLANING">Code</a> <a class="paper-button" href="https://arxiv.org/pdf/2601.22046">Paper</a>
- PLANING introduces a loosely coupled triangle-Gaussian representation and a monocular streaming framework that jointly achieves accurate geometry, high-fidelity rendering, and efficient planar abstraction for embodied AI applications.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICLR 2026</div><img src='images/ARTDECO.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[ARTDECO: Towards Efficient and High-Fidelity On-the-Fly 3D Reconstruction with Structured Scene Representation](https://arxiv.org/abs/2510.08551)

Guanghao Li\*, **Kerui Ren\***, Linning Xu, Zhewen Zheng, Changjian Jiang, Xin Gao, Bo Dai, Jian Pu†, Mulin Yu†, Jiangmiao Pang

<a class="paper-button" href="https://city-super.github.io/artdeco/">Project</a> <a class="paper-button" href="https://github.com/InternRobotics/ARTDECO">Code</a> <a class="paper-button" href="https://arxiv.org/pdf/2510.08551">Paper</a>
- ARTDECO unifies 3D foundation priors with structured scene representations, enabling robust and generalizable 3D reconstruction of diverse real-world scenes using only monocular video.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">SIGGRAPH Asia 2025 (ACM TOG)</div><img src='images/AnySplat.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[AnySplat: Feed-forward 3D Gaussian Splatting from Unconstrained Views](https://arxiv.org/abs/2505.23716)

Lihan Jiang\*, Yucheng Mao\*, Linning Xu, Tao Lu, **Kerui Ren**, Yichen Jin, Xudong Xu, Mulin Yu, Jiangmiao Pang, Feng Zhao†, Dahua Lin, Bo Dai†

<a class="paper-button" href="https://city-super.github.io/anysplat/">Project</a> <a class="paper-button" href="https://github.com/OpenRobotLab/AnySplat">Code</a> <a class="paper-button" href="https://arxiv.org/pdf/2505.23716">Paper</a>
- We introduce AnySplat, a feed‑forward network for novel‑view synthesis from uncalibrated image collections in both sparse‑ and dense‑view scenarios.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">NeurIPS 2025</div><img src='images/MVCoLight.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[MV-CoLight: Efficient Object Compositing with Consistent Lighting and Shadow Generation](https://arxiv.org/abs/2505.21483)

**Kerui Ren**, Jiayang Bai, Linning Xu, Lihan Jiang, Jiangmiao Pang, Mulin Yu†, Bo Dai†

<a class="paper-button" href="https://city-super.github.io/mvcolight/">Project</a> <a class="paper-button" href="https://arxiv.org/pdf/2505.21483">Paper</a>
- We introduce MV-CoLight, a two-stage framework for illumination-consistent object compositing in both 2D images and 3D scenes.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ISPRS 2026</div><img src='images/HaloGS.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[HaloGS: Loose Coupling of Compact Geometry and Gaussian Splats for 3D Scenes](https://arxiv.org/abs/2505.20267)

Changjian Jiang*, **Kerui Ren\***, Linning Xu, Jiong Chen, Jiangmiao Pang, Yu Zhang, Bo Dai, Mulin Yu†

<a class="paper-button" href="https://city-super.github.io/halogs/">Project</a> <a class="paper-button" href="https://arxiv.org/pdf/2505.20267">Paper</a>
- We introduce HaloGS, a dual-representation that loosely couples triangles for geometry with Gaussians for appearance, enabling high-fidelity rendering with compact geometry.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">RSS 2025</div><img src='images/RoboSplat.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Novel Demonstration Generation with Gaussian Splatting Enables Robust One-Shot Manipulation](https://www.roboticsproceedings.org/rss21/p146.pdf)

Sizhe Yang*, Wenye Yu*, Jia Zeng, Jun Lv, **Kerui Ren**, Cewu Lu, Dahua Lin, Jiangmiao Pang†

<a class="paper-button" href="https://yangsizhe.github.io/robosplat/">Project</a> <a class="paper-button" href="https://github.com/OpenRobotLab/RoboSplat">Code</a> <a class="paper-button" href="https://www.roboticsproceedings.org/rss21/p146.pdf">Paper</a>
- We introduce RoboSplat, a framework that leverages 3D Gaussian Splatting (3DGS) to generate novel demonstrations for RGB-based policy learning.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">CVPR 2025</div><img src='images/HorizonGS.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Horizon-GS: Unified 3D Gaussian Splatting for Large-Scale Aerial-to-Ground Scenes](https://openaccess.thecvf.com/content/CVPR2025/html/Jiang_Horizon-GS_Unified_3D_Gaussian_Splatting_for_Large-Scale_Aerial-to-Ground_Scenes_CVPR_2025_paper.html)

Lihan Jiang*, **Kerui Ren\***, Mulin Yu, Linning Xu, Junting Dong, Tao Lu, Feng Zhao, Dahua Lin, Bo Dai†

<a class="paper-button" href="https://city-super.github.io/horizon-gs/">Project</a> <a class="paper-button" href="https://github.com/OpenRobotLab/HorizonGS">Code</a> <a class="paper-button" href="https://openaccess.thecvf.com/content/CVPR2025/papers/Jiang_Horizon-GS_Unified_3D_Gaussian_Splatting_for_Large-Scale_Aerial-to-Ground_Scenes_CVPR_2025_paper.pdf">Paper</a>
- We introduce Horizon-GS, tackles the unified reconstruction and rendering for aerial and street views with a new training strategy, overcoming viewpoint discrepancies to generate high-fidelity scenes.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">arxiv 2025</div><img src='images/BootStrap.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Bootstrap-GS: Self-Supervised Augmentation for High-Fidelity Gaussian Splatting](https://arxiv.org/abs/2404.18669)

Yifei Gao*, **Kerui Ren\***, Jie Ou, Lei Wang, Jiaji Wu, Jun Cheng

<a class="paper-button" href="https://github.com/yileijin/Bootstrap-GS">Code</a> <a class="paper-button" href="https://arxiv.org/pdf/2404.18669">Paper</a>
- We introduce a bootstrapping framework that generates pseudo-ground truth data from novel viewpoints compatible with the original training set and feeds it back into training, which reduces artifacts, improves metrics, and is adaptable to other Gaussian-based methods.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">TPAMI 2025</div><img src='images/OctreeGS.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Octree-GS: Towards Consistent Real-time Rendering with LOD-Structured 3D Gaussians](https://ieeexplore.ieee.org/document/10993308)

**Kerui Ren\***, Lihan Jiang*, Tao Lu, Mulin Yu, Linning Xu, Zhangkai Ni, Bo Dai†

<a class="paper-button" href="https://city-super.github.io/octree-gs/">Project</a> <a class="paper-button" href="https://github.com/city-super/Octree-GS">Code</a> <a class="paper-button" href="https://arxiv.org/pdf/2403.17898">Paper</a>
- We introduce Octree-GS, featuring an LOD-structured 3D Gaussian approach supporting level-of-detail decomposition for scene representation that contributes to the final rendering results.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">IJCV 2025</div><img src='images/SMHDR.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Semantic Masking with Curriculum Learning for Robust HDR Image Reconstruction](https://link.springer.com/article/10.1007/s11263-025-02504-5?utm_source=rct_congratemailt)

Zhangkai Ni, Yang Zhang, **Kerui Ren**, Wenhan Yang†, Hanli Wang†, Sam Kwong

<a class="paper-button" href="https://github.com/eezkni/SMHDR">Code</a>
- We propose a novel SAM-guided MIM for HDR reconstruction (SMHDR). The combination of curriculum learning strategy and masked image modeling bridges the gap between pixel fitting and semantic understanding, which successfully turns the knowledge of SAM into the intrinsic understanding of the quality issues of HDR images.
</div>
</div>

# 💻 Internships

<div class="experience-list">
<article class="experience-card"><div class="institution-mark institution-jd"><img src="/images/institutions/jd.png" alt="JD.com logo" loading="lazy"></div><div class="experience-body"><div class="experience-top"><h3><span data-en="JD Explore Academy" data-zh="京东探索研究院">JD Explore Academy</span></h3><span class="experience-role"><span data-en="Research Intern · Tech Genius Team (TGT)" data-zh="科研实习生 · Tech Genius Team（TGT）">Research Intern · Tech Genius Team (TGT)</span></span></div><p class="experience-detail"><span data-en="Spatial and Embodied Intelligence Lab" data-zh="空间与具身智能实验室">Spatial and Embodied Intelligence Lab</span></p><span class="experience-date"><i class="fas fa-calendar-alt" aria-hidden="true"></i> <span data-en="2026.11 - Present" data-zh="2026.11 - 至今">2026.11 - Present</span></span></div></article>
<article class="experience-card"><div class="institution-mark institution-ai"><img src="/images/institutions/shlab.jpeg" alt="Shanghai Artificial Intelligence Laboratory logo" loading="lazy"></div><div class="experience-body"><div class="experience-top"><h3><span data-en="Shanghai Artificial Intelligence Laboratory" data-zh="上海人工智能实验室">Shanghai Artificial Intelligence Laboratory</span></h3><span class="experience-role"><span data-en="Research Intern · Xingqi Program" data-zh="科研实习生 · 星启计划">Research Intern · Xingqi Program</span></span></div><p class="experience-detail"><span data-en="Shanghai, China" data-zh="中国 · 上海">Shanghai, China</span></p><span class="experience-date"><i class="fas fa-calendar-alt" aria-hidden="true"></i> <span data-en="2026.01 - 2026.11" data-zh="2026.01 - 2026.11">2026.01 - 2026.11</span></span></div></article>
<article class="experience-card"><div class="institution-mark institution-ai"><img src="/images/institutions/shlab.jpeg" alt="Shanghai Artificial Intelligence Laboratory logo" loading="lazy"></div><div class="experience-body"><div class="experience-top"><h3><span data-en="Shanghai Artificial Intelligence Laboratory" data-zh="上海人工智能实验室">Shanghai Artificial Intelligence Laboratory</span></h3><span class="experience-role"><span data-en="Research Intern" data-zh="科研实习生">Research Intern</span></span></div><p class="experience-detail"><span data-en="Shanghai, China" data-zh="中国 · 上海">Shanghai, China</span></p><span class="experience-date"><i class="fas fa-calendar-alt" aria-hidden="true"></i> <span data-en="2023.11 - 2026.01" data-zh="2023.11 - 2026.01">2023.11 - 2026.01</span></span></div></article>
</div>

# 📖 Educations

<div class="experience-list">
<article class="experience-card"><div class="institution-mark institution-sjtu"><img src="/images/institutions/sjtu.png" alt="Shanghai Jiao Tong University logo" loading="lazy"></div><div class="experience-body"><div class="experience-top"><h3><span data-en="Shanghai Jiao Tong University" data-zh="上海交通大学">Shanghai Jiao Tong University</span></h3><span class="experience-role"><span data-en="Ph.D." data-zh="博士研究生">Ph.D.</span></span></div><p class="experience-detail"><span data-en="Information and Communication Engineering" data-zh="信息与通信工程">Information and Communication Engineering</span></p><span class="experience-date"><i class="fas fa-calendar-alt" aria-hidden="true"></i> <span data-en="2024.09 - Present" data-zh="2024.09 - 至今">2024.09 - Present</span></span></div></article>
<article class="experience-card"><div class="institution-mark institution-tju"><img src="/images/institutions/tongji.png" alt="Tongji University logo" loading="lazy"></div><div class="experience-body"><div class="experience-top"><h3><span data-en="Tongji University" data-zh="同济大学">Tongji University</span></h3><span class="experience-role"><span data-en="Bachelor’s Degree" data-zh="本科">Bachelor’s Degree</span></span></div><p class="experience-detail"><span data-en="Computer Science and Technology" data-zh="计算机科学与技术">Computer Science and Technology</span></p><span class="experience-date"><i class="fas fa-calendar-alt" aria-hidden="true"></i> <span data-en="2020.09 - 2024.07" data-zh="2020.09 - 2024.07">2020.09 - 2024.07</span></span></div></article>
</div>
