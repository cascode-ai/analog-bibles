# 详细步骤 - R498

**思路。** 计算偏置点、小信号参数和器件电容，然后在 $M_3$ 的栅极处断开环路。输入节点（电阻为 $r_{O3}$，$C_{GD1}$ 经密勒倍增）给出主极点（dominant pole）。在主极点以上，输入节点只是经电容分压器（capacitive divider）跟随 $M_1$ 的漏极，从而把电路简化为两节点系统；由于 0.5 pF 的负载很重，第二个极点由输出节点 Y 给出，而 $M_1$ 的漏极则被分裂到高频。

### 第 1 步 — 偏置点与小信号参数

把输入节点（$M_1$ 的栅极、$M_3$ 的漏极）记为 A，$M_1$ 的漏极（$M_2$ 的栅极）记为 B。当 $I_{in} = 0$ 时，理想电流源固定了 $I_{D3} = I_3 = 10\ \mu$A 及 $I_{D1} = |I_{D2}| = I_1 = I_2 = 1$ mA，且所有源极均接在电源轨上，没有体效应（body effect）。采用标准饱和区平方律关系（在直流偏置和 $g_m$ 表达式中忽略沟道长度调制项 $\lambda V_{DS}$），$|V_{ov}| = \sqrt{2|I_D|/[\mu C_{ox}(W/L)]}$、$g_m = \sqrt{2\mu C_{ox}(W/L)|I_D|}$、$r_O = 1/(\lambda |I_D|)$：

$$
\begin{aligned}
V_{ov3} &= \sqrt{\frac{2(10\ \mu\mathrm{A})}{(134\ \mu\mathrm{A/V^2})(10)}} \approx 0.122\ \mathrm{V} \implies V_Y = V_{GS3} \approx 0.7 + 0.122 = 0.82\ \mathrm{V},\\
V_{ov1} &= \sqrt{\frac{2(1\ \mathrm{mA})}{(134\ \mu\mathrm{A/V^2})(100)}} \approx 0.386\ \mathrm{V} \implies V_A = V_{GS1} \approx 0.7 + 0.386 = 1.09\ \mathrm{V},\\
|V_{ov2}| &= \sqrt{\frac{2(1\ \mathrm{mA})}{(38.4\ \mu\mathrm{A/V^2})(100)}} \approx 0.722\ \mathrm{V} \implies V_B = V_{DD} - (|V_{THp}| + |V_{ov2}|) \approx 3 - (0.8 + 0.722) = 1.48\ \mathrm{V}.
\end{aligned}
$$

逐一核对饱和条件：$V_{DS3} = V_A \approx 1.09\ \mathrm{V} > V_{ov3} \approx 0.122\ \mathrm{V}$，$V_{DS1} = V_B \approx 1.48\ \mathrm{V} > V_{ov1} \approx 0.386\ \mathrm{V}$，$|V_{DS2}| = V_{DD} - V_Y \approx 2.18\ \mathrm{V} > |V_{ov2}| \approx 0.722\ \mathrm{V}$，因此三个晶体管均工作在饱和区（saturation region）。

$$
\begin{aligned}
g_{m1} &= \sqrt{2(134\ \mu\mathrm{A/V^2})(100)(1\ \mathrm{mA})} \approx 5.18\ \mathrm{mS}, & r_{O1} &= \frac{1}{(0.1\ \mathrm{V^{-1}})(1\ \mathrm{mA})} = 10\ \mathrm{k}\Omega,\\
g_{m2} &= \sqrt{2(38.4\ \mu\mathrm{A/V^2})(100)(1\ \mathrm{mA})} \approx 2.77\ \mathrm{mS}, & r_{O2} &= \frac{1}{(0.2\ \mathrm{V^{-1}})(1\ \mathrm{mA})} = 5\ \mathrm{k}\Omega,\\
g_{m3} &= \sqrt{2(134\ \mu\mathrm{A/V^2})(10)(10\ \mu\mathrm{A})} \approx 0.164\ \mathrm{mS}, & r_{O3} &= \frac{1}{(0.1\ \mathrm{V^{-1}})(10\ \mu\mathrm{A})} = 1\ \mathrm{M}\Omega .
\end{aligned}
$$

**环路增益**（三个反相共源级级联，因此构成负反馈）：

$$T_0 = (g_{m3}r_{O3})(g_{m1}r_{O1})(g_{m2}r_{O2}) \approx 163.7\times51.77\times13.86 \approx 1.17\times10^5 .$$

### 第 2 步 — 电容与断开后的环路

由 $C_{GS} = \tfrac23WLC_{ox} + WC_{ov}$ 和 $C_{GD} = WC_{ov}$（$C_{ox} = 3.84\ \mathrm{fF/\mu m^2}$，$L = 0.5\ \mu$m，$C_{ov,n} = 0.4\ \mathrm{fF/\mu m}$，$C_{ov,p} = 0.3\ \mathrm{fF/\mu m}$）：

