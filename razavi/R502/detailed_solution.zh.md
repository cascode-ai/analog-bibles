# 详细步骤 - R502

**思路。** 密勒补偿（Miller compensation）电容只有在满足以下三个条件时才有效：跨接在**反相**增益级两端（从而产生正的密勒倍增并提供负反馈）；倍增后的电容落在**阻抗最高**的节点上（从而用小电容建立低频主极点并实现极点分裂）；其自身的前馈（feedforward）通路（即右半平面零点）不会在高频留下不稳定的残余环路。下面逐一对照这三条条件检验跨接在 $M_1$、$M_2$、$M_3$ 上的接法。

### 第 1 步 — 环路极性、节点阻抗与小信号参数

记输入节点（$M_1$ 栅极、$M_3$ 漏极）为 $A$，$M_1$ 漏极（$M_2$ 栅极）为 $B$，输出节点为 $Y$（$V_{\mathrm{out}}$）。

- **前向通路 $A \to Y$。** NMOS 共源级 $M_1$ 与 PMOS 共源级 $M_2$ 串联构成两个反相级，电压增益 $A = +(g_{m1}r_{O1})(g_{m2}r_{O2})$，为**同相**。
- **反馈通路 $Y \to A$。** NMOS 管 $M_3$ 从节点 $A$ 抽取电流 $g_{m3}V_Y$（反相跨导），整个环路共经历三次反相，因此在直流下为**负反馈**。
- **节点电阻**（电流源 $I_1$–$I_3$ 为理想）：$R_A = r_{O3}$，$R_B = r_{O1}$，$R_Y = r_{O2}$。

题干未给出工艺参数；定性结论仅取决于电路拓扑与偏置大小关系（$I_3 \ll I_1, I_2 \implies R_A \gg R_B, R_Y$）。为进行定量验证，采用配套的 $0.5\ \mu\mathrm{m}$ CMOS 参数（$\mu_nC_{ox} = 134\ \mu\mathrm{A/V^2}$，$\mu_pC_{ox} = 38.4\ \mu\mathrm{A/V^2}$，$\lambda_n = 0.1\ \mathrm{V^{-1}}$，$\lambda_p = 0.2\ \mathrm{V^{-1}}$），代入平方律饱和区模型 $g_m = \sqrt{2\mu C_{ox}(W/L)I_D}$、$r_O = 1/(\lambda I_D)$ 得：

$$
\begin{aligned}
g_{m1} &= 5.18\ \mathrm{mS}, & r_{O1} &= 10\ \mathrm{k}\Omega, & g_{m1}r_{O1} &= 51.8 \approx 52,\\
g_{m2} &= 2.77\ \mathrm{mS}, & r_{O2} &= 5\ \mathrm{k}\Omega, & g_{m2}r_{O2} &= 13.9 \approx 14,\\
g_{m3} &= 0.164\ \mathrm{mS}, & r_{O3} &= 1\ \mathrm{M}\Omega, & g_{m3}r_{O3} &= 164 .
\end{aligned}
$$

用未舍入的中间值计算，前向增益 $A = (g_{m1}r_{O1})(g_{m2}r_{O2}) \approx +717$（$\approx +720$），直流环路增益 $T_0 = A\,g_{m3}r_{O3} \approx 1.17\times 10^5$（$\approx 1.2\times 10^5$）。电阻达 $1\ \mathrm{M}\Omega$ 的节点 $A$ 远高于其他节点的阻抗。

下文的极点数值验算采用配套的栅电容模型（$C_{ox} = 3.84\ \mathrm{fF/\mu m^2}$，有效沟道长度 $L = 0.5\ \mu\mathrm{m}$，交叠电容 NMOS 为 $C_{ov,n} = 0.4\ \mathrm{fF/\mu m}$、PMOS 为 $C_{ov,p} = 0.3\ \mathrm{fF/\mu m}$，忽略结电容；$C_{GS} = \tfrac{2}{3}WLC_{ox} + WC_{ov}$，$C_{GD} = WC_{ov}$）：

$$C_{GS1} = 84\ \mathrm{fF},\quad C_{GD1} = 20\ \mathrm{fF},\quad C_{GS2} = 79\ \mathrm{fF},\quad C_{GD2} = 15\ \mathrm{fF},\quad C_{GS3} = 8.4\ \mathrm{fF},\quad C_{GD3} = 2.0\ \mathrm{fF},$$

