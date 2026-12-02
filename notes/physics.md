# 物理驱动生成

[论文总表](../README.zh-CN.md#physics) · [学习路线](reading-guide.md)

在成像前指定材料、外力或流体状态。

<a name="phys"></a>

## PhysMotion

*PhysMotion: Physics-Grounded Dynamics From a Single Image*

Xiyang Tan 等 · [3DV 2026](https://doi.org/10.1109/3DV69130.2026.00082) · [PDF](https://arxiv.org/pdf/2411.17189) · [项目](https://supertan0204.github.io/physmotion_website/)

**实验依据**　§4 分开演示弹性、塑性、颗粒与碰撞，并将视频增强和粗模拟对照。单目估计的物性有多解，外观效果不等同于实测材料参数。 [原文](https://arxiv.org/html/2411.17189v1)

**原文定位**　§3.1–3.4、§4；附录实现参数

**输入与代理**　从单图分离前景，LGM 给出粗高斯，再用 MiDaS 深度和颜色优化。这样产生的几何既可渲染，也能接收材料与外力设置。

**条件注入**　用物质点法 MPM 推进连续介质。粒子携带位置、速度、形变梯度等状态，借助网格更新动力学，再带动高斯变化。先有受力后的三维运动，再渲染粗帧。

**训练与数据**　几何优化包含颜色、结构相似度及硬深度约束。视频增强使用预训练 Stable Diffusion、ControlNet，作者报告 LoRA 训练 1,500 步、学习率 1e−6。增强关键帧共享注意力，再传播到其余帧。

**推理与使用**　对同一物体只改材料或外力，依次查看粒子、粗渲染和最终帧。运动方向已在粒子阶段出错时，优先改边界条件或坐标系。

**局限与诊断**　单图估出的体积和材料会影响形变；成片中的反光、次级细节由模型补充。对定量力学问题，保留模拟器轨迹作为检查对象。

<a name="physctrl"></a>

## PhysCtrl

*PhysCtrl: Generative Physics for Controllable and Physics-Grounded Video Generation*

Chen Wang 等 · [NeurIPS 2025](https://papers.nips.cc/paper_files/paper/2025/hash/f53fd88a4340063ecd258c0ae9948b40-Abstract-Conference.html) · [PDF](https://arxiv.org/pdf/2509.20358) · [Code](https://github.com/cwchenwang/physctrl) · [项目](https://cwchenwang.github.io/physctrl/)

**实验依据**　表 1 评视频，表 2 评三维轨迹。§5.2 说明相应消融在包含 16 万个对象的弹性子集训练；不能将这项对照推广为所有材料上的同等精度。 [原文](https://arxiv.org/html/2509.20358v1)

**原文定位**　§4.1–4.2、§5.2；损失消融

**输入与代理**　输入初始 3D 点、施力位置和方向、地面高度、材料类别及适用的材料参数，例如杨氏模量、泊松比。覆盖弹性、橡皮泥、沙和刚体。

**条件注入**　先训练点轨迹扩散模型。空间注意力建模点之间的相互关系，时间注意力建模同一点的运动，输出轨迹偏移。再把预测轨迹投到相机平面，交给预训练视频模型合成 RGB。

**训练与数据**　监督来自 MPM 与刚体求解器。总损失含扩散、速度、物理一致性及地面穿透项，其中连续介质的物理项约束形变梯度更新。视频渲染器与轨迹生成器承担不同训练任务。

**推理与使用**　固定图像、施力和相机，只改材料刚度；先比较点的最大偏移、恢复趋势、接地情况，再看视频是否保住相同趋势。

**局限与诊断**　仿真训练数据限定了可泛化的材料与边界条件。同一材料的采样结果还可能有差异，论文用条件分布建模其中不确定性。

<a name="fluid"></a>

## Fluid Composer

*Fluid Composer: Fluid Detail Composition and Rendering Using Video Diffusion Models*

Duowen Chen 等 · [Computer Graphics Forum 2025](https://doi.org/10.1111/cgf.70300) · [PDF](https://cdwj.github.io/projects/fluid-composer/static/pdfs/composer.pdf) · [项目](https://cdwj.github.io/projects/fluid-composer/index.html)

**实验依据**　作者展示多相流、透明介质和湿泡沫。证据主要是给定同一类粗流动后对不同视觉效果的演示；生成的小气泡无逐粒子的仿真真值。 [原文](https://doi.org/10.1111/cgf.70300)

**原文定位**　正文方法；项目页演示与作者 PDF

**输入与代理**　艺术家指定流体源、边界和布局。轻量流体求解器给出主体流动并维持不可压缩性，再用漫反射、mask 或深度等快速栅格化结果做控制视频。

**条件注入**　使用预训练视频扩散模型（如 VACE），以文字和粗渲染生成泡沫、飞溅、气泡、透明材质及颜色混合。分材料掩码和随运动扭曲的噪声帮助分别控制多种介质。

**训练与数据**　该流程免额外训练，粗模拟负责宏观路径。方法的价值在于把求解尺度与可见细节尺度分开，让渲染器为视频添加昂贵的视觉细节。

**推理与使用**　改变倒水位置，保持提示词与随机种子固定，先看粗流束是否进入容器，再看生成的液面、泡沫与飞溅如何变化。

**局限与诊断**　生成出来的小泡沫未必对应真实模拟粒子。若任务要求体积守恒，应在模拟场中量体积，将视觉增强的稳定性另外评估。
