# 详细步骤 - R175

**思路：** 输入器件是匹配的，因此共模输入使两支电流变化相同；这些相等的电流流入不相等的二极管负载 $1/g_{m3} \neq 1/g_{m4}$，从而产生差分输出。计算负载电阻（电流相等，宽度不同）、差模增益以及计入尾电流源负反馈（degeneration）因子 $1 + 2g_mR_{SS}$ 的共模到差模增益，然后取两者之比。

### 第 1 步 — 电流与跨导

按教材第 4 章常规小信号分析，假设各晶体管处于饱和区，并忽略 $M_1$–$M_4$ 的沟道长度调制和体效应（仅用 $\lambda$ 计算 $R_{SS}$）。由表 2.1（$t_{ox}=9\times 10^{-9}\ \mathrm{m}$，$\varepsilon_{ox}=3.9\varepsilon_0\approx 3.45\times 10^{-11}\ \mathrm{F/m}$，$U_{On}=350\ \mathrm{cm^2/V/s}$，$U_{Op}=100\ \mathrm{cm^2/V/s}$）得

$$
C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}\approx 3.84\ \mathrm{fF/\mu m^2},\qquad
\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2},\qquad
\mu_pC_{ox}\approx 38.4\ \mu\mathrm{A/V^2}.
$$

对饱和管，令 $\beta=\mu C_{ox}(W/L)$，$V_{ov}$ 为过驱动电压的幅值。由平方律 $I_D=\beta V_{ov}^2/2$ 得 $g_m=\beta V_{ov}=\sqrt{2\beta I_D}$，其中 $I_D$ 为电流幅值。

每边流过 $0.25$ mA，而二极管连接的负载流过其所在支路的电流，因此两个负载都流过 0.25 mA；宽度失配改变的是它们的 $V_{GS}$，而不是电流。

输入器件（$\mu_nC_{ox}W/L = 13.4\ \mathrm{mA/V^2}$）：

$$g_{m1} = g_{m2} = \sqrt{2(13.4\ \mathrm{mA/V^2})(0.25\ \mathrm{mA})} = 2.59\ \mathrm{mS}.$$

负载（$L = 0.5\ \mu$m）：

$$
\begin{aligned}
g_{m3} &= \sqrt{2(38.4\ \mu\mathrm{A/V^2})\left(\tfrac{10}{0.5}\right)(0.25\ \mathrm{mA})} = \sqrt{3.84\times10^{-7}}\ \mathrm{S} = 0.620\ \mathrm{mS}, & \frac{1}{g_{m3}} &= 1.614\ \mathrm{k}\Omega,\\
g_{m4} &= \sqrt{2(38.4\ \mu\mathrm{A/V^2})\left(\tfrac{11}{0.5}\right)(0.25\ \mathrm{mA})} = \sqrt{4.224\times10^{-7}}\ \mathrm{S} = 0.650\ \mathrm{mS}, & \frac{1}{g_{m4}} &= 1.539\ \mathrm{k}\Omega .
\end{aligned}
$$

负载电阻之差

$$\Delta R = \frac{1}{g_{m3}} - \frac{1}{g_{m4}} = 1.614 - 1.539 = 0.075\ \mathrm{k}\Omega = 75\ \Omega ,$$

约为平均负载（1.576 kΩ）的 4.8 %，大致是 10 % 宽度失配的一半，因为电流相等时 $1/g_m \propto 1/\sqrt{W}$（$\sqrt{1.1} = 1.049$）。

尾阻抗（$\lambda = 0.1\ \mathrm{V^{-1}}$，0.5 mA）：

$$R_{SS} = \frac{1}{\lambda I_{SS}} = \frac{1}{(0.1\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})} = 20\ \mathrm{k}\Omega .$$

### 第 2 步 — 差模增益

令 $v_d=v_{in1}-v_{in2}$，差模输入为 $\pm v_d/2$。对公共源节点 $P$ 写节点电流方程。

$$
v_P/R_{SS}=g_{m1}(v_d/2-v_P)+g_{m1}(-v_d/2-v_P)=-2g_{m1}v_P.
$$

因此 $v_P=0$，两支电流变化量分别为 $\pm g_{m1}v_d/2$。用各支电流求相应负载上的电压变化。

