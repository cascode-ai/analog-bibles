# 详细步骤 - A060

先求直流工作点以确定两个晶体管的工作区。由于 M2 的栅极不取直流电流，M1 中没有直流电流，工作在非饱和区并等效为小信号电阻；M2 源、漏、衬底均接地，等效为接地 MOS 电容。将两管替换为一级（Level-1 / Meyer）小信号模型后，电路化简为一阶 RC 低通网络，对 $v_{out}$ 列节点方程即可求得传递函数。

### 第 1 步 — 直流工作点与工作区判断

$v_{out}$ 节点上唯一的直流通路负载是 M2 的栅极，不取直流电流（$I_{G2}=0$），因此 M1 的漏极电流 $I_{D1}=0$。M1 栅极接 $V_{G1}=5\ \mathrm{V}$，源极由 $V_{IN}=2\ \mathrm{V}$ 驱动，已强反型导通；对导通的 MOSFET，$I_{D1}=0$ 要求 $V_{DS1}=0$：

$$
V_{OUT}=V_{IN}=2\ \mathrm{V}.
$$

此时 M1 的源极和漏极均为 $2\ \mathrm{V}$、衬底接地，故 $V_{GS1}=5\ \mathrm{V}-2\ \mathrm{V}=3\ \mathrm{V}$，$V_{SB1}=2\ \mathrm{V}$。计入体效应后，M1 的阈值电压为

$$
V_{T1}=V_{T0}+\gamma\Big(\sqrt{2|\phi_F|+V_{SB1}}-\sqrt{2|\phi_F|}\Big)=0.7\ \mathrm{V}+0.4\ \mathrm{V^{1/2}}\big(\sqrt{2.7\ \mathrm{V}}-\sqrt{0.7\ \mathrm{V}}\big)=1.0226\ \mathrm{V}\approx1.023\ \mathrm{V}.
$$

由于 $V_{GS1}-V_{T1}=1.9774\ \mathrm{V}>V_{DS1}=0$，M1 导通并工作在**非饱和区（三极管区/线性区）**的 $V_{DS1}=0$ 边缘。

对于 M2，栅极电压 $V_{G2}=V_{OUT}=2\ \mathrm{V}$，源极、漏极和衬底均接地（$V_{SB2}=0$，$V_{DS2}=0$），因此 $V_{T2}=V_{T0}=0.7\ \mathrm{V}$。因为 $V_{GS2}-V_{T2}=1.3\ \mathrm{V}>V_{DS2}=0$，M2 同样处于强反型**非饱和区**，其导电沟道两端均直接接地。（[图 1] 中标注的 $1\ \mathrm{mV_{rms}}$ 交流激励远小于两管的过驱动电压，满足线性小信号分析条件。）

### 第 2 步 — M1 的小信号电阻

在 Level-1 非饱和区电流模型中，

$$
i_D=K'\frac{W}{L}\left[(v_{GS}-V_T)v_{DS}-\frac{v_{DS}^2}{2}\right].
$$

在直流工作点 $V_{DS1}=0$ 处求偏导，得 M1 的各小信号参数：

$$
g_{m1}=\left.\frac{\partial i_{D1}}{\partial v_{GS1}}\right|_{V_{DS1}=0}=K'\frac{W_1}{L_1}V_{DS1}=0,
$$

$$
g_{mbs1}=\left.\frac{\partial i_{D1}}{\partial v_{BS1}}\right|_{V_{DS1}=0}=-K'\frac{W_1}{L_1}V_{DS1}\frac{\partial V_{T1}}{\partial v_{BS1}}=\eta_1 g_{m1}=0,
$$

其中 $\eta_1=\gamma/\big(2\sqrt{2|\phi_F|+V_{SB1}}\big)$，而漏源电导为

$$
g_{ds1}=\left.\frac{\partial i_{D1}}{\partial v_{DS1}}\right|_{V_{DS1}=0}=K'\frac{W_1}{L_1}\big(V_{GS1}-V_{T1}-V_{DS1}\big).
$$

