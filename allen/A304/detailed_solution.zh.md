# 详细步骤 - A304

把每个增益增强型共源共栅视为调节型共源共栅（regulated cascode）：增强放大器把共源共栅输出电阻乘以其增益 $A$（更精确为 $1+A$），并使共源共栅管源极成为极低阻节点。于是输出电阻为受调节的 p 沟道共源共栅（M9 叠在 M11 上）与受调节的 n 沟道共源共栅（M7 叠在折叠节点上）的并联，增益等于短路跨导乘以 $R_{out}$，主极点和 GB 由 $R_{out}$ 和 $C_L$ 得到。在计算 $R_{out}$（$v_{IN}=0$）时，按教材的调节型共源共栅处理方法（题给的上方放大器增益正是以此为前提），M10/M11 的栅极视为交流地（即忽略共用上方放大器对 M8 的耦合）；第 5 步给出按图中实际连接的精确分析。

### 第 1 步 — 增强放大器增益

$$
A_{up}=0.5g_{mN}r_{dsN}=0.5(100\ \mu\mathrm{S})(2\ \mathrm{M\Omega})=100,\qquad
A_{low}=0.5g_{mP}r_{dsP}=0.5(25\ \mu\mathrm{S})(0.5\ \mathrm{M\Omega})=6.25.
$$

### 第 2 步 — 输出电阻

从 $v_{OUT}$ 向上看：p 沟道共源共栅管 M9 叠在 M11 上。向下看：n 沟道共源共栅管 M7 叠在右侧折叠节点上，该节点上 M1 的漏极（$r_{ds1}$，p 沟道）与电流沉 M5（$r_{ds5}$，n 沟道）并联（$r_{ds1}\parallel r_{ds5} = 0.5\ \mathrm{M\Omega}\parallel 2\ \mathrm{M\Omega} = 0.4\ \mathrm{M\Omega}$）：

$$
\begin{aligned}
R_{up}&\approx A_{up}g_{m9}r_{ds9}r_{ds11}=100(25\ \mu\mathrm{S})(0.5\ \mathrm{M\Omega})(0.5\ \mathrm{M\Omega})=0.625\ \mathrm{G\Omega},\\
R_{down}&\approx A_{low}g_{m7}r_{ds7}(r_{ds1}\parallel r_{ds5})=6.25(100\ \mu\mathrm{S})(2\ \mathrm{M\Omega})(0.4\ \mathrm{M\Omega})=0.50\ \mathrm{G\Omega},\\
R_{out}&=0.625\ \mathrm{G\Omega}\parallel 0.50\ \mathrm{G\Omega}=\frac{5}{18}\ \mathrm{G\Omega}=0.2778\ \mathrm{G\Omega}\approx 0.278\ \mathrm{G\Omega}\ (0.28\ \mathrm{G\Omega}).
\end{aligned}
$$

### 第 3 步 — 差模增益

在 [图 1] 中，同相输入 $v_{IN}^+$ 驱动 M2（其漏极接在 M6 源极与 M4 漏极所在的左侧折叠节点），反相输入 $v_{IN}^-$ 驱动 M1（其漏极跨接至 M7 源极与 M5 漏极所在的右侧折叠节点）。输出短路（$v_{OUT}=0$）时，从每个折叠节点看到的受调节共源共栅源极电阻约为 $1/[g_{mN}(1+A_{low})] = 1.38\ \mathrm{k\Omega} \approx 1.4\ \mathrm{k\Omega}$，远小于 $r_{ds1}\parallel r_{ds5} = r_{ds2}\parallel r_{ds4} = 0.4\ \mathrm{M\Omega}$。因此两路输入半电流几乎全部同相到达输出（M2 的经 M6 和 M8–M11 电流镜，M1 的直接经 M7）。短路跨导因而为 $G_m = g_{m1} = g_{m2} = g_{mP}$（p 沟道输入对，正极性同相放大）：

$$
A_v=g_{mP}R_{out}=(25\ \mu\mathrm{S})(0.2778\ \mathrm{G\Omega})=6.94\times 10^3\approx 6.9\times 10^3\ \mathrm{V/V}.
$$

### 第 4 步 — 主极点与 GB

题中仅给出负载电容 $C_L$，输出是唯一的高阻容性节点：

