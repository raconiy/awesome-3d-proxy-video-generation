# PhysCtrl

PhysCtrl: Generative Physics for Controllable and Physics-Grounded Video Generation

同行评审　·　[NeurIPS 2025](https://papers.nips.cc/paper_files/paper/2025/hash/f53fd88a4340063ecd258c0ae9948b40-Abstract-Conference.html) · [论文](https://arxiv.org/pdf/2509.20358) · [作者项目](https://cwchenwang.github.io/physctrl/) · [代码](https://github.com/cwchenwang/physctrl)

Chen Wang、Chuhao Chen、Yiming Huang、Zhiyang Dou、Yuan Liu、Jiatao Gu、Lingjie Liu

## 代理怎样进入视频生成

**三维表示**　单图提升得到的三维对象点与可单独控制的粒子轨迹

**作者实际做的改动**　改变外力及施力位置，或改变弹性体的杨氏模量，重新预测三维运动。

**从几何到像素**　把三维动力学模型生成的轨迹投影到原相机画面，作为预训练轨迹条件视频模型的运动输入。

## 实验与证据

图 1 对照材料参数和施力变化；项目给出耳机受力提起以及管道受力弯曲的例子。

图 1，§4.1–4.2　[原文定位](https://arxiv.org/html/2509.20358v1)

## 训练、推理与局限

**训练与数据**　监督来自 MPM 与刚体求解器。总损失含扩散、速度、物理一致性及地面穿透项，其中连续介质的物理项约束形变梯度更新。视频渲染器与轨迹生成器承担不同训练任务。

**推理与使用**　固定图像、施力和相机，只改材料刚度；先比较点的最大偏移、恢复趋势、接地情况，再看视频是否保住相同趋势。

**局限与诊断**　仿真训练数据限定了可泛化的材料与边界条件。同一材料的采样结果还可能有差异，论文用条件分布建模其中不确定性。

[返回同类论文](../README.zh-CN.md#simulation)