并取无外接负载电容（$C_L = 0$；若像配套习题那样加上 $C_L = 0.5\ \mathrm{pF}$，所有稳定性结论完全不变）。

### 第 2 步 — 为什么 $M_1$ 的栅漏之间是正确位置

- **在最高阻抗节点发生密勒倍增。** $C_C$ 跨接在反相增益 $-g_{m1}r_{O1} \approx -52$ 两端，折算到节点 $A$ 为 $(1 + g_{m1}r_{O1})C_C \approx 53\,C_C$ 并与 $r_{O3} = 1\ \mathrm{M}\Omega$ 并联，因此远小于 $1\ \mathrm{pF}$ 的电容即可将主极点设在几十 $\mathrm{krad/s}$。
- **极点分裂。** 高频时 $C_C$ 将 $M_1$ 的栅漏短接，使 $M_1$ 表现为二极管连接（$1/g_{m1} \approx 193\ \Omega$）。节点 $B$ 变为低阻节点，其极点推至很高频率，剩下的输出极点 $Y$ 即可置于增益交点之上。
- **前馈无害。** 在零点 $\omega_{z1} = g_{m1}/C_C$ 以上，$M_1$ 近似二极管连接，经 $M_2$ 和 $M_3$ 的残余两次反相环路的正反馈增益仅为

$$g_{m2}r_{O2}\cdot\frac{g_{m3}}{g_{m1}} \approx 13.9\times\frac{0.164}{5.18} \approx 0.44 < 1$$

（计入 $r_{O1}\parallel r_{O3}$ 时为 $0.43$），因此不会振荡。等价地，在闭环节点特征多项式 $\det(\mathbf{G} + s\mathbf{C}) = 0$ 中，$C_C$ 向 $s^1$ 项贡献正系数 $C_C(g_{m1}g_{o2} - g_{m2}g_{m3} + g_{o1}g_{o2} + g_{o2}g_{o3}) > 0$，只要 $C_C \gtrsim 0.2\ \mathrm{pF}$ 即可稳定环路。

### 第 3 步 — 电容跨接在 $M_2$ 上（从 $B$ 到 $Y$）

**(a) 在低阻节点上的密勒效应很弱。** $C_C$ 只被倍增 $1 + g_{m2}r_{O2} \approx 15$ 倍，且落在节点 $B$ 上，而 $B$ 的电阻 $r_{O1} = 10\ \mathrm{k}\Omega$ 比节点 $A$ 低 $100\times$。要得到相同的主极点，所需电容约比跨接在 $M_1$ 上大 $\frac{r_{O3}(1+g_{m1}r_{O1})}{r_{O1}(1+g_{m2}r_{O2})} \approx 360\times$。

**(b) 输入节点的极点未被分裂出去。** 由于 $C_C$ 未接入节点 $A$，$A$ 处固有等效电容为 $C_{A,\mathrm{eff}} \approx C_{GS1} + C_{GD1}(1 + g_{m1}r_{O1}) \approx 1.14\ \mathrm{pF}$，对应开环极点

$$\omega_A \approx \frac{1}{r_{O3}C_{A,\mathrm{eff}}} \approx 8.8\times 10^5\ \mathrm{rad/s} \approx 9\times 10^5\ \mathrm{rad/s}.$$

对中小 $C_C$，该极点几乎停留在 $9\times 10^5\ \mathrm{rad/s}$；即使 $C_C$ 极大（使 $M_2$ 在 $\omega_z$ 以上呈二极管连接、$M_1$ 增益降至 $g_{m1}/g_{m2} \approx 1.9$），$r_{O3} = 1\ \mathrm{M}\Omega$ 仍负载着 $C_{GS1} + C_{GD1}(1 + g_{m1}/g_{m2}) \approx 140\ \mathrm{fF}$，该极点也仅上移至 $\approx 7.2\times 10^6\ \mathrm{rad/s}$，仍远低于增益交点。环路因此始终保留**两个**低频极点（$A$ 和 $B$）。

**(c) 位置极差的右半平面零点。** 经 $C_C$ 的前馈电流在 RHP 零点 $\omega_z = g_{m2}/C_C$ 处抵消 $M_2$ 的漏极电流。将其与密勒极点 $\omega_B \approx 1/(r_{O1}\,g_{m2}r_{O2}\,C_C)$ 相比得

