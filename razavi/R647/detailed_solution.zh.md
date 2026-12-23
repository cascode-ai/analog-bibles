# 详细步骤 - R647

**思路。** 把电感的品质因数（quality factor）换算为跨接在每个谐振回路两端的等效并联电阻 $R_P$。在稳态下，交叉耦合对把全部尾电流来回切换，因此每个谐振回路都由在 0 与 $I_{SS}$ 之间变化的方波电流驱动；谐振回路只让其基波通过，基波幅度为 $(2/\pi)I_{SS}$，并经 $R_P$ 转换为电压。

### 第 1 步 — 谐振回路的等效并联电阻

在 $f = 1$ GHz（$\omega = 2\pi f = 2\pi\times10^9\ \mathrm{rad/s}$）处，5 nH 电感的感抗为

$$\omega L_P = (2\pi\times10^9\ \mathrm{rad/s})(5\times10^{-9}\ \mathrm{H}) = 10\pi\ \Omega \approx 31.42\ \Omega.$$

对题给 $L_P = 5$ nH 与 $Q = 4$ 有两种紧密相关的理解：

1. **并联电感模型（$L_P = 5$ nH 即为谐振回路的并联等效电感）。** 按并联 $L_P$–$R_P$ 支路的品质因数定义 $Q = R_P/(\omega L_P)$，直接得到精确的等效并联电阻

$$R_P = Q\,\omega L_P = 4\times10\pi\ \Omega = 40\pi\ \Omega \approx 125.7\ \Omega \approx 126\ \Omega$$

（其等效串联支路参数为 $L_S = L_P Q^2/(1 + Q^2) \approx 4.71$ nH、$R_S = R_P/(1 + Q^2) \approx 7.39\ \Omega$）。

2. **串联电感模型（5 nH 为物理串联电感 $L_S$）。** 此时由 $Q = \omega L_S/R_S$ 得到串联损耗电阻

$$R_S = \frac{\omega L_S}{Q} = \frac{10\pi\ \Omega}{4} \approx 7.854\ \Omega.$$

在谐振频率附近，$R_S$–$L_S$ 串联支路精确等效于 $L_{P,eq} = L_S(1 + Q^{-2}) = 5\ \mathrm{nH}\times(17/16) \approx 5.31$ nH 与

$$R_P = R_S(1 + Q^2) = (7.854\ \Omega)(1 + 16) = 42.5\pi\ \Omega \approx 133.5\ \Omega \approx 134\ \Omega$$

并联；而采用常见的高 $Q$ 近似（$1 + Q^2 \approx Q^2$）则回到 $L_{P,eq} \approx L_S = 5$ nH 与 $R_P \approx Q^2R_S = Q\,\omega L_S \approx 125.7\ \Omega \approx 126\ \Omega$。

下文采用 $R_P = Q\omega L_P = 40\pi\ \Omega \approx 126\ \Omega$，同时注明精确串并联换算（$R_P \approx 133.5\ \Omega$）使结果增大 $6.25\%$。由于只考虑电感损耗，$R_P$ 是每个谐振回路中唯一的损耗。

### 第 2 步 — 稳态下的漏极电流

由于 $I_{D1} + I_{D2} = I_{SS} = 1$ mA，振荡建立后，$V_X - V_Y$ 每半个周期都把几乎全部 $I_{SS}$ 导向一个晶体管，因此每个漏极电流近似为在 0 与 $I_{SS}$ 之间变化的方波：

$$I_{D1}(t) \approx \frac{I_{SS}}{2} + \frac{2I_{SS}}{\pi}\left[\cos\omega t - \frac13\cos3\omega t + \frac15\cos5\omega t - \dots\right],$$

且 $I_{D2}(t) = I_{SS} - I_{D1}(t)$。基波幅度为 $\frac4\pi\cdot\frac{I_{SS}}{2} = \frac{2}{\pi}I_{SS}$：

$$I_1 = \frac{2}{\pi}(1\ \mathrm{mA}) = 0.637\ \mathrm{mA}.$$

### 第 3 步 — 从电流到电压：谐振回路的滤波作用

每个谐振回路由其漏极电流驱动；图中画出了一侧：$i_{D1}(t)$ 从 X 抽取电流，X 经 $L_P$ 和 $R_P$ 接到 $V_{DD}$，并有对地的节点电容（寄生电容加变容二极管）：

<!-- diagram: diagram-01.cir -->

直流分量（$I_{SS}/2$）流过理想并联模型电感时不产生压降，因此 X 和 Y 以 $V_{DD}$ 为中心（即使按物理串联电阻模型计入直流压降，$(I_{SS}/2)R_S \approx (0.5\ \mathrm{mA})(7.85\ \Omega) \approx 3.9\ \mathrm{mV}$，相对 $V_{DD}$ 也可忽略）。在 1 GHz 的谐振频率处，$L_P$ 与节点电容相互抵消，谐振回路阻抗为 $R_P$；而在各次谐波处，电容对电流起旁路作用，几乎不产生电压（在 $Q = 4$ 时，三次谐波处 $|Z(3\omega)|/R_P = [1 + Q^2(3 - 1/3)^2]^{-1/2} \approx 0.093$，故三次谐波电压仅约为基波的 $\frac{1}{3}\times 9.3\% \approx 3.1\%$）。因此每个节点的幅度为

