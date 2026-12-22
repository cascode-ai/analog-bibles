# 详细步骤 - A170

在一级近似下（要求 $g_{m2}r_{ds1}\gg 1$ 且 $R_{\mathrm{cascode}}\gg r_{ds3}$），共源共栅放大器的电压增益为 $-g_{m1}r_{ds3}$，即有效跨导 $G_m\approx g_{m1}$ 且输出电阻主要由负载 M3 决定。增加的电流源使 M1 的电流大于 M2、M3 的电流，于是 $g_{m1}$ 增大而 $r_{ds3}$ 不变。先用各自的电流写出一级近似增益，与电流为 $I_{D2}$ 的原放大器比较，再检验 $r_{ds1}$ 骤降对输出电阻和精确小信号增益的影响。

### 第 1 步 — 增加电流源后的增益

在 M1–M2 之间的节点由基尔霍夫电流定律（KCL）得 $I_{D1}=I_{D2}+I_{D4}$，因此 M2 和 M3 流过 $I_{D2}=I_{D1}-I_{D4}$。由 $g_m=\sqrt{2K'(W/L)I_D}$、$g_{ds}=\lambda I_D$，并与前面一样取 $R_{out}\approx r_{ds3}$：

$$
A_v\approx-\frac{g_{m1}}{g_{ds3}}=-\frac{\sqrt{2K'_1(W_1/L_1)I_{D1}}}{\lambda_3(I_{D1}-I_{D4})}.
$$

分子随 M1 的电流变化，分母只随 M3 的电流变化。

### 第 2 步 — 增益提高倍数与所需电流

原放大器中所有电流都等于 $I_{D2}$，即 $A_{v0}=-\sqrt{2K'_1(W_1/L_1)I_{D2}}/(\lambda_3I_{D2})$。保持 $I_{D2}$ 不变，比值为

$$
\frac{A_v}{A_{v0}}=\sqrt{\frac{I_{D1}}{I_{D2}}}=\sqrt{1+\frac{I_{D4}}{I_{D2}}} .
$$

提高到 10 倍要求 $I_{D1}/I_{D2}=100$；取 $I_{D2}=10\ \mu$A，

$$
I_{D1}=1\ \mathrm{mA},\qquad I_{D4}=I_{D1}-I_{D2}=99I_{D2}=990\ \mu\mathrm A .
$$

由于 $g_m\propto\sqrt{I_D}$，增益提高 10 倍要以 M1 电流增大 100 倍为代价。

### 第 3 步 — 对输出电阻与精确增益的影响

输出电阻是负载与共源共栅支路的并联：

$$
R_{out}=r_{ds3}\parallel R_{\mathrm{cascode}}, \qquad R_{\mathrm{cascode}}=r_{ds1}+r_{ds2}+g_{m2}r_{ds1}r_{ds2}.
$$

在保持 $I_{D2}$ 不变并将 $I_{D1}$ 增大到 100 倍时，$g_{m2}$、$r_{ds2}$ 和 $r_{ds3}=1/(\lambda_3I_{D2})$ 不变，而 $r_{ds1}=1/(\lambda_1I_{D1})$ 减小到 1/100。因此共源共栅增阻项 $g_{m2}r_{ds1}r_{ds2}$ 减小 100 倍：当 $g_{m2}r_{ds1}\gg 1$ 仍成立时，支路电阻 $R_{\mathrm{cascode}}$ 近似同步减小 100 倍；但一旦 $g_{m2}r_{ds1}$ 降至接近 1，恒定的 $r_{ds2}$ 项便不可忽略，且 $R_{\mathrm{cascode}}$ 不会低于 $r_{ds2}$。只要 $R_{\mathrm{cascode}}\gg r_{ds3}$，$R_{out}\approx r_{ds3}$ 就基本不变；否则 $R_{out}$ 下降。在 $I_{D2}$ 保持 $10\ \mu\mathrm{A}$ 的情况下，输出电阻不可能增大。

但要准确评估实际实现的增益，仅看 $R_{out}$ 还不够，因为 $r_{ds1}$ 骤降还会在节点 1 处分流信号电流，降低短路跨导 $G_m$。忽略体效应时，精确小信号电压增益为

$$
A_v=-G_m R_{out}=-g_{m1}\frac{r_{ds1}}{r_{ds1}+R_{s2}}\,r_{ds3},
$$

其中

$$
G_m=g_{m1}\frac{g_{m2}+g_{ds2}}{g_{m2}+g_{ds2}+g_{ds1}},
\qquad
R_{s2}=\frac{r_{ds2}+r_{ds3}}{1+g_{m2}r_{ds2}}\approx\frac{1}{g_{m2}}+\frac{r_{ds3}}{g_{m2}r_{ds2}}.
$$

从物理上看，小信号电流 $g_{m1}v_{\mathrm{in}}$ 在节点 1 处经对地的 $r_{ds1}$ 与从 M2 源极看进去的输入电阻 $R_{s2}$（[图 1]）分流，只有进入 M2 源极的那部分电流才会从 M2 漏极流出并作用于 $r_{ds3}$。因此，要获得接近满额 10 倍的增益提升，不仅要求 $R_{\mathrm{cascode}}\gg r_{ds3}$（保证 $R_{out}\approx r_{ds3}$），还必须满足 $g_{m2}r_{ds1}\gg 1$（保证 $G_m\approx g_{m1}$），两者等价地合为 $r_{ds1}\gg R_{s2}$。此外，所加电流源 $I_{D4}$ 自身的有限输出电阻与 $r_{ds1}$ 并联，会进一步降低 $R_{out}$ 和 $G_m$。

例如，取所有 $W/L=1$、$K'_n=110\ \mu\mathrm{A/V^2}$、$\lambda_1=\lambda_2=0.04\ \mathrm{V}^{-1}$、$\lambda_3=0.05\ \mathrm{V}^{-1}$、$I_{D2}=10\ \mu\mathrm{A}$：
- 保持不变的 M2/M3 参数：$g_{m2}=\sqrt{2(110\ \mu\mathrm{A/V^2})(1)(10\ \mu\mathrm{A})}=46.9\ \mu\mathrm{S}$（$1/g_{m2}=21.3\ \mathrm{k}\Omega$），$r_{ds2}=2.50\ \mathrm{M}\Omega$，$r_{ds3}=2.00\ \mathrm{M}\Omega$，$R_{s2}=(2.50+2.00)\ \mathrm{M}\Omega/(1+117.3)=38.1\ \mathrm{k}\Omega$。
- 基准情形（$I_{D4}=0$，$I_{D1}=10\ \mu\mathrm{A}$）：$g_{m1}=46.9\ \mu\mathrm{S}$，$r_{ds1}=2.50\ \mathrm{M}\Omega$，$g_{m2}r_{ds1}=117.3\gg 1$。由此得 $R_{\mathrm{cascode}}=2.50+2.50+293.2\approx 298\ \mathrm{M}\Omega$，$R_{out}=2.00\parallel 298=1.99\ \mathrm{M}\Omega$，$G_m/g_{m1}=0.992$，精确增益 $A_{v0}=-G_m R_{out}=-92.4$。
- 加入 $I_{D4}=990\ \mu\mathrm{A}$ 后（$I_{D1}=1\ \mathrm{mA}$）：$g_{m1}=469\ \mu\mathrm{S}$（增大 10 倍），而 $r_{ds1}$ 减小 100 倍至 $25.0\ \mathrm{k}\Omega$。增阻项 $g_{m2}r_{ds1}r_{ds2}$ 从 $293\ \mathrm{M}\Omega$ 减小 100 倍至 $2.93\ \mathrm{M}\Omega$，但由于 $r_{ds2}=2.50\ \mathrm{M}\Omega$ 不变，共源共栅支路电阻 $R_{\mathrm{cascode}}=0.025+2.50+2.93=5.46\ \mathrm{M}\Omega$（约降 55 倍，而非 100 倍），使 $R_{out}$ 从 $1.99\ \mathrm{M}\Omega$ 降至 $1.46\ \mathrm{M}\Omega$。与此同时，$g_{m2}r_{ds1}=1.17$（$r_{ds1}=25.0\ \mathrm{k}\Omega$ 与 $1/g_{m2}=21.3\ \mathrm{k}\Omega$ 同量级），使 $G_m/g_{m1}$ 从 $0.992$ 降至 $0.542$（等价地 $r_{ds1}/(r_{ds1}+R_{s2})=25.0/(25.0+38.1)=0.397$）。精确增益仅从 $-92.4$ 增至 $-372$，实际仅提高约 $372/92.4\approx 4.0$ 倍（精确值 4.03 倍），远低于 10 倍。

若改为在相同的 $I_{D1}$ 下比较（原放大器工作在 100 µA，再用 90 µA 的电流源把 $I_{D2}$ 降到 10 µA），由第 1 步得比值为 $I_{D1}/I_{D2}=10$，即 $I_{D4}=90\ \mu\mathrm{A}$；按这种理解，增益的提高来自 $R_{out}\approx r_{ds3}=1/(\lambda_3I_{D2})$ 增大到 10 倍。
