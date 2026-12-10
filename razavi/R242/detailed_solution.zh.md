# 详细步骤 - R242

**思路：** 分别求差模输入和共模输入到同一个单端输出的增益。尾管的输出电阻有限，因此共模输入能改变尾电流，进而改变输出。

### 第 1 步 — 偏置与器件参数

假设各晶体管完全匹配，采用标准 CMOS 衬底接法（NMOS 衬底接地、PMOS 衬底接 $V_{DD}=3\ \mathrm{V}$）。由表 2.1（`TOX = 9e-9 m`，`UO = 350 / 100 cm^2/V/s`）及 $\varepsilon_{ox}=3.9\varepsilon_0$，得 $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.84\times10^{-3}\ \mathrm{F/m^2}$，从而 $\mu_n C_{ox}\approx134.3\approx134\ \mu\mathrm{A/V^2}$、$\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$。每条输入支路流过 $I_D=I_{D5}/2=0.25\ \mathrm{mA}$，各管 $W/L=100$。采用饱和区估算式 $g_m\simeq\sqrt{2\mu C_{ox}(W/L) I_D}$ 和 $r_O\simeq1/(\lambda I_D)$。NMOS 和 PMOS 的 $\mu C_{ox}(W/L)$ 分别为 $13.4$ 和 $3.84\ \mathrm{mA/V^2}$，得到

$$g_{m1}=g_{m2}\simeq2.59\ \mathrm{mS},\quad
g_{m3}=g_{m4}\simeq1.39\ \mathrm{mS},\quad
r_{O1}=r_{O2}\simeq40\ \mathrm{k}\Omega,\quad
r_{O3}=r_{O4}\simeq20\ \mathrm{k}\Omega.$$

尾管的 $r_{O5}\simeq1/[(0.1\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})]=20\ \mathrm{k}\Omega$。

NMOS 的源体电压为 $V_P$。由 $V_{ov1}=\sqrt{2I_D/[\mu_n C_{ox}(W/L)]}\simeq0.193\ \mathrm{V}$ 和计入体效应的阈值关系，得到
$$V_P=1.5\ \mathrm{V}-V_{TH0}-\gamma\left(\sqrt{2|\phi_F|+V_P}-\sqrt{2|\phi_F|}\right)-V_{ov1}.$$
令 $u=\sqrt{2|\phi_F|+V_P}$，方程化为 $u^2+\gamma u=2|\phi_F|+1.5\ \mathrm{V}-V_{TH0}-V_{ov1}+\gamma\sqrt{2|\phi_F|}$。取正根得 $V_P\simeq0.501\ \mathrm{V}$，进而得

$$g_{mb1}=g_{m1}\frac{\gamma}{2\sqrt{2|\phi_F|+V_P}}\simeq(2.59\ \mathrm{mS})(0.190)\simeq0.492\ \mathrm{mS}.$$

### 第 2 步 — 增益估算

对 $v_d=v_1-v_2$，给 $M_1$ 施加 $+v_d/2$，给 $M_2$ 施加 $-v_d/2$。输入支路的电流增量近似为 $+g_{m1}v_d/2$ 和 $-g_{m1}v_d/2$。电流镜把 F 支路增加的电流复制到输出端，形成上拉电流增量，同时 $M_2$ 的下拉电流减小。两项相加得 $A_{DM}=v_o/v_d\simeq g_{m1}(r_{O2}\|r_{O4})\simeq34.5$。

对共模输入 $v_1=v_2=v_{CM}$，匹配线性模型的支路差值方程给出 $v_o=v_F$。在此激励下可合并两条支路。

<!-- diagram: diagram-01.cir -->

估算 $A_{CM}$ 时，忽略合并电路中输入管和负载管的输出电导，保留 $r_{O5}$。尾电流增量 $i$ 满足 $i=2g_{m1}v_{CM}-2(g_{m1}+g_{mb1})v_P$ 和 $v_P=i r_{O5}$。二极管负载给出 $v_o\simeq-i/(2g_{m3})$，因此

$$A_{CM}\simeq-\frac{g_{m1}/g_{m3}}{1+2(g_{m1}+g_{mb1})r_{O5}}\simeq-0.0150.$$

因此 $|A_{DM}/A_{CM}|\simeq2.30\times10^3$，即 $20\log_{10}(\mathrm{CMRR})\simeq67.2\ \mathrm{dB}$。在同一近似中令 $g_{mb1}=0$，得到 $1.93\times10^3$（65.7 dB）。

### 第 3 步 — 保留全部输出电导的核对

令 $g_n=1/r_{O2}$、$g_p=1/r_{O4}$、$g_t=1/r_{O5}$、$g_m=g_{m1}$、$g_{mp}=g_{m3}$，并令 $G=g_m+g_{mb1}+g_n$。对 F 点、输出和 P 点列基尔霍夫电流定律（KCL），得
$$
\begin{aligned}
(g_n+g_{mp}+g_p)v_F-Gv_P&=-g_m v_1,\\
g_{mp}v_F+(g_n+g_p)v_o-Gv_P&=-g_m v_2,\\
-g_n(v_F+v_o)+(2G+g_t)v_P&=g_m(v_1+v_2).
\end{aligned}
$$
前两条支路方程相减给出 $(g_n+g_p)(v_o-v_F)=g_m(v_1-v_2)$。代入第 2 步的两种激励，得到 $A_{DM}\simeq33.91$、$A_{CM}\simeq-0.01440$，故 $\mathrm{CMRR}\simeq2.36\times10^3$（67.4 dB）。在这组方程中令 $g_{mb1}=0$，得到 $1.99\times10^3$（66.0 dB）。

若在直流偏置中保留 $1+\lambda V_{DS}$（PMOS 取 $1+\lambda V_{SD}$），器件参数的数值会改变。采用表 2.1 给出的 PMOS `VTO = -0.8 V`（$|V_{THp}|=0.8\ \mathrm{V}$），由匹配偏置和 $g_m=2I_D/V_{ov}$ 得 $g_{m1}\simeq2.76\ \mathrm{mS}$、$g_{m3}\simeq1.53\ \mathrm{mS}$。在节点方程中使用这些跨导并沿用 $r_O\simeq1/(\lambda I_D)$，计入体效应时约为 $2.77\times10^3$。若在同一偏置下也改用 $r_O=(1+\lambda V_{DS})/(\lambda I_D)$（PMOS 取 $V_{SD}$），则约为 $3.46\times10^3$。这些数值差异源于是否在直流偏置与 $r_O$ 计算中保留 $1+\lambda V_{DS}$（PMOS 为 $1+\lambda V_{SD}$）。