$$
p_{dom}=-\frac{1}{R_{out}C_L}=-\frac{1}{(0.2778\ \mathrm{G\Omega})(10\ \mathrm{pF})}=-360\ \mathrm{rad/s}\ (57\ \mathrm{Hz}),
$$
$$
GB=A_v|p_{dom}|=\frac{g_{mP}}{C_L}=\frac{25\ \mu\mathrm{S}}{10\ \mathrm{pF}}=2.5\times 10^6\ \mathrm{rad/s}\ (0.40\ \mathrm{MHz}).
$$

用 $1+A$ 代替 $A$，得 $R_{up}=0.631\ \mathrm{G\Omega}$，$R_{down}=0.580\ \mathrm{G\Omega}$，$R_{out}=0.302\ \mathrm{G\Omega}\approx 0.30\ \mathrm{G\Omega}$，$A_v=7.56\times 10^3\approx 7.6\times 10^3\ \mathrm{V/V}$，$p_{dom}=-331\ \mathrm{rad/s}\approx -330\ \mathrm{rad/s}$；$GB$ 不变。

### 第 5 步 — 按图中实际连接

以上结果假设在求 $R_{out}$ 时 M10/M11 的栅极保持交流地。但按 [图 1] 实际连接，单个上方放大器检测 $v_{s9}$（M11 漏极 / M9 源极）并同时驱动 M8 和 M9 的栅极（$v_{g8}=v_{g9}=-A_{up}v_{s9}$），而 M10/M11 电流镜的栅极 $v_{gm}$ 接在 M8 的漏极上。当 $v_{IN}=0$ 且在 $v_{OUT}$ 施加测试电压时，左侧下方调节型共源共栅使左支路电流近似恒定（因 $R_{down,L}\approx 0.58\ \mathrm{G\Omega}$，故 $i_{d6}\approx 0$）。由 M10 电流 $i_{d10}=g_{mP}v_{gm}+v_{s8}/r_{dsP}=0$ 得 $v_{s8}=-g_{mP}r_{dsP}v_{gm}$，代入 M8 电流 $i_{d8}=g_{mP}(v_{g8}-v_{s8})+(v_{gm}-v_{s8})/r_{dsP}=0$ 得

$$
v_{gm}=-\frac{g_{mP}r_{dsP}}{(g_{mP}r_{dsP})^2+g_{mP}r_{dsP}+1}\,v_{g8}
=\frac{A_{up}\,g_{mP}r_{dsP}}{(g_{mP}r_{dsP})^2+g_{mP}r_{dsP}+1}\,v_{s9}.
$$

因此，M11 的小信号漏极电流 $i_{d11}=g_{mP}v_{gm}+v_{s9}/r_{dsP}$ 呈现的等效输出电导为

$$
g_{ds11,\text{eff}}=\frac{1}{r_{dsP}}\left[1+\frac{A_{up}(g_{mP}r_{dsP})^2}{(g_{mP}r_{dsP})^2+g_{mP}r_{dsP}+1}\right]
=\frac{93.05}{r_{dsP}}\approx\frac{1+A_{up}}{r_{dsP}},
$$

即 $R_{11,\text{eff}}=r_{dsP}/93.05=5.37\ \mathrm{k\Omega}$，几乎完全抵消了上方的增益增强因子 $1+A_{up}$：

$$
R_{up,\text{drawn}}=r_{dsP}+R_{11,\text{eff}}+(1+A_{up})g_{mP}r_{dsP}R_{11,\text{eff}}=7.29\ \mathrm{M\Omega}\approx\frac{(g_{mP}r_{dsP}+1)^2}{g_{mP}}.
$$

与 $R_{down}=0.582\ \mathrm{G\Omega}$ 并联后，得 $R_{out}=7.20\ \mathrm{M\Omega}\approx 7.2\ \mathrm{M\Omega}$，$A_v\approx 180$（精确线性节点分析给出 $G_m=24.8\ \mu\mathrm{S}$，$A_v=179$），$p_{dom}=-1.39\times 10^4\ \mathrm{rad/s}\approx -1.4\times 10^4\ \mathrm{rad/s}$（$2.21\ \mathrm{kHz}\approx 2.2\ \mathrm{kHz}$），$GB$ 同为 $\approx 2.5\ \mathrm{Mrad/s}$（$0.40\ \mathrm{MHz}$）。若改将 M8 的栅极接固定偏置，则测 $R_{out}$ 时 $v_{g8}=0$ 保持 $v_{gm}=0$，回到调节型共源共栅的数值（$R_{out}=0.299\ \mathrm{G\Omega}$，$A_v=7.70\times 10^3$，$f_{-3\mathrm{dB}}=53\ \mathrm{Hz}$）。
