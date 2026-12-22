# 详细步骤 - R366

**思路。** 先求出噪声指标所要求的 $g_{m2}$，再结合 $I_{D2} = 0.05\ \mathrm{mA}$ 求出 $M_2$ 的过驱动电压。$M_2$ 处于饱和区边缘时，输入节点的电压随之确定；再加上 $V_{GS1}$（计入 $M_1$ 的体效应），即得最小的 $V_b$。允许输出摆幅的下限由 $M_1$ 的饱和条件决定，上限由 $V_{DD}$ 决定。

### 第 1 步 — 噪声指标所要求的跨导（transconductance）

把输入节点（$M_1$ 的源极、$M_2$ 的漏极）记为 X。输入端开路时，在 X 点应用基尔霍夫电流定律（KCL），可知 $M_1$ 的沟道电流必须等于 $M_2$ 的噪声电流 $I_{n2}$：$M_1$ 自身的沟道噪声相互抵消，而 $I_{n2}$ 像输入电流一样经 $M_1$ 流入 $R_D$。由于 $C_0$ 将 $M_0$ 的噪声旁路到地，且共栅级的电流增益为 1（跨阻为 $R_D$），因此

$$\overline{I_{n,in}^2} = \frac{4kT}{R_D} + 4kT\gamma g_{m2}.$$

令 $M_2$ 贡献的均方根值为 $R_D$ 贡献的 $1/5$：

$$
\begin{aligned}
\sqrt{4kT\gamma g_{m2}} &= \frac{1}{5}\sqrt{\frac{4kT}{R_D}}\\
4kT\gamma g_{m2} &= \frac{1}{25}\cdot\frac{4kT}{R_D}\\
g_{m2} &= \frac{1}{25\gamma R_D} = \frac{1}{25\times\tfrac{2}{3}\times 1000\ \Omega} = 60\ \mu\mathrm{S}.
\end{aligned}
$$

由平方律关系 $g_m^2 = 2\mu_nC_{ox}(W/L)I_D$ 并代入 $I_{D2} = 0.05\ \mathrm{mA}$ 得：

$$\left(\frac{W}{L}\right)_2 = \frac{g_{m2}^2}{2\mu_nC_{ox}I_{D2}} = \frac{(60\ \mu\mathrm{S})^2}{2\,(134\ \mu\mathrm{A/V^2})(0.05\ \mathrm{mA})} = \frac{3.6\times 10^{-9}}{1.34\times 10^{-8}} = 0.269.$$

### 第 2 步 — $M_2$ 的过驱动电压与节点 X 的电压

由 $g_{m2} = 2I_{D2}/V_{ov2}$ 得：

$$V_{ov2} = \frac{2I_{D2}}{g_{m2}} = \frac{2\times 0.05\ \mathrm{mA}}{60\ \mu\mathrm{S}} = \frac{1\times 10^{-4}\ \mathrm{A}}{60\times 10^{-6}\ \mathrm{A/V}} = \frac{5}{3}\ \mathrm{V} \approx 1.67\ \mathrm{V}.$$

（验证：$\tfrac{1}{2}(134\ \mu\mathrm{A/V^2})(0.2687)(1.667\ \mathrm{V})^2 = 0.050\ \mathrm{mA}$；此外 $V_{GS2} = V_{TH0} + V_{ov2} = 0.7 + 1.667 = 2.37\ \mathrm{V} < V_{DD} = 3\ \mathrm{V}$，$M_0$–$M_2$ 电流镜偏置在 3 V 电源下留有充足余度。）

$M_2$ 的源极接地，漏极为 X，因此**在线性区边缘**有

$$V_X = V_{DS2} = V_{ov2} = \frac{5}{3}\ \mathrm{V} \approx 1.67\ \mathrm{V}.$$

$M_2$ 的源极和衬底都接地，因此它没有体效应。

### 第 3 步 — $M_1$ 的栅源电压

由 $(W/L)_1 = 50/0.5 = 100$ 及 $I_{D1} = 0.05\ \mathrm{mA}$ 得：

