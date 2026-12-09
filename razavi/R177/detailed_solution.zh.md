# 详细步骤 - R177

**思路：** （1）采用 PMOS 电流源负载时，每个输出只看到输出电阻（output resistance），因此半边电路（half circuit）的增益为 $g_{m1}(r_{O1}\parallel r_{O3})$。（2）最小输入共模电平由 0.4 V 的尾电流源电压余度（headroom）、$M_1$ 的过驱动电压（overdrive voltage）及其受体效应影响的阈值叠加而成。（3）每个输出可以在 $M_1$ 离开饱和的点（下限）与 $M_3$ 离开饱和的点（上限）之间变化。

### 第 1 步 — 小信号参数

由表 2.1（$t_{ox}=9\ \mathrm{nm}$、$\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$、$\mu_p=100\ \mathrm{cm^2/(V\cdot s)}$），得 $C_{ox}=\varepsilon_{ox}/t_{ox}=3.9(8.854\times10^{-12}\ \mathrm{F/m})/(9\times10^{-9}\ \mathrm{m})\approx3.84\ \mathrm{fF/\mu m^2}$，从而 $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$、$\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$。令 $\beta_n=\mu_nC_{ox}(W/L)_1=13.4\ \mathrm{mA/V^2}$、$\beta_p=\mu_pC_{ox}(W/L)_3=(38.4\ \mu\mathrm{A/V^2})(50/1)=1.92\ \mathrm{mA/V^2}$。采用标准 CMOS 衬底接法（NMOS 衬底接地，PMOS 衬底接 $V_{DD}$），直流采用饱和区平方律 $I_D=\beta V_{ov}^2/2$，因此 $V_{ov}=\sqrt{2I_D/\beta}$、$g_m=\sqrt{2\beta I_D}$。小信号模型用 $r_O\approx1/(\lambda I_D)$ 计入沟道长度调制。电流和过驱动电压均取幅值。

静态平衡时，偏置电压 $V_b$ 使每只处于饱和区的 PMOS 电流源负载提供 $I_{SS}/2 = 0.5$ mA，与对应输入支路电流相等。

输入器件（$\beta_n = 13.4\ \mathrm{mA/V^2}$）：

$$
\begin{aligned}
g_{m1} &= \sqrt{2(13.4\ \mathrm{mA/V^2})(0.5\ \mathrm{mA})} = 3.66\ \mathrm{mS},\\
r_{O1} &= \frac{1}{\lambda_nI_D} = \frac{1}{(0.1\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})} = 20\ \mathrm{k}\Omega .
\end{aligned}
$$

PMOS 负载（直接采用表 2.1 的 Level 1 固定参数 $\lambda_p = 0.2\ \mathrm{V^{-1}}$）：

$$r_{O3} = \frac{1}{\lambda_pI_D} = \frac{1}{(0.2\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})} = 10\ \mathrm{k}\Omega .$$

### 第 2 步 — 差分电压增益

令 $v_{in}$ 为两输入端之差。纯差模激励下两支小信号电流反相，公共源节点 $P$ 为交流地，故输入管的源体电压没有小信号变化。设 $X$ 点总的小信号负载电导为 $G_X$，KCL 给出 $G_Xv_X+g_{m1}v_{in}/2=0$。又有 $v_Y=-v_X$，所以 $A_v=(v_X-v_Y)/v_{in}=-g_{m1}/G_X$。本题 $G_X=1/r_{O1}+1/r_{O3}$。

$P$ 处于交流地时，每一半都是共源级（common-source stage）。$M_3$ 的栅极（$V_b$）和源极（$V_{DD}$）都是交流地，因此它只贡献 $r_{O3}$，与 $r_{O1}$ 并联：

$$
\begin{aligned}
|A_v| = \left|\frac{v_X - v_Y}{v_{in}}\right| &= g_{m1}(r_{O1}\parallel r_{O3}),\\
r_{O1}\parallel r_{O3} &= \frac{(20)(10)}{20 + 10}\ \mathrm{k}\Omega = 6.67\ \mathrm{k}\Omega,\\
|A_v| &= (3.66\ \mathrm{mS})(6.67\ \mathrm{k}\Omega) = 24.4 .
\end{aligned}
$$

