# 详细步骤 - R140

**思路：** 带共源共栅负载的共源共栅级，其输出可以从两个 NMOS 过驱动电压之和（相对于地）摆动到 $V_{DD}$ 减去两个 PMOS 过驱动电压之和，因此 1.9 V 的摆幅确定了过驱动电压之和；而相同的 $W/L$ 和电流通过迁移率（mobility）之比确定了它们的比值。由过驱动电压可以求出 $W/L$、使各器件在摆幅两端恰好处于饱和区（saturation region）边缘的偏置电压，以及增益 $g_{m1}R_{out}$。

### 第 1 步 — 摆幅预算

采用平方律作直流设计，并用表值 $\lambda$ 估算小信号 $r_O$。主解把 1.9 V 作为最优偏置下的最大饱和摆幅，等价于取能达到该摆幅的最小公共 $W/L$。若 1.9 V 只是最低摆幅要求，较大的器件及有余量的偏置也可行，尺寸和偏置并不唯一。

四个晶体管的电流都是 0.5 mA：$M_1$ 为输入管；$M_2$ 为 NMOS 共源共栅管，栅极接 $V_{b1}$；$M_3$ 为 PMOS 共源共栅管，栅极接 $V_{b2}$；$M_4$ 为 PMOS 电流源（current source），栅极接 $V_{b3}$。最优偏置应使：

- 在最低输出处，$M_1$ 和 $M_2$ 位于线性区（triode region）边缘：$V_{out,min} = V_{ov1} + V_{ov2}$；
- 在最高输出处，$M_3$ 和 $M_4$ 位于边缘：$V_{out,max} = V_{DD} - |V_{ov3}| - |V_{ov4}|$。

阈值电压（threshold voltage）不出现在这里，因为饱和只要求 $V_{DS} \ge V_{ov}$。两个 NMOS 的过驱动电压相同，记为 $V_{ov,n}$，两个 PMOS 的过驱动电压也相同，记为 $|V_{ov,p}|$（$W/L$ 相同、电流相同、$\gamma = 0$）：

$$\text{摆幅} = V_{DD} - 2V_{ov,n} - 2|V_{ov,p}| = 1.9\ \mathrm{V},$$

$$2(V_{ov,n} + |V_{ov,p}|) = 3 - 1.9 = 1.1\ \mathrm{V}\quad\Longrightarrow\quad V_{ov,n} + |V_{ov,p}| = 0.55\ \mathrm{V}.$$

### 第 2 步 — 过驱动电压之比

表 2.1 给出栅氧厚度 $t_{ox} = 9\times 10^{-9}\ \mathrm{m}$，迁移率 $\mu_n = 350\ \mathrm{cm^2/(V\cdot s)} = 0.035\ \mathrm{m^2/(V\cdot s)}$、$\mu_p = 100\ \mathrm{cm^2/(V\cdot s)} = 0.010\ \mathrm{m^2/(V\cdot s)}$（按 $1\ \mathrm{cm^2} = 10^{-4}\ \mathrm{m^2}$ 换算）。取 $\varepsilon_0 = 8.854\times 10^{-12}\ \mathrm{F/m}$，得

$$C_{ox} \simeq \frac{3.9\varepsilon_0}{t_{ox}} = \frac{3.9(8.854\times 10^{-12}\ \mathrm{F/m})}{9\times 10^{-9}\ \mathrm{m}} \approx 3.837\times 10^{-3}\ \mathrm{F/m^2}\ (3.837\ \mathrm{fF/\mu m^2}),$$

由此得 $\mu_nC_{ox} \simeq 134.29\ \mu\mathrm{A/V^2}$、$\mu_pC_{ox} \simeq 38.37\ \mu\mathrm{A/V^2}$，两者比值即迁移率之比 $\mu_n/\mu_p = 350/100 = 3.5$。

在电流和 $W/L$ 都相同的条件下，

$$I_D = \tfrac12\mu_nC_{ox}\frac WL V_{ov,n}^2 = \tfrac12\mu_pC_{ox}\frac WL |V_{ov,p}|^2\quad\Longrightarrow\quad \frac{|V_{ov,p}|}{V_{ov,n}} = \sqrt{\frac{\mu_nC_{ox}}{\mu_pC_{ox}}} = \sqrt{3.5}\approx1.871 .$$