$$
\begin{aligned}
v_X &= -\frac{g_{m1}v_d}{2}\cdot\frac{1}{g_{m3}}, \qquad v_Y = +\frac{g_{m1}v_d}{2}\cdot\frac{1}{g_{m4}},\\
|A_{DM}| &= \left|\frac{v_X - v_Y}{v_d}\right| = g_{m1}\,\frac{1/g_{m3} + 1/g_{m4}}{2} = (2.59\ \mathrm{mS})(1.576\ \mathrm{k}\Omega) = 4.08 .
\end{aligned}
$$

### 第 3 步 — 共模到差模增益

对于共模输入 $v_{cm}$：两个相等的电流源 $g_{m1}(v_{cm} - v_P)$ 分别从 $X$ 和 $Y$ 接到 $P$，$R_{SS}$ 从 $P$ 接地，负载 $1/g_{m3}$ 接在 $X$，$1/g_{m4}$ 接在 $Y$。

<!-- diagram: diagram-01.cir -->

两个晶体管流过相同的电流 $i$，$R_{SS}$ 流过 $2i$：

$$
\begin{aligned}
v_P &= 2iR_{SS}, \qquad i = g_{m1}(v_{cm} - 2iR_{SS}),\\
i &= \frac{g_{m1}v_{cm}}{1 + 2g_{m1}R_{SS}} .
\end{aligned}
$$

相等的电流流过不相等的负载：

$$
\begin{aligned}
v_X - v_Y &= -\frac{i}{g_{m3}} + \frac{i}{g_{m4}} = -i\,\Delta R,\\
|A_{CM-DM}| &= \frac{g_{m1}\Delta R}{1 + 2g_{m1}R_{SS}} .
\end{aligned}
$$

数值计算：

$$
\begin{aligned}
1 + 2g_{m1}R_{SS} &\approx 104.5,\\
g_{m1}\Delta R &= (2.59\ \mathrm{mS})(75.1\ \Omega) = 0.194,\\
|A_{CM-DM}| &= \frac{0.194}{104.5} = 1.86\times10^{-3}.
\end{aligned}
$$

### 第 4 步 — 共模抑制比

将差模增益幅值除以共模转差模增益幅值，再按电压增益比换算为分贝。

$$
\mathrm{CMRR}=\frac{|A_{DM}|}{|A_{CM-DM}|}
\approx\frac{4.08}{1.86\times10^{-3}}\approx2.19\times10^3,
\qquad
20\log_{10}(\mathrm{CMRR})\approx66.8\ \mathrm{dB}.
$$

将两式中外部的 $g_{m1}$ 约去，可见共模抑制比等于相对负载失配的倒数乘以尾电流源的负反馈因子 $1+2g_{m1}R_{SS}$。若进一步对 $M_1$–$M_4$ 计入表 2.1 的小信号输出电阻 $r_O$（$\lambda_n=0.1\ \mathrm{V^{-1}}$、$\lambda_p=0.2\ \mathrm{V^{-1}}$），得 $|A_{DM}|\approx 3.65$、$|A_{CM-DM}|\approx 1.53\times 10^{-3}$、$\mathrm{CMRR}\approx 2.39\times 10^3$（$67.6\ \mathrm{dB}$），与主解接近。由于题面未指定 $V_{in,CM}$，尾节点电位 $V_P$ 及 $M_1$、$M_2$ 的体效应系数 $\eta$ 无法唯一确定（典型 $V_P\approx 0.5$–$1.0\ \mathrm{V}$ 时 $\eta\approx 0.16$–$0.19$，会使 $\mathrm{CMRR}$ 升至约 $2.55$–$2.85\times 10^3$），故主解沿用教材常规做法忽略体效应。

**常见错误：** 把负载失配取为等于 10 % 的宽度失配，这会使共模抑制比减半（≈ 1,050–1,100）。电流相等时 $1/g_m \propto 1/\sqrt{W}$，因此 10 % 的宽度误差只造成约 4.8 % 的电阻误差。

**常见错误：** 认为较宽的负载 $M_4$ 多流过 10 % 的电流。二极管连接负载的电流由其下方的输入器件决定，只有其 $V_{GS}$ 会随之调整。

**常见错误：** 漏掉 $1+2g_{m1}R_{SS}$ 会高估共模电流。尾电流源电阻有限且两负载电阻有差异时，共模抑制比有限。