$$\frac{\omega_z}{\omega_B} = g_{m2}r_{O1}\cdot g_{m2}r_{O2} \approx 27.7\times 13.9 \approx 384$$

（若采用完整开路时间常数 $C_C[r_{O1}(1+g_{m2}r_{O2}) + r_{O2}]$ 则约为 $426$），该比值与 $C_C$ 无关。即便把 $C_C$ 取到足够大，试图将 $\omega_B$ 压到远低于 $\omega_A$ 以实现单极点滚降，从 $\omega_B$ 到 $\omega_z$ 环路增益也只衰减约 $384\times$，在 $\omega_z$ 处的渐近增益仍约 $T_0/384 \approx 306 \gg 1$，零点远低于增益交点。（反之，若 $C_C$ 较小使 $\omega_z$ 保持在高频，则 $\omega_B$ 并未降到 $\omega_A$ 以下，两个低频极点在到达交点前早已使相位越过 $-180^\circ$。）

**(d) 在零点以上，环路变为正反馈。** 当 $\omega > g_{m2}/C_C$ 时，$C_C$ 将 $M_2$ 栅漏短接，使其表现为二极管（$\approx 1/g_{m2}$），节点 $B$ 与 $Y$ 同步变化。剩下的环路 $Y \to M_3 \to A \to M_1 \to B = Y$ 只有**两次**反相（$M_3$ 与 $M_1$），即**正反馈**，其增益为

$$g_{m3}r_{O3}\cdot\frac{g_{m1}}{g_{m2}} \approx 164\times\frac{5.18}{2.77} \approx 306 \gg 1$$

（计入与 $1/g_{m2}$ 并联的 $r_{O1}\parallel r_{O2}$ 时约为 $276$）。等价地，在 $\det(\mathbf{G} + s\mathbf{C}) = 0$ 中，$C_C$ 向 $s^1$ 项贡献*负*系数 $C_C(g_{m2}g_{o3} - g_{m1}g_{m3} + g_{o1}g_{o3} + g_{o2}g_{o3}) < 0$，违背劳斯–赫尔维茨（Routh–Hurwitz）稳定判据。因此**没有任何** $C_C$ 值能使该接法稳定。对闭环特征值的数值验证表明，在 $1\ \mathrm{pF}$ 到 $1\ \mu\mathrm{F}$ 的每个 $C_C$ 下都存在 RHP 极点（对较大 $C_C$ 出现两个实 RHP 极点：一个在 $g_{m2}/C_C$ 附近，另一个在 $C_L = 0$ 时位于 $1.8\times 10^9\ \mathrm{rad/s}$ 附近，在 $C_L = 0.5\ \mathrm{pF}$ 时位于 $1.6\times 10^9\ \mathrm{rad/s}$ 附近）。

### 第 4 步 — 电容跨接在 $M_3$ 上（从 $Y$ 到 $A$）

此时 $C_C$ 绕过前向通路 $A \to M_1 \to M_2 \to Y$ 将输出 $Y$ 连回 $A$，而该前向通路为**同相**，增益 $A = (g_{m1}r_{O1})(g_{m2}r_{O2}) \approx +717$（$\approx +720$）。

**(a) 负密勒电容。** 从节点 $A$ 看跨接在同相前向放大器两端的 $C_C$，其等效密勒电容为 $(1 - A)C_C \approx -716\,C_C$（按未舍入的 $A \approx 717$ 计算），为**负**电容。它不仅无法形成低频主极点，只要 $C_C \gtrsim 1.6\ \mathrm{fF}$ 就会彻底盖过 $A$ 处约 $1.1\ \mathrm{pF}$ 的实际电容，使节点 $A$ 的净等效电容变为负值，直接把开环前向通路的节点 $A$ 极点推入右半平面。

**(b) 高频正反馈（RHP 零点与 $M_3$ 短接为二极管）。** 令 $V_A = 0$，从输出 $Y$ 返回并注入节点 $A$ 的短路反馈电流为

$$I_{fb}\big|_{V_A=0} = -g_{m3}V_Y + sC_CV_Y = -(g_{m3} - sC_C)V_Y$$