### 第 3 步 — 过驱动电压与 $W/L$

$$
\begin{aligned}
V_{ov,n}(1 + 1.871) &= 0.55\ \mathrm{V}\\
V_{ov,n} &= \frac{0.55}{2.871}\ \mathrm{V} = 0.1916\ \mathrm{V},\\
|V_{ov,p}| &= 0.55 - 0.1916 = 0.3584\ \mathrm{V},
\end{aligned}
$$

$$\frac WL = \frac{2I_D}{\mu_nC_{ox}V_{ov,n}^2} = \frac{1.0\ \mathrm{mA}}{(134.29\ \mu\mathrm{A/V^2})(0.1916\ \mathrm V)^2} \approx 203.$$

代入 PMOS 的过驱动和 $\mu_p C_{ox}$ 也得到 $W/L\approx203$。若 $L=0.5\ \mu\mathrm m$，四个器件均取 $W\approx101\ \mu\mathrm m$。

### 第 4 步 — 偏置电压

由 $\gamma = 0$ 及表 2.1 得 $V_{TH,n} = 0.7\ \mathrm{V}$、$|V_{TH,p}| = 0.8\ \mathrm{V}$。

$V_{b1}$（$M_2$ 的栅极）。在最低输出处，$M_1$ 恰好位于其饱和边界，$V_X = V_{ov1} = V_{ov,n}$（$X$ 为 $M_1$ 的漏极）：

$$V_{b1} = V_X + V_{GS2} = V_{ov,n} + (V_{TH,n} + V_{ov,n}) = 0.7 + 2(0.1916) = 1.083\ \mathrm{V}.$$

$M_2$ 保持饱和要求 $V_{out} \ge V_{b1} - V_{TH,n} = 2V_{ov,n}$，因此当 $V_{out} = 2(0.1916) = 0.383\ \mathrm{V}$ 时，$M_2$ 位于其饱和边界。

图中所示的辅助偏置 $V_{b3}$（$M_4$ 的栅极）由 $M_4$ 的源栅电压确定：

$$V_{b3} = V_{DD} - |V_{GS4}| = V_{DD} - (|V_{TH,p}| + |V_{ov,p}|) = 3 - (0.8 + 0.3584) = 1.842\ \mathrm{V}.$$

$V_{b2}$（$M_3$ 的栅极）。在最高输出处，$M_4$ 位于其饱和边界，因此 $M_4$ 与 $M_3$ 之间的节点 $Y$ 的电压为 $V_Y = V_{DD} - |V_{ov4}| = 3 - 0.3584 = 2.642\ \mathrm{V}$，且

$$V_{b2} = V_Y - |V_{GS3}| = V_{DD} - |V_{TH,p}| - 2|V_{ov,p}| = (3 - 0.3584) - (0.8 + 0.3584) = 1.483\ \mathrm{V}.$$

$M_3$ 保持饱和要求 $V_{out} \le V_{b2} + |V_{TH,p}| = V_{DD} - 2|V_{ov,p}|$。

范围验证：

$$
\begin{aligned}
V_{out,min} &= V_{b1} - V_{TH,n} = 2V_{ov,n} = 2(0.1916) = 0.383\ \mathrm{V},\\
V_{out,max} &= V_{b2} + |V_{TH,p}| = V_{DD} - 2|V_{ov,p}| = 3 - 2(0.3584) = 2.283\ \mathrm{V},\\
\text{摆幅} &= 2.283 - 0.383 = 1.900\ \mathrm{V}\ \checkmark
\end{aligned}
$$

例如 $W/L=300$ 时，按同一平方律得到最优饱和摆幅约 2.095 V。提高 $V_{b1}$ 约 0.195 V 会使低端输出裕量增加同样的量，从而也可得到约 1.9 V 的范围。

### 第 5 步 — 小信号参数（$L = 0.5$ μm）

表 2.1 中的 $\lambda_n = 0.1\ \mathrm{V^{-1}}$、$\lambda_p = 0.2\ \mathrm{V^{-1}}$ 对应 $L = 0.5\ \mu\mathrm{m}$ 沟道长度；同时因 $\gamma = 0$，有 $g_{mb2} = g_{mb3} = 0$。

