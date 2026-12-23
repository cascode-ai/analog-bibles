# 详细步骤 - A303

用观察法公式 $R_s=(r_{ds}+R_D)/(1+g_mr_{ds})$ 求看进每个共源共栅管源极的电阻，其中 $R_D$ 为共源共栅管漏极的负载（按题设仅用 $g_m$ 和 $r_{ds}$，忽略体效应）。节点 A 可直接得出。节点 B 的漏极负载是输出节点，它只在低频时是高阻；在主极点以上 $C_L$ 将其近乎短路，因此决定极点的电阻与直流值不同。节点 A 是 M6 的源极（M1 和 M3 的漏极），节点 B 是 M7 的源极（M2 和 M4 的漏极）；两者对地电容均为 $C$，折叠节点电阻 $r_{ds1}\parallel r_{ds3}$、$r_{ds2}\parallel r_{ds4}$ 都很大。为便于具体数值核对，后文同时代入配套折叠式共源共栅设计参数（$g_{m1}=629\ \mu$S、$g_{m6}=g_{m7}=490\ \mu$S、$r_{ds7}=200$ kΩ、$r_{ds2}\parallel r_{ds4}=500\text{ k}\Omega\parallel 133\text{ k}\Omega\approx 105$ kΩ、$R_9\approx 102$ MΩ、$R_{out}\approx 9.6$ MΩ、$C_L=10$ pF、$GB=g_{m1}/C_L\approx 6.3\times10^7$ rad/s）并取代表性寄生电容 $C=0.5$ pF。

### 第 1 步 — 节点 A（M6 源极）

M6 的漏极驱动二极管连接的共源共栅电流镜 M8/M10，其小信号输入电阻为 $R_{D6}\approx 1/g_{m8}+1/g_{m10}\approx 2/g_{mN}$（其中 $g_{m8}=g_{m10}=g_{mN}$）。由于 $2/g_{mN}\ll r_{ds6}$ 且 $g_{m6}r_{ds6}\gg 1$，有

$$
R_A=(r_{ds1}\parallel r_{ds3})\parallel\frac{r_{ds6}+R_{D6}}{1+g_{m6}r_{ds6}}\approx\frac{r_{ds6}+2/g_{mN}}{1+g_{m6}r_{ds6}}\approx\frac1{g_{m6}},\qquad
p_A\approx-\frac{g_{m6}}{C}.
$$

与 $1/g_{m6}$ 并联的大折叠节点电阻 $r_{ds1}\parallel r_{ds3}$ 可以忽略。

### 第 2 步 — 直流时的节点 B（M7 源极）

直流时，M7 的漏极看到共源共栅 M9/M11 的输出电阻 $R_9\approx g_{m9}r_{ds9}r_{ds11}$（精确值为 $r_{ds9}+r_{ds11}+g_{m9}r_{ds9}r_{ds11}$）：

$$
R_B(0)=(r_{ds2}\parallel r_{ds4})\parallel\frac{r_{ds7}+R_9}{1+g_{m7}r_{ds7}}\approx(r_{ds2}\parallel r_{ds4})\parallel\frac{R_9}{g_{m7}r_{ds7}},
$$

为 $r_{ds}$ 量级。代入配套设计参数（$g_{m7}=490\ \mu$S、$r_{ds7}=200$ kΩ、$R_9=102$ MΩ、$r_{ds2}\parallel r_{ds4}=105$ kΩ），得 $(r_{ds7}+R_9)/(1+g_{m7}r_{ds7})\approx 1.03$ MΩ，从而 $R_B(0)\approx 105\text{ k}\Omega\parallel 1.03\text{ M}\Omega\approx 95.5$ kΩ。若直接按直流电阻 $R_B(0)$ 粗略估计，在 $C=0.5$ pF 时会在 $-1/(R_B(0)C)\approx -2.1\times10^7$ rad/s 处给出一个极点，低于 $GB\approx 6.3\times10^7$ rad/s。

### 第 3 步 — 主极点以上的节点 B

这一高阻只在输出节点为高阻时存在。在主极点以上（$|s|\gg 1/(R_9C_L)$），$C_L$ 使 M7 的漏极负载降至 $Z_D(s)\approx 1/(sC_L)$，于是看进 M7 源极的阻抗变为

$$
Z_{s7}(s)\approx\frac{r_{ds7}+1/(sC_L)}{1+g_{m7}r_{ds7}}.
$$