$$C_{GS1} = 64 + 20 = 84\ \mathrm{fF},\ C_{GD1} = 20\ \mathrm{fF};\quad C_{GS2} = 64 + 15 = 79\ \mathrm{fF},\ C_{GD2} = 15\ \mathrm{fF};\quad C_{GS3} = 6.4 + 2 = 8.4\ \mathrm{fF},\ C_{GD3} = 2\ \mathrm{fF}.$$

在 $M_3$ 的栅极处断开环路，施加测试电压源 $V_t$，并在 Y 处保留 $M_3$ 栅极电容的复制负载（$C_{GS3} + C_{GD3} = 10.4$ fF）。（求极点时令独立源 $V_t = 0$，于是 $C_{GD3}$ 相当于接在 A 与交流地之间；在输出极点附近 $\omega_Y \gg \omega_A$，复制级漏极节点早已滚降至主极点 $\omega_A$ 之后、使 $M_3$ 增益小于 1，因而 Y 处的 $C_{GD3}$ 不会发生密勒倍增，且 $10.4\ \mathrm{fF} \ll C_L = 500\ \mathrm{fF}$。）由此在 $V_t = 0$ 时：A 对地接有 $r_{O3}$ 和 $C_{A0} = C_{GS1} + C_{GD3} = 86$ fF，并经 $C_{GD1}$ 接到 B；B 经 $r_{O1}$ 和 $C_{GS2} = 79$ fF 接交流地，并经 $C_{GD2}$ 接到 Y；Y 对地接有 $r_{O2}$ 和 $C_Y = C_L + C_{GS3} + C_{GD3} = 500 + 10.4 = 510.4$ fF。

<!-- diagram: diagram-01.cir -->

### 第 3 步 — 输入节点 A 处的主极点

在低频下，$C_{GD1}$ 跨接在 $M_1$ 的电压增益 $-g_{m1}r_{O1} \approx -51.77$ 两端，因此它在 A 处表现为乘以 $1 + g_{m1}r_{O1} \approx 52.77$ 的电容：

$$
\begin{aligned}
C_A &= C_{GS1} + C_{GD3} + (1 + g_{m1}r_{O1})C_{GD1} \approx 84 + 2 + 52.77\times20 \approx 1141\ \mathrm{fF},\\
\omega_A &= \frac{1}{r_{O3}C_A} \approx \frac{1}{(1\ \mathrm{M}\Omega)(1.141\ \mathrm{pF})} \approx 8.76\times10^5\ \mathrm{rad/s} \approx 8.8\times10^5\ \mathrm{rad/s}\quad(\approx 140\ \mathrm{kHz}),
\end{aligned}
$$

该极点与负载电容 $C_L$ 无关。

### 第 4 步 — 求两个高频极点的简化模型

当 $\omega \gg \omega_A$ 时，$r_{O3}$ 中的电流可以忽略，A 处（$V_t = 0$）的基尔霍夫电流定律（KCL）方程简化为一个电容分压关系：

$$V_A \approx \frac{C_{GD1}}{C_{GD1} + C_{A0}}V_B = \frac{20}{106}V_B \approx 0.189\,V_B .$$

于是 $M_1$ 的漏极电流 $g_{m1}V_A$ 在 B 处相当于一个并联电导（$C_{GD1}$ 引起的极点分裂），同时 $C_{GD1}$ 与 $C_{A0}$ 串联提供一个并联电容（中间计算保留未舍入值）：

$$
\begin{aligned}
G_B' &= \frac{1}{r_{O1}} + g_{m1}\frac{C_{GD1}}{C_{GD1} + C_{A0}} \approx 0.100 + 0.977 = 1.077\ \mathrm{mS}\quad(R_B' \approx 929\ \Omega),\\
C_B' &= C_{GS2} + \frac{C_{GD1}C_{A0}}{C_{GD1} + C_{A0}} = 79 + \frac{20\times86}{106} \approx 95.2\ \mathrm{fF}.
\end{aligned}
$$

现在 B（$R_B'$、$C_B'$）和 Y（$r_{O2}$、$C_Y$）构成一个由 $C_{GD2}$ 和 $g_{m2}$ 耦合的两节点系统：

<!-- diagram: diagram-02.cir -->

对 B 与 Y 列 KCL 可得特征多项式 $1 + as + bs^2$，其中 $1 + g_{m2}r_{O2} \approx 14.86$：

$$
\begin{aligned}
a &= R_B'(1 + g_{m2}r_{O2})C_{GD2} + R_B'C_B' + r_{O2}(C_{GD2} + C_Y)\\
&\approx (928.7)(14.86)(15\ \mathrm{fF}) + (928.7)(95.23\ \mathrm{fF}) + (5\ \mathrm{k}\Omega)(525.4\ \mathrm{fF})\\
&\approx 0.207 + 0.088 + 2.627 = 2.922\ \mathrm{ns},\\
b &= R_B'\,r_{O2}\left(C_B'C_{GD2} + C_B'C_Y + C_{GD2}C_Y\right)\\
&\approx (928.7)(5000)\left[(95.23)(15) + (95.23)(510.4) + (15)(510.4)\right]\times10^{-30}\ \mathrm{s^2}\\
&\approx (4.644\times10^6)(5.769\times10^{-26}) \approx 2.68\times10^{-19}\ \mathrm{s^2}.
\end{aligned}
$$