$$g_{m,n} = \frac{2(0.5\ \mathrm{mA})}{0.1916\ \mathrm{V}} = 5.22\ \mathrm{mS},\qquad g_{m,p} = \frac{2(0.5\ \mathrm{mA})}{0.3584\ \mathrm{V}} = 2.79\ \mathrm{mS},$$

$$r_{O,n} = \frac{1}{(0.1\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})} = 20\ \mathrm{k\Omega},\qquad r_{O,p} = \frac{1}{(0.2\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})} = 10\ \mathrm{k\Omega}.$$

### 第 6 步 — 输出电阻（output resistance）与增益

由于 $g_{mb2} = g_{mb3} = 0$，上下两侧共源共栅输出电阻中均无体效应跨导项：

$$R_{down} = r_{O1} + r_{O2} + g_{m2}r_{O1}r_{O2} \approx g_{m2}r_{O2}r_{O1} = (5.22\ \mathrm{mS})(20\ \mathrm{k\Omega})(20\ \mathrm{k\Omega}) = 2.09\ \mathrm{M\Omega},$$

$$R_{up} = r_{O3} + r_{O4} + g_{m3}r_{O3}r_{O4} \approx g_{m3}r_{O3}r_{O4} = (2.79\ \mathrm{mS})(10\ \mathrm{k\Omega})(10\ \mathrm{k\Omega}) = 279\ \mathrm{k\Omega},$$

$$R_{out} = R_{down}\parallel R_{up} \approx \frac{(2.09)(0.279)}{2.09 + 0.279}\ \mathrm{M\Omega} = 246\ \mathrm{k\Omega}.$$

共源共栅结构基本上把 $M_1$ 的全部信号电流都送到输出端（$G_m \approx g_{m1}$），因此

$$|A_v| \approx g_{m1}R_{out} = (5.22\ \mathrm{mS})(246\ \mathrm{k\Omega}) \approx 1.28\times10^3 .$$

对于精确的短路跨导 $G_m$，令 $v_{out} = 0$（且 $g_{mb2} = 0$）时，从 $M_2$ 源极看入的输入电阻为 $1/(g_{m2} + r_{O2}^{-1})$，故 $M_1$ 的信号电流 $g_{m1}v_{in}$ 在节点 $X$ 处按 $r_{O1}$ 与 $1/(g_{m2} + r_{O2}^{-1})$ 分流：

$$G_m = g_{m1}\frac{r_{O1}}{r_{O1} + (g_{m2} + r_{O2}^{-1})^{-1}} = g_{m1}\frac{(g_{m2}r_{O2} + 1)r_{O1}}{r_{O1} + r_{O2} + g_{m2}r_{O1}r_{O2}} \approx 0.991\,g_{m1} \approx 5.171\ \mathrm{mS}.$$

保留各小项（$R_{down} \approx 2.13$ MΩ，$R_{up} \approx 299$ kΩ，$R_{out} \approx 262.2$ kΩ），则得到 $|A_v| = G_m R_{out} \approx 1.36\times10^3$（即 $A_v \approx -1.36\times10^3$）。无论哪种算法，

$$A_v \approx -1.3\times10^3 .$$

PMOS 一侧（279 kΩ）限制了 $R_{out}$：它的 $r_O$ 只有 NMOS 的一半，而且由于其过驱动电压较大，$g_m$ 也较低。

### 结果

- $V_{ov,n} = 0.192$ V，$|V_{ov,p}| = 0.358$ V，因此四个器件的 $W/L \approx 203$（例如 $L = 0.5$ μm 时 $W \approx 101$ μm）。
- $V_{b1}\approx1.08\ \mathrm V$（$M_2$ 栅极），$V_{b2}\approx1.48\ \mathrm V$（$M_3$ 栅极）。输出范围约为 0.38–2.28 V。
- 电压增益：$|A_v| \approx g_{m1}[(g_{m2}r_{O2}r_{O1})\parallel(g_{m3}r_{O3}r_{O4})] \approx 1.3\times10^3$（反相）。