$$A = I_1R_P = \frac{2}{\pi}I_{SS}(Q\cdot 2\pi f L_P) = 4 I_{SS} Q f L_P = (0.637\ \mathrm{mA})(125.7\ \Omega) = 80.0\ \mathrm{mV},$$

$$V_X(t) \approx V_{DD} - A\cos\omega t, \qquad V_Y(t) \approx V_{DD} + A\cos\omega t .$$

### 第 4 步 — 单端摆幅与差分摆幅

X 和 Y 反向运动：

| 物理量 | 幅度（峰值） | 峰峰值 |
|---|---|---|
| 每个节点，$V_X$ 或 $V_Y$ | ≈ 80 mV | ≈ 160 mV |
| 差分，$V_X - V_Y$ | ≈ 160 mV | ≈ 320 mV |

（若采用精确串并联换算值 $R_P = 42.5\pi\ \Omega \approx 133.5\ \Omega$，各项均为原来的 $17/16 = 1.0625$ 倍，即增大 $6.25\%$：单端幅度为 $85$ mV，差分幅度或单端峰峰值为 $170$ mV，差分峰峰值为 $340$ mV。）

### 第 5 步 — 合理性与局限

- **为什么摆幅这么小？** $Q = 4$ 时谐振回路电阻只有 $126\ \Omega$；对于相同的电流，$Q$ 值更高的电感会给出成比例增大的 $R_P$ 和摆幅。
- **起振。** 振荡器需要 $g_mR_P \ge 1$，即每个晶体管在 $I_D = 0.5$ mA 时 $g_m \ge 1/(125.7\ \Omega) \approx 7.96$ mS。在平方律饱和模型下，这给出了平衡态过驱动电压的上限：$(V_{GS} - V_{TH})_{eq} = 2I_D/g_m \le 1\ \mathrm{mA}/7.96\ \mathrm{mS} \approx 0.126$ V（器件很宽）。
- **切换是否完全？** 平方律差分对实现完全电流导向需要 $|V_X - V_Y| \ge \sqrt{2}\,(V_{GS} - V_{TH})_{eq}$。刚好在 $g_mR_P = 1$ 起振边界处，该阈值为 $\sqrt{2}\times 0.126 \approx 0.178$ V（$\approx 0.18$ V），已超过估算的 160 mV 差分幅度；若留出工程起振裕度（$g_mR_P \approx 1.5\text{–}2$，即 $g_m \approx 12\text{–}16$ mS、$g_m/I_D \approx 24\text{–}32\ \mathrm{V}^{-1}$），过驱动电压虽然降至 0.126 V 以下，但晶体管会进入中/弱反型区，差分切换过渡宽度仍约为 $4nV_T \approx 0.13$ V（取 $n \approx 1.3$），依然占 160 mV 差分峰值的很大比例。因此切换只是部分完成而非理想陡峭方波，实际基波电流和摆幅会略小于 80 mV 的理想上限估算（变容二极管和晶体管的损耗还会使其进一步减小）。

因此，每个节点约 80 mV 的估算值是一个量级正确、偏上限的数值。

### 结果

$$R_P \approx Q\,\omega L_P = 4\times2\pi(10^9)(5\ \mathrm{nH}) \approx 126\ \Omega,$$

尾电流完全切换时，每个漏极电流都是 0 到 1 mA 的方波，其基波幅度为 $(2/\pi)I_{SS} = 0.64$ mA。谐振回路把它转换为每个节点

$$A \approx \frac{2}{\pi}I_{SS}R_P \approx 80\ \mathrm{mV}$$

的幅度（峰峰值 ≈ 160 mV），在 $V_{DD}$ 附近作正弦变化。差分输出 $V_X - V_Y$ 的幅度约为 $(4/\pi)I_{SS}R_P \approx 160$ mV（峰峰值 ≈ 320 mV）。

**常见错误。** 把谐振回路电阻取为串联电阻 $\omega L_P/Q \approx 7.9\ \Omega$，或取为 $Q^2\omega L_P$。谐振时的损耗应由并联电阻 $R_P = Q\omega L_P \approx 126\ \Omega$ 表示。

**常见错误。** 把 $I_{SS}R_P \approx 126$ mV 当作单端幅度。在 0 与 $I_{SS}$ 之间切换的电流，其基波只有 $(2/\pi)I_{SS}$，而只有基波才会在谐振回路上产生电压。

**常见错误。** 答案含义不明确：单端幅度（80 mV）、差分幅度（160 mV）以及峰峰值（160 mV 和 320 mV）之间相差 2 倍，因此必须注明所给的是哪个量。