可见体效应通过抬高直流阈值电压 $V_{T1}$ 来减小过驱动电压 $V_{GS1}-V_{T1}$，而两个小信号跨导 $g_{m1}$ 和 $g_{mbs1}$ 在 $V_{DS1}=0$ 处均为零。因此小信号下 M1 在 $v_{in}$ 与 $v_{out}$ 之间表现为纯电阻：

$$
g_{ds1}=(110\ \mu\mathrm{A/V^2})\left(\frac{2\ \mu\mathrm{m}}{0.8\ \mu\mathrm{m}}\right)(1.9774\ \mathrm{V})=543.78\ \mu\mathrm{S},
\qquad
R_{on1}=\frac{1}{g_{ds1}}=1.8390\ \mathrm{k\Omega}\approx1.84\ \mathrm{k\Omega}.
$$

对于 M2，源极、漏极和衬底均接地，其小信号沟道电导及源/漏结电容均被短接到地，不进入电路。

### 第 3 步 — M1 与 M2 的小信号电容

在标准 Level-1（Meyer）电容模型中，处于非饱和区且取 $L_{eff}=L$ 的 MOSFET，其沟道氧化层电容 $C_{ox}WL$ 均分给源端和漏端；强反型沟道将衬底与栅极屏蔽，本征栅-衬底电容为零，仅保留栅极跨出有源区形成的场氧交叠电容 $\mathrm{CGBO}\cdot L$：

$$
C_{gs}=\frac{1}{2}C_{ox}WL+\mathrm{CGSO}\cdot W,\qquad
C_{gd}=\frac{1}{2}C_{ox}WL+\mathrm{CGDO}\cdot W,\qquad
C_{gb}=\mathrm{CGBO}\cdot L.
$$

**M2 的电容**（$W_2=4\ \mu\mathrm{m}$，$L_2=4\ \mu\mathrm{m}$）：$C_{ox}W_2L_2=(24.7\times10^{-4}\ \mathrm{F/m^2})(4\ \mu\mathrm{m})(4\ \mu\mathrm{m})=39.52\ \mathrm{fF}$，故

$$
C_{gs2}=\frac{39.52\ \mathrm{fF}}{2}+(220\times10^{-12}\ \mathrm{F/m})(4\ \mu\mathrm{m})=19.76\ \mathrm{fF}+0.88\ \mathrm{fF}=20.64\ \mathrm{fF},
$$

$$
C_{gd2}=\frac{39.52\ \mathrm{fF}}{2}+(220\times10^{-12}\ \mathrm{F/m})(4\ \mu\mathrm{m})=20.64\ \mathrm{fF},
$$

$$
C_{gb2}=(700\times10^{-12}\ \mathrm{F/m})(4\ \mu\mathrm{m})=2.80\ \mathrm{fF}.
$$

由于 M2 的源极、漏极和衬底均接地，三项电容全部并联在 $v_{out}$ 与地之间：

$$
C_{g2}=C_{gs2}+C_{gd2}+C_{gb2}=39.52\ \mathrm{fF}+1.76\ \mathrm{fF}+2.80\ \mathrm{fF}=44.08\ \mathrm{fF}.
$$

**M1 的电容**（$W_1=2\ \mu\mathrm{m}$，$L_1=0.8\ \mu\mathrm{m}$）：M1 栅极接 $5\ \mathrm{V}$ 直流电源（交流地），衬底接地。由 $C_{ox}W_1L_1=(24.7\times10^{-4}\ \mathrm{F/m^2})(2\ \mu\mathrm{m})(0.8\ \mu\mathrm{m})=3.952\ \mathrm{fF}$：