当 $|1/(sC_L)|\ll r_{ds7}$，即 $\omega\gg 1/(r_{ds7}C_L)$（配套设计中为 $5.0\times10^5$ rad/s，仍比 $GB$ 低两个数量级）时，$Z_{s7}$ 就已回落至 $\approx 1/g_{m7}$——远早于粗略估计的频率 $1/(R_B(0)C)$。

精确地，令 $G_B=g_{ds2}+g_{ds4}$、$k=g_{m7}+g_{ds7}$、$G_9=1/R_9$，对节点 B 和输出端列 KCL：

$$
\begin{aligned}
(G_B+k+sC)\,v_B - g_{ds7}\,v_{out} &= i_{in,B}, \\
-k\,v_B + (g_{ds7}+G_9+sC_L)\,v_{out} &= i_9,
\end{aligned}
$$

可得特征方程

$$
CC_Ls^2+\left[C(g_{ds7}+G_9)+C_L(G_B+k)\right]s+(G_B+k)G_9+G_Bg_{ds7}=0.
$$

比较一次项中的两项可知，只要满足

$$
C\ll\frac{G_B+k}{g_{ds7}+G_9}C_L\approx g_{m7}r_{ds7}C_L
$$

（配套设计中约为 $980$ pF，寄生电容 $C$ 在实际中总是满足），就有 $C_L(G_B+k)\gg C(g_{ds7}+G_9)$，两根清晰分裂为主输出极点和节点 B 的非主极点：

$$
p_1\approx-\frac{(G_B+k)G_9+G_Bg_{ds7}}{C_L(G_B+k)}=-\frac{G_9+G_Bg_{ds7}/(G_B+k)}{C_L}=-\frac{1}{R_{out}C_L},\qquad
p_B\approx-\frac{G_B+k}{C}\approx-\frac{g_{m7}}{C}.
$$

因此在 $-1/(R_B(0)C)$ 附近不会出现极点或零极点对。在配套设计中取 $C=0.5$ pF，有 $-g_{m7}/C=-9.8\times10^8$ rad/s（精确值 $p_B=-1.01\times10^9$ rad/s），而主极点为 $p_1\approx -1.04\times10^4$ rad/s（精确 $R_{out}\approx 9.6$ MΩ）。节点 B 的直流电阻只决定直流时 M2 信号电流的分配，这已包含在 $R_{out}$ 中。

### 第 4 步 — 对频率响应的影响

两个节点都给出约 $-g_m/C$ 的非主极点，由对称性 $g_{m6}=g_{m7}=g_m$ 两者相等，且当 $C$ 为几百飞法时远高于 $GB$。由第 3 步的节点 B 与输出端 KCL 解出 $v_{out}$：

$$
v_{out}=\frac{k\,i_{in,B}+(G_B+k+sC)\,i_9}{D_B(s)},
$$

其中 $D_B(s)$ 为第 3 步的特征多项式。经 M1–M6–M8/M10–M9/M11 支路镜像到输出端的电流 $i_9$ 带有极点 $p_A$，同时乘以因子 $(G_B+k+sC)$，其零点 $-(G_B+k)/C$ 几乎抵消了 $D_B(s)$ 中的 $p_B$；而经 M2–M7 支路的电流 $i_{in,B}$ 经历极点 $p_1$ 与 $p_B$。由于两条并联支路各承载一半差模信号电流（$g_{m1}v_{id}/2$），故

$$
\frac{v_{out}}{v_{id}}(s)\approx\frac{A_{vd}}{1+s/|p_1|}\cdot\frac12\!\left[\frac1{1+s/|p_A|}+\frac1{1+s/|p_B|}\right]
=\frac{A_{vd}}{1+s/|p_1|}\cdot\frac{1+s/|z|}{(1+s/|p_A|)(1+s/|p_B|)},
$$

其中 $\dfrac1{|z|}=\dfrac12\!\left(\dfrac1{|p_A|}+\dfrac1{|p_B|}\right)$。当 $p_A=p_B$ 时，两极点之间的零点抵消其中一个极点（完整节点求解中几乎抵消），这对极点等效为单个位于 $\approx -g_m/C$ 的非主极点。相位裕度约减小 $\arctan(GB\cdot C/g_m)$，对配套设计只有几度（$GB=6.3\times10^7$ rad/s、$g_m=490\ \mu$S、$C=0.5$ pF 时 $\approx 3.7^\circ$；完整节点分析为 $3.5^\circ$），且只要 $C\ll C_Lg_m/g_{m1}$ 就保持很小。