$$V_{ov1} = \sqrt{\frac{2I_{D1}}{\mu_nC_{ox}(W/L)_1}} = \sqrt{\frac{2\times 0.05\times 10^{-3}\ \mathrm{A}}{(134\times 10^{-6}\ \mathrm{A/V^2})(100)}} = \sqrt{0.007463\ \mathrm{V^2}} = 0.0864\ \mathrm{V}.$$

$M_1$ 的源极电压为 $V_X$，衬底接地，因此 $V_{SB1} = V_X = 5/3\ \mathrm{V} \approx 1.667\ \mathrm{V}$，且

$$V_{TH1} = V_{TH0} + \gamma_{body}\left(\sqrt{2|\phi_F| + V_{SB1}} - \sqrt{2|\phi_F|}\right).$$

使用未舍入的 $V_{SB1} = 5/3\ \mathrm{V}$ 计算：

$$
\begin{aligned}
\sqrt{2|\phi_F| + V_{SB1}} &= \sqrt{0.9 + \frac{5}{3}}\ \mathrm{V^{1/2}} = \sqrt{2.567}\ \mathrm{V^{1/2}} = 1.602\ \mathrm{V^{1/2}},\\
\sqrt{2|\phi_F|} &= \sqrt{0.9}\ \mathrm{V^{1/2}} = 0.949\ \mathrm{V^{1/2}},\\
V_{TH1} &= 0.7 + 0.45\,(1.6021 - 0.9487) = 0.7 + 0.45\times 0.6534 = 0.7 + 0.294 = 0.994\ \mathrm{V}.
\end{aligned}
$$

因此

$$V_{GS1} = V_{TH1} + V_{ov1} = 0.994 + 0.0864 = 1.080\ \mathrm{V} \approx 1.08\ \mathrm{V}$$

（若忽略体效应，则为 $0.7 + 0.0864 = 0.786\ \mathrm{V}$）。

### 第 4 步 — 最小 $V_b$

当 X 处于其允许的最低电压 $V_{ov2}$ 时，$V_b$ 取最小值：

$$V_{b,\min} = V_X + V_{GS1} = V_{ov2} + V_{TH1} + V_{ov1}.$$

$$
\begin{aligned}
\text{计入体效应：} \quad V_{b,\min} &= 1.667 + 0.994 + 0.0864 = 2.747\ \mathrm{V} \approx 2.75\ \mathrm{V},\\
\text{忽略体效应：} \quad V_{b,\min} &= 1.667 + 0.70 + 0.0864 = 2.453\ \mathrm{V} \approx 2.45\ \mathrm{V}.
\end{aligned}
$$

两种情况下 $V_{b,\min}$ 均低于 $V_{DD} = 3\ \mathrm{V}$（计入体效应时距 $V_{DD}$ 仍有 $0.25\ \mathrm{V}$ 余量），可由 3 V 片上电源直接提供偏置。

### 第 5 步 — 最大允许输出摆幅

**下限。** 当 $V_{out} - V_X \ge V_{ov1}$，即 $V_{out} \ge V_b - V_{TH1}$ 时，$M_1$ 保持饱和：

$$V_{out,\min} = V_{b,\min} - V_{TH1} = V_X + V_{ov1} = V_{ov2} + V_{ov1} = 1.667 + 0.0864 = 1.753\ \mathrm{V} \approx 1.75\ \mathrm{V}.$$

注意到 $V_{TH1}$ 在 $V_{b,\min} - V_{TH1}$ 中完全抵消，因此 $M_1$ 的体效应只会抬高 $V_{b,\min}$（从 $2.45\ \mathrm{V}$ 升至 $2.75\ \mathrm{V}$），不影响 $V_{out,\min}$ 与输出摆幅。

**上限。** 输出端经电阻负载 $R_D$ 接到电源，其电压不可能高于 $V_{out,\max} = V_{DD} = 3\ \mathrm{V}$。

**最大允许输出摆幅：**

$$V_{out,\max} - V_{out,\min} = V_{DD} - V_{ov1} - V_{ov2} = 3 - 0.0864 - 1.667 = 1.247\ \mathrm{V} \approx 1.25\ \mathrm{V}.$$