两个根相距很远（$a^2 \gg 4b$），因此

$$\omega_Y \approx \frac1a \approx \frac{1}{2.922\ \mathrm{ns}} \approx 3.4\times10^8\ \mathrm{rad/s}, \qquad \omega_B \approx \frac ab \approx \frac{2.922\times10^{-9}}{2.68\times10^{-19}} \approx 1.1\times10^{10}\ \mathrm{rad/s}$$

（用精确求根公式得 $3.54\times10^8$ 和 $1.06\times10^{10}$ rad/s）。

- $\omega_Y$ 基本上属于输出节点，因为 $a$ 主要由 $r_{O2}(C_L + \ldots)$ 决定。逐节点估算 $1/[r_{O2}(C_L + C_{GD2} + C_{GS3} + C_{GD3})] = 1/(5\ \mathrm{k}\Omega\times0.5254\ \mathrm{pF}) \approx 3.8\times10^8$ rad/s 与之接近；$C_{GD2}$ 在 B 处的密勒负载效应使它略有降低。
- $\omega_B$ 属于 $M_1$ 的漏极。按密勒效应逐节点估算得 $1/[r_{O1}(C_{GD1} + C_{GS2} + (1 + g_{m2}r_{O2})C_{GD2})] \approx 1/(10\ \mathrm{k}\Omega\times0.322\ \mathrm{pF}) \approx 3.1\times10^8$ rad/s，这是严重错误的：通过 $C_{GD1}$，$M_1$ 在高频时相当于二极管连接，B 成为低阻节点。

完整的三节点小信号分析给出 $8.74\times10^5$、$3.54\times10^8$ 和 $1.06\times10^{10}$ rad/s，与简化结果吻合很好。

### 第 5 步 — 这对环路意味着什么

环路的增益带宽积（gain-bandwidth product）$T_0\,\omega_A \approx 1.17\times10^5\times8.74\times10^5 \approx 1.0\times10^{11}$ rad/s 远高于位于 $3.54\times10^8$ rad/s 的第二个极点。在 $\omega_Y$ 处环路增益幅值仍约为 200，因此要在相位越过 $-180^\circ$ 之后才降到单位增益（增益交点在 $5.7\times10^9$ rad/s 附近）：仅计三个极点时 $\mathrm{PM} \approx -25^\circ$，计入三个高频右半平面（RHP）前馈零点（$g_{m3}/C_{GD3} \approx 8.2\times10^{10}$、$g_{m2}/C_{GD2} \approx 1.8\times10^{11}$、$g_{m1}/C_{GD1} \approx 2.6\times10^{11}$ rad/s，在交点处额外带来约 $7^\circ$ 相位滞后）后，完整开环模型与精确双向环路增益分析均给出 $\mathrm{PM} \approx -32^\circ$。因此带有该负载的未补偿放大器是不稳定的。

### 结果

开环极点（在 $M_3$ 的栅极处断开环路）：

- $\omega_A \approx 8.74\times10^5$ rad/s（密勒估算 $\approx 8.8\times10^5$ rad/s，$\approx 140$ kHz）：输入节点 A，由 $r_{O3}$ 与 $C_{GS1} + C_{GD3} + (1 + g_{m1}r_{O1})C_{GD1}$ 之积决定；
- $\omega_Y \approx 3.54\times10^8$ rad/s（$\approx 56$ MHz）：输出节点 Y，接近 $1/[r_{O2}(C_L + C_{GD2} + C_{GS3} + C_{GD3})] \approx 3.8\times10^8$ rad/s；
- $\omega_B \approx 1.06\times10^{10}$ rad/s（$\approx 1.1\times10^{10}$ rad/s，$\approx 1.7$ GHz）：$M_1$ 的漏极，被极点分裂推高。

由于 $T_0 \approx 1.2\times10^5$，不加补偿时环路不稳定（完整模型 $\mathrm{PM} \approx -32^\circ$）。

**常见错误。** 用 $1/g_{m2}$ 计算输出极点，仿佛 $M_2$ 是源极跟随器（source follower）。$M_2$ 是 PMOS 共源级（common-source stage），输出取自其漏极，因此 Y 处的电阻为 $r_{O2} = 5$ kΩ（理想的 $I_2$ 不贡献电导）。

**常见错误。** 用密勒电容（Miller capacitance）逐节点估算 $M_1$ 漏极处的极点（$\approx 3.1\times10^8$ rad/s）。$C_{GD1}$ 把 B 耦合到高阻节点 A，因此在主极点以上 $M_1$ 实际上成为二极管连接（diode-connected），B 变成快节点（$\approx 10^{10}$ rad/s）。

**常见错误。** 认为大的负载电容使输出成为主极点，从而使环路稳定。输入节点的电阻为 1 MΩ、密勒电容超过 1 pF，仍然是主极点；而且由于 $T_0 \approx 10^5$，交点远在输出极点之外。