（一般情形下为 $I_{fb} = -g_{m3}V_Y + sC_C(V_Y - V_A)$）。当 $V_Y$ 上升（$dV_Y/dt > 0$）时，$M_3$ 从 $A$ *抽取*电流（负反馈），而 $C_C$ 向 $A$ *注入*电流（在 $s = j\omega$ 处电流超前 $V_Y$ $+90^\circ$，并在 $\omega_z = g_{m3}/C_C$ 处引入 RHP 零点）。在节点 $A$ 极点以上，节点 $A$ 的容性阻抗（$\approx 1/[s(C_{A0} + C_C)]$）对该电容电流积分，在 $A$ 处产生与 $V_Y$ **同相**的返回电压 $V_A \approx [C_C/(C_{A0} + C_C)]V_Y$，绕同相的 $M_1$–$M_2$ 通路直接形成正反馈。等价地，当 $\omega > g_{m3}/C_C$ 时，$C_C$ 将 $Y$ 与 $A$ 短接，使 $M_3$ 表现为二极管（$1/g_{m3} \approx 6.1\ \mathrm{k}\Omega$），把两次反相的 $M_1$–$M_2$ 环路闭合为正反馈，其增益为

$$(g_{m1}r_{O1})\,g_{m2}\left(r_{O2}\parallel r_{O3}\parallel\frac{1}{g_{m3}}\right) \approx 51.8\times(2.77\ \mathrm{mS})(2.74\ \mathrm{k}\Omega) \approx 393 \gg 1.$$

在 $\det(\mathbf{G} + s\mathbf{C}) = 0$ 中，$C_C$ 向 $s^1$ 项贡献负系数 $\approx -C_Cg_{m1}g_{m2}$。例如取 $C_C = 1\ \mathrm{pF}$，$\omega_z = g_{m3}/C_C \approx 1.64\times 10^8\ \mathrm{rad/s}$，闭环存在两个实 RHP 极点（一个在 $g_{m3}/C_C \approx 1.65\times 10^8\ \mathrm{rad/s}$ 附近，另一个高频极点在 $C_L = 0$ 时位于 $2.2\times 10^{10}\ \mathrm{rad/s}$ 附近、在 $C_L = 0.5\ \mathrm{pF}$ 时位于 $1.1\times 10^{10}\ \mathrm{rad/s}$ 附近）：该电容使放大器失稳，而非对其进行补偿。

### 结果

- **跨接在 $M_1$ 上（正确）：** $C_C$ 跨接在约 $-52$ 的反相增益两端并被密勒倍增至 $1\ \mathrm{M}\Omega$ 的输入节点，小电容即可形成主极点并实现极点分裂；经其前馈通路的残余环路增益仅 $\approx 0.44 < 1$。
- **跨接在 $M_2$ 上：** 密勒倍增作用在 $10\ \mathrm{k}\Omega$ 节点上且增益仅 $\approx 14$；输入节点极点未被分裂出去（仍有两个低频极点）；RHP 零点 $g_{m2}/C_C$ 与 $\omega_B$ 保持固定比值 $\approx 384$，在其上方 $M_2$ 呈二极管连接，剩余 $M_3$–$M_1$ 环路成为增益 $\approx 310 \gg 1$ 的正反馈。任何 $C_C$ 值均无法稳定放大器。
- **跨接在 $M_3$ 上：** $C_C$ 跨接在**同相**前向放大器（增益 $\approx +720$）两端，产生负密勒电容 $(1 - A)C_C \approx -716\,C_C < 0$ 以及位于 $g_{m3}/C_C$ 的 RHP 零点，在其上方电容反馈向 $A$ 返回与 $V_Y$ 同相的电压（残余 $M_1$–$M_2$ 正反馈环路增益 $\approx 390 \gg 1$），从而使电路失稳。

**常见错误。** 以为环路中任意栅漏电容都是等价的，因为“它都会增加一个极点”。关键在于经密勒倍增的电容落在哪个节点上（必须是阻抗最高的节点），以及前馈通路留下的残余环路增益是否小于 1。

**常见错误。** 把 $M_2$ 误当作源极跟随器（source follower）。它是反相增益约为 $14$ 的 PMOS 共源级，这正是 $A \to Y$ 前向通路为同相的原因。

**常见错误。** 以为从输入到输出的前向通路是反相的，从而误认为从输出接到输入的电容会产生“密勒”负反馈。由于前向通路包含两个反相级（$M_1$ 和 $M_2$），从 $Y$ 接到 $A$ 的电容产生的是正反馈。