- $C_{gd1}=\tfrac{1}{2}C_{ox}W_1L_1+\mathrm{CGDO}\cdot W_1=1.976\ \mathrm{fF}+(220\times10^{-12}\ \mathrm{F/m})(2\ \mu\mathrm{m})=1.976\ \mathrm{fF}+0.44\ \mathrm{fF}=2.416\ \mathrm{fF}$。该电容接在 M1 漏极（$v_{out}$）与栅极（交流地）之间，因此直接与 $C_{g2}$ 并联（可见 $C_{gd1}=2.42\ \mathrm{fF}$ 甚至大于 M2 的源/漏交叠电容之和 $1.76\ \mathrm{fF}$）。
- $C_{gs1}=2.416\ \mathrm{fF}$ 跨接在理想输入电压源 $v_{in}$ 与交流地之间，不影响 $v_{out}(s)/v_{in}(s)$。
- $C_{gb1}=\mathrm{CGBO}\cdot L_1=0.56\ \mathrm{fF}$ 接在 M1 栅极（交流地）与衬底（地）之间，被短接。
- 源/漏结电容 $C_{bs1}$ 与 $C_{bd1}$ 按题意忽略。

将 $v_{out}$ 到交流地的全部小信号电容相加：

$$
C_{tot}=C_{g2}+C_{gd1}=44.08\ \mathrm{fF}+2.416\ \mathrm{fF}=46.496\ \mathrm{fF}\approx46.5\ \mathrm{fF}.
$$

### 第 4 步 — 小信号传递函数与极点频率

化简后的小信号等效电路仅由串联在 $v_{in}$ 与 $v_{out}$ 之间的 $R_{on1}$ 以及接在 $v_{out}$ 与交流地之间的 $C_{tot}$ 组成。由于 $v_{in}$ 与 $v_{out}$ 之间没有直接电容馈通通路，传递函数不存在有限零点。对 $v_{out}$ 列 KCL：

$$
\frac{v_{in}(s)-v_{out}(s)}{R_{on1}}=sC_{tot}v_{out}(s)
\implies
\frac{v_{out}(s)}{v_{in}(s)}=\frac{1}{1+sR_{on1}C_{tot}}=\frac{1}{1+s/\omega_p}.
$$

代入未舍入的中间值（$R_{on1}=1.83896\ \mathrm{k\Omega}$，$C_{tot}=46.496\ \mathrm{fF}$）：

$$
\tau=R_{on1}C_{tot}=85.50\ \mathrm{ps},
\qquad
\omega_p=\frac{1}{R_{on1}C_{tot}}=1.170\times10^{10}\ \mathrm{rad/s}\approx1.17\times10^{10}\ \mathrm{rad/s},
\qquad
f_p=\frac{\omega_p}{2\pi}=1.86\ \mathrm{GHz}.
$$

因此传递函数为

$$
\frac{v_{out}(s)}{v_{in}(s)}=\frac{1}{1+s/(1.17\times10^{10}\ \mathrm{rad/s})},
$$

是一个直流增益为 1 的单极点低通传递函数。

作为对照，下表列出几种常见手算电容近似下的极点频率（均采用 $R_{on1}=1.839\ \mathrm{k\Omega}$）：

| $v_{out}$ 处电容模型 | $C$ (fF) | $\tau = R_{on1}C$ (ps) | $\omega_p$ (rad/s) | $f_p$ (GHz) |
|---|---:|---:|---:|---:|
| 完整一级小信号模型（$C_{g2} + C_{gd1}$） | $46.50$ | $85.5$ | $1.17\times10^{10}$ | $1.86$ |
| 仅计 M2 栅电容（$C_{g2}$，忽略 $C_{gd1}$） | $44.08$ | $81.1$ | $1.23\times10^{10}$ | $1.96$ |
| 仅计 M2 栅氧与源/漏交叠电容（忽略 $C_{gd1}$ 与 $\mathrm{CGBO}$） | $41.28$ | $75.9$ | $1.32\times10^{10}$ | $2.10$ |
| 仅计 M2 栅氧电容（$C_{ox}W_2L_2$） | $39.52$ | $72.7$ | $1.38\times10^{10}$ | $2.19$ |

计入 M1 的 $C_{gd1}$ 会使 $\omega_p$ 相对于仅计 M2 的结果降低 $5.2\%$。在实际版图中，若计入未给出的 M1 漏-衬底结电容 $C_{bd1}$，实际的 $-3\ \mathrm{dB}$ 带宽还会略有下降。
