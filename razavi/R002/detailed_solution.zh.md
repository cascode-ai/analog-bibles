# 详细步骤 - R002

对饱和区电流模型求导，得到小信号参数，再代入给定偏置电流。

### 第 1 步 — 模型与近似

为求常用数值，先假设两个器件均在强反型饱和区。仅凭给定的电流和尺寸比，无法确定工作区和精确的小信号参数。令 $I=|I_D|$、$V_{ov}=|V_{GS}|-|V_{TH}|>0$。包含一阶 CLM 的平方律模型为

$$
F=1+\lambda|V_{DS}|,\quad \beta=\mu C_{ox}(W/L),\quad I=\tfrac12\beta V_{ov}^2F.
$$
$$
V_{ov}=\sqrt{\frac{2I}{\beta F}},\qquad
g_m=\beta V_{ov}F=\sqrt{2\beta I F},\qquad
g_o=\frac{\lambda I}{F},\qquad r_O=\frac{F}{\lambda I}.
$$

固定漏源电压和体偏，对过驱动电压求导得到栅跨导。在固定栅偏和体偏时对漏源电压求导，得到 $g_o=\lambda\beta V_{ov}^2/2=\lambda I/F$。

数值答案采用通常的 $\lambda|V_{DS}|\ll1$ 近似：求 $V_{ov}$ 和 $g_m$ 时忽略 CLM 对直流电流的修正，但保留其一阶导数以得到有限的 $r_O$。题目未给出 $V_{DS}$，因此无法计算修正因子，也无法定量判断此近似的精度。

### 第 2 步 — 代入两种器件参数

取 $W/L=100$、$I=0.5$ mA：

$$
\begin{aligned}
\beta_n&=(134\ \mu\mathrm{A/V^2})(100)=13.4\ \mathrm{mA/V^2},\\
\beta_p&=(38.4\ \mu\mathrm{A/V^2})(100)=3.84\ \mathrm{mA/V^2},\\
g_{m,n}&\approx\sqrt{2(13.4\ \mathrm{mA/V^2})(0.5\ \mathrm{mA})}=3.66\ \mathrm{mS},\\
g_{m,p}&\approx\sqrt{2(3.84\ \mathrm{mA/V^2})(0.5\ \mathrm{mA})}=1.96\ \mathrm{mS},\\
r_{O,n}&\approx\frac{1}{(0.1\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})}=20\ \mathrm{k\Omega},\\
r_{O,p}&\approx\frac{1}{(0.2\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})}=10\ \mathrm{k\Omega},\\
(g_mr_O)_n&\approx(3.66\ \mathrm{mS})(20\ \mathrm{k\Omega})=73.2,\\
(g_mr_O)_p&\approx(1.96\ \mathrm{mS})(10\ \mathrm{k\Omega})=19.6.
\end{aligned}
$$

由 $V_{ov}=2I/g_m$ 得 NMOS、PMOS 的过驱动电压分别为 0.273 V、0.510 V。饱和条件要求 $|V_{DS}|\ge V_{ov}$，表中数值以满足上述近似下限为条件。题目未给漏源电压，无法检验这个假设。由于 $\mathrm S\cdot\Omega=1$，本征增益无量纲。

### 第 3 步 — 本征增益的含义

对源极交流接地、无体效应信号且采用理想电流源负载的共源级，输出端的小信号模型为受控电流源 $g_mv_{in}$ 与 $r_O$ 并联：

![共源级的小信号等效电路：理想电流源负载对交流开路，受控电流源 gm vin 与输出电阻 rO 并联](/q/R002/diagram-01.svg)

在输出节点列 KCL：
$$
g_mv_{in}+\frac{v_{out}}{r_O}=0
\quad\Rightarrow\quad A_v=-g_mr_O.
$$
因此，本征增益幅值为 NMOS：73.2，PMOS：19.6。接入有限电阻负载时，$r_O$ 被 $r_O\parallel R_L$ 替代，共源级增益幅值减小。