这大约是采用同样尺寸的二极管连接（diode-connected）负载时增益的十倍，后者的电阻只有 $1/g_{m3}$。若改按 $\lambda_p\propto1/L$ 从 $L=0.5\ \mu\mathrm{m}$ 换算至 $L=1\ \mu\mathrm{m}$（$\lambda_p=0.1\ \mathrm{V^{-1}}$），则 $r_{O3}=20\ \mathrm{k}\Omega$、$r_{O1}\parallel r_{O3}=10\ \mathrm{k}\Omega$，相应增益为 $|A_v|=(3.66\ \mathrm{mS})(10\ \mathrm{k}\Omega)\approx36.6\ \mathrm{V/V}$。

### 第 3 步 — 最小输入共模电平

尾电流源需要 $V_P \ge 0.4$ V，而输入器件的栅极比 $P$ 高出 $V_{GS1} = V_{TH1} + V_{ov1}$：

$$V_{ov1} = \sqrt{\frac{2(0.5\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}} = 0.273\ \mathrm{V}.$$

$M_1$ 的源极比接地的衬底高 0.4 V，因此

$$
V_{TH1}(V_{SB1})=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB1}}-\sqrt{2|\phi_F|}\right),
$$

$$
V_{TH1}(0.4\ \mathrm V)
=0.7\ \mathrm V+(0.45\ \mathrm{V}^{1/2})\left(\sqrt{1.3\ \mathrm V}-\sqrt{0.9\ \mathrm V}\right)
\approx0.786\ \mathrm V.
$$

$$V_{in,CM,min} = V_P+V_{TH1}+V_{ov1} =(0.4+0.273+0.786)\ \mathrm V\approx1.46\ \mathrm V.$$

（不考虑体效应时：1.37 V。）

### 第 4 步 — 输出的饱和范围

用第 3 步的平衡偏置估算输出余量。对 NMOS，$V_{DS1}\ge V_{ov1}$，即 $V_X\ge V_P+V_{ov1}$。将差模输入引起的端电压变化视为小量，得到下限

$$V_{\mathrm{out,min}}\approx V_P+V_{ov1}=0.4\ \mathrm V+0.273\ \mathrm V=0.673\ \mathrm V.$$

对栅压固定的 PMOS，$V_{SD3}=V_{DD}-V_X$，饱和条件是 $V_{SD3}\ge V_{ov3}$。在平衡电流 $I_{D3}=0.5\ \mathrm{mA}$ 下，用第 1 步的平方律求得

$$V_{ov3}=\sqrt{\frac{2I_{D3}}{\beta_p}}
=\sqrt{\frac{2(0.5\ \mathrm{mA})}{1.92\ \mathrm{mA/V^2}}}
=0.722\ \mathrm V.$$

所以 $V_{\mathrm{out,max}}=V_{DD}-V_{ov3}=3.0\ \mathrm V-0.722\ \mathrm V=2.278\ \mathrm V$。另一侧在相同近似下有同一范围。

### 第 5 步 — 最大对称摆幅

单端峰峰值为 $V_{\mathrm{out,max}}-V_{\mathrm{out,min}}\approx1.61\ \mathrm V$。若将输出共模设在两端点的中点 $(V_{\mathrm{out,max}}+V_{\mathrm{out,min}})/2\approx1.48\ \mathrm V$，两个输出可反向趋近上下限。交换两端后差分电压反号，因此差分峰峰值为 $2(V_{\mathrm{out,max}}-V_{\mathrm{out,min}})\approx3.21\ \mathrm V$。

上述数值是平衡偏置下的饱和余量估算。静态输出共模取决于负载偏置及器件输出电导。若需保证输出共模靠近中点，可采用共模反馈，或在给定工作条件下直接设定偏置。若要根据大信号差分输入求实际极限，还需用变化后的栅压、公共源电压和两支电流重新核对饱和及尾电流源余量。

**常见错误：** 使用二极管连接负载的增益公式 $g_{m1}/g_{m3}$。$M_3$、$M_4$ 的栅极接固定偏置 $V_b$，小信号负载由各自的输出电阻给出。

**常见错误：** 把输出上限取为 $V_{DD}$ 或 $V_{DD} - |V_{THP}|$。PMOS 电流源只有在源漏电压超过其过驱动电压（0.72 V）时才保持饱和，因此输出最多只能升到 2.28 V。

**常见错误：** 用 $\mu_nC_{ox}$ 而不是 $\mu_pC_{ox} = 38.4\ \mu\mathrm{A/V^2}$ 计算 PMOS 的过驱动电压。