**静态工作点验证。** 静态输出电压为 $V_{out,Q} = V_{DD} - I_{D1}R_D = 3 - (0.05\ \mathrm{mA})(1\ \mathrm{k}\Omega) = 2.95\ \mathrm{V}$，落在 $[1.75\ \mathrm{V},\ 3\ \mathrm{V}]$ 之内（$V_{DS1,Q} = 2.95 - 1.667 = 1.283\ \mathrm{V} \gg V_{ov1} = 0.0864\ \mathrm{V}$），确认直流工作时 $M_1$ 和 $M_2$ 均处于饱和区。

### 第 6 步 — 噪声与电压余度的折中验证

要得到正的输出摆幅，需要 $V_{ov2} < V_{DD} - V_{ov1}$，即

$$g_{m2} = \frac{2I_D}{V_{ov2}} > \frac{2I_D}{V_{DD} - V_{ov1}} = \frac{0.1\ \mathrm{mA}}{3 - 0.0864\ \mathrm{V}} = 34.3\ \mu\mathrm{S}.$$

噪声要求所确定的 $g_{m2} = 60\ \mu\mathrm{S}$ 满足 $g_{m2} > 34.3\ \mu\mathrm{S}$，因而保留了 $1.25\ \mathrm{V}$ 的输出摆幅。即便在 $I_D = 0.05\ \mathrm{mA}$ 下，将 $M_2$ 的热噪声压低到 $R_D$ 噪声的五分之一仍需消耗 $V_{ov2} \approx 1.67\ \mathrm{V}$（超过 3 V 电源的一半），体现了电流源偏置中低噪声与电压余度（headroom）之间的直接折中。

### 结果

由 $g_{m2} = 1/(25\gamma R_D) = 60\ \mu\mathrm{S}$、$(W/L)_2 \approx 0.269$、$V_{ov2} = 2I_D/g_{m2} \approx 1.67\ \mathrm{V}$ 及 $V_{ov1} \approx 0.0864\ \mathrm{V}$，得

$$V_{b,\min} = V_{ov2} + V_{TH1} + V_{ov1} \approx 1.67 + 0.994 + 0.086 \approx 2.75\ \mathrm{V}$$

（若忽略 $M_1$ 的体效应，则约为 $2.45\ \mathrm{V}$）。

输出电压须保持在 $V_{out,\min} = V_{ov2} + V_{ov1} \approx 1.75\ \mathrm{V}$ 至 $V_{out,\max} = V_{DD} = 3\ \mathrm{V}$ 之间，因此**最大允许输出电压摆幅**为

$$V_{out,\max} - V_{out,\min} = V_{DD} - V_{ov1} - V_{ov2} \approx 1.25\ \mathrm{V}.$$

**常见错误。** 为 $M_2$ 随意假设一个“典型”的较小过驱动电压（如 $0.2\text{--}0.3\ \mathrm{V}$），或将 $1/5$ 比例误用于噪声*功率*而非均方根值（$g_{m2} = 300\ \mu\mathrm{S}$、$V_{ov2} \approx 0.333\ \mathrm{V}$、摆幅 $\approx 2.58\ \mathrm{V}$）。一旦 $g_{m2} = 60\ \mu\mathrm{S}$ 与 $I_{D2} = 0.05\ \mathrm{mA}$ 确定，$V_{ov2} = 2I_D/g_{m2} \approx 1.67\ \mathrm{V}$ 也随之确定。

**常见错误。** 忽略 $M_2$，把摆幅算成 $V_{DD} - V_{ov1} \approx 2.91\ \mathrm{V}$。$M_1$ 的源极电压一旦低于 $V_{ov2} \approx 1.67\ \mathrm{V}$，$M_2$ 就会进入线性区，因此 $V_{ov2}$ 直接叠加到最低输出电压上。

**常见错误。** 漏掉体效应公式中的 $-\sqrt{2|\phi_F|}$ 项，得到 $V_{TH1} \approx 1.42\ \mathrm{V}$ 和 $V_{b,\min} \approx 3.17\ \mathrm{V}$（从而误以为所需 $V_{b,\min}$ 超过 $V_{DD} = 3\ \mathrm{V}$）。
