# 详细步骤 - grsim-06-22

输出摆幅指标与 100 mV 裕量规则共同确定允许的最大统一过驱动电压。给定偏置电流据此确定所有有源器件的 $W/L$，偏置电路则由电流密度相同的 $25\ \mu\mathrm{A}$ 支路构成。两只工作在线性区的器件先手算估算尺寸，再在 ngspice 中微调；同时用 ngspice 验证各管裕量、输出摆幅、空载开环直流增益，以及换用偏移阈值电压后的影响。当版图沟道长度 $L = 1\ \mu\mathrm{m}$、$L_d = 0.09\ \mu\mathrm{m}$、$X_d = 0$ 时：

$$
L_{\text{eff}} = L - 2L_d = 1 - 2(0.09) = 0.82\ \mu\mathrm{m},
$$

$$
\lambda_n = \frac{1}{L_{\text{eff}}}\frac{dX_d}{dV_{DS}}\bigg|_n = \frac{0.02}{0.82} = 0.0244\ \mathrm{V^{-1}}, \qquad
\lambda_p = \frac{1}{L_{\text{eff}}}\frac{dX_d}{dV_{DS}}\bigg|_p = \frac{0.04}{0.82} = 0.0488\ \mathrm{V^{-1}}.
$$

下文所有 $W/L$ 均为有效宽长比（$W/L_{\text{eff}}$），对应的版图宽度为 $W = 0.82\ \mu\mathrm{m} \times (W/L_{\text{eff}})$。

### 第 1 步 — 由输出摆幅确定过驱动电压

辅助放大器 $A_1$ 将 $M_4$ 的漏极钳位在 $V_{BIAS2}$，令 $V_I = 0$ 时满足 $V_{SD4} = |V_{ov}| + 0.1\ \mathrm{V}$。因此输出最高可上升至 $M_{4A}$ 进入饱和边缘（$V_{SD4A} = |V_{ov}|$）：

$$
V_{o,\max} = V_{DD} - (|V_{ov}| + 0.1\ \mathrm{V}) - |V_{ov}|.
$$

同理，$A_2$ 将 $M_{12}$ 的漏极钳位在 $V_{BIAS3} = -V_{SS} + (|V_{ov}| + 0.1\ \mathrm{V})$，故 $V_{o,\min} = -V_{SS} + (|V_{ov}| + 0.1\ \mathrm{V}) + |V_{ov}|$。代入 $V_{DD} = V_{SS} = 1.65\ \mathrm{V}$，峰峰值输出摆幅要求给出

$$
V_{o,\max} - V_{o,\min} = 3.3\ \mathrm{V} - 4|V_{ov}| - 0.2\ \mathrm{V} \ge 2.5\ \mathrm{V} \;\Rightarrow\; |V_{ov}| \le 0.15\ \mathrm{V}.
$$

选取摆幅允许的最大过驱动电压 $|V_{ov}| = 0.15\ \mathrm{V}$，既能使晶体管宽度最小，又能保持良好的强反型工作状态，此时输出范围为 $\pm 1.25\ \mathrm{V}$（峰峰值 $2.50\ \mathrm{V}$）。（辅助放大器输入对处更紧的裕量约束将在第 5 步讨论。）

### 第 2 步 — 器件尺寸

由平方律饱和区电流方程 $I_D = \tfrac{1}{2}\mu C_{ox}(W/L_{\text{eff}})V_{ov}^2$ 得 $W/L_{\text{eff}} = 2I_D/(\mu C_{ox}V_{ov}^2)$；例如 $100\ \mu\mathrm{A}$ 的 n 沟道管有 $W/L_{\text{eff}} = 2(100\ \mu\mathrm{A})/[(194\ \mu\mathrm{A/V^2})(0.15\ \mathrm{V})^2] = 45.8$，版图宽度 $W = 45.82 \times 0.82\ \mu\mathrm{m} = 37.6\ \mu\mathrm{m}$：

| 类型、电流 | $W/L_{\text{eff}}$ | 版图宽度 $W$（$\mu\mathrm{m}$） | 器件 |
|---|---|---|---|
| n，$100\ \mu\mathrm{A}$ | 45.8 | 37.6 | $M_{1A}$、$M_{2A}$、$M_{21}$、$M_{22}$、$M_{33}$、$M_{34}$ |
| n，$200\ \mu\mathrm{A}$ | 91.6 | 75.1 | $M_{11}$、$M_{12}$、$M_{25}$ |
| p，$100\ \mu\mathrm{A}$ | 137 | 112.7 | $M_1$–$M_4$、$M_{3A}$、$M_{4A}$、$M_{23}$、$M_{24}$、$M_{31}$、$M_{32}$ |
| p，$200\ \mu\mathrm{A}$ | 275 | 225.3 | $M_5$、$M_{35}$ |
| n，$25\ \mu\mathrm{A}$（偏置） | 11.5 | 9.39 | $M_{101}$–$M_{104}$、$M_{109}$、$M_{110}$、$M_{113}$ |
| p，$25\ \mu\mathrm{A}$（偏置） | 34.3 | 28.2 | $M_{105}$、$M_{107}$、$M_{108}$、$M_{111}$、$M_{112}$ |

各支路电流由折叠结构决定：$M_{11}$、$M_{12}$ 各吸收 $200\ \mu\mathrm{A}$，$M_1$、$M_2$ 各提供 $100\ \mu\mathrm{A}$，因此两条共源共栅支路（$M_{1A}$、$M_{2A}$、$M_3$、$M_4$、$M_{3A}$、$M_{4A}$）各流过 $100\ \mu\mathrm{A}$。每个辅助放大器的尾电流为 $200\ \mu\mathrm{A}$，左右两侧均分（各 $100\ \mu\mathrm{A}$）。

### 第 3 步 — 偏置电压与线性区器件

在 [图 4] 中，二极管连接的 $M_{102}$ 与 $M_{107}$ 与主电流源具有相同电流密度，忽略体效应可得

$$
V_{BIAS4} = -V_{SS} + V_{t0n} + |V_{ov}| = -1.65 + 0.85 = -0.80\ \mathrm{V}, \qquad
V_{BIAS1} = V_{DD} - |V_{t0p}| - |V_{ov}| = 1.65 - 0.85 = +0.80\ \mathrm{V}.
$$

$V_{BIAS2}$ 与 $V_{BIAS3}$ 分别取自线性区器件 $M_{106}$、$M_{114}$ 的漏极，须距各自电源轨 $|V_{ov}| + 0.1 = 0.25\ \mathrm{V}$：

$$
V_{BIAS2} = V_{DD} - 0.25\ \mathrm{V} = +1.40\ \mathrm{V}, \qquad
V_{BIAS3} = -V_{SS} + 0.25\ \mathrm{V} = -1.40\ \mathrm{V}.
$$

$M_{105}$ 与 $M_{106}$ 共栅且同流 $25\ \mu\mathrm{A}$。忽略体效应时 $V_{SG106} = V_{SD106} + V_{SG105}$，故 $M_{106}$ 的过驱动电压为 $|V_{ov}| + V_{SD106}$，其中 $V_{SD106} = 0.25\ \mathrm{V}$。令 $M_{105}$ 的饱和电流等于 $M_{106}$ 的线性区电流：

$$
\tfrac{1}{2}\left(\frac{W}{L_{\text{eff}}}\right)_{105}V_{ov}^2 = \left(\frac{W}{L_{\text{eff}}}\right)_{106}\left[(|V_{ov}| + V_{SD106})V_{SD106} - \tfrac{1}{2}V_{SD106}^2\right]
$$

$$
\Rightarrow \quad \frac{(W/L_{\text{eff}})_{106}}{(W/L_{\text{eff}})_{105}} = \frac{\tfrac{1}{2}(0.15)^2}{(0.15)(0.25) + \tfrac{1}{2}(0.25)^2} = \frac{0.01125}{0.06875} = 0.164.
$$

由此得手算估算 $(W/L_{\text{eff}})_{106} \approx 5.62$（$W_{106} \approx 4.61\ \mu\mathrm{m}$）；同理对 $M_{113}$/$M_{114}$ 得 $(W/L_{\text{eff}})_{114} \approx 1.87$（$W_{114} \approx 1.54\ \mu\mathrm{m}$）。在第 6 步计入体效应进行 SPICE 仿真时，$M_{105}$ 与 $M_{113}$ 的 $|V_t|$ 略有升高，会增大 $M_{106}$ 与 $M_{114}$ 的过驱动电压，从而使两者的实际所需宽度略小于手算值。

### 第 4 步 — 手算增益估算

由 $g_m = 2I_D/|V_{ov}|$ 与 $r_o = 1/(\lambda I_D)$：
- $100\ \mu\mathrm{A}$ 时：$g_m = 2(100\ \mu\mathrm{A})/(0.15\ \mathrm{V}) = 1.33\ \mathrm{mS}$，$r_{on} = 1/(0.0244\times 100\ \mu\mathrm{A}) = 410\ \mathrm{k}\Omega$，$r_{op} = 1/(0.0488\times 100\ \mu\mathrm{A}) = 205\ \mathrm{k}\Omega$。
- $200\ \mu\mathrm{A}$ 时：$r_{on} = 205\ \mathrm{k}\Omega$，因此 $r_{o2}\parallel r_{o12} = 205\ \mathrm{k}\Omega \parallel 205\ \mathrm{k}\Omega = 102.5\ \mathrm{k}\Omega$。

每个辅助放大器（auxiliary amplifier）均为电流镜负载差分对，其小信号电压增益为

$$
A_1 \approx A_2 \approx g_m(r_{on}\parallel r_{op}) = (1.33\ \mathrm{mS})(410\ \mathrm{k}\Omega \parallel 205\ \mathrm{k}\Omega) = (1.33\ \mathrm{mS})(136.7\ \mathrm{k}\Omega) = 182.
$$

共源共栅管周围的负反馈将其输出电阻放大约 $A + 1$ 倍（手算忽略 $g_{mb}$）：

$$
R_{up} \approx (A_1 + 1)g_{m4A}r_{o4A}r_{o4} = 183 \times (1.33\ \mathrm{mS})(205\ \mathrm{k}\Omega)^2 = 183 \times 56.0\ \mathrm{M}\Omega = 10.3\ \mathrm{G}\Omega,
$$

$$
R_{down} \approx (A_2 + 1)g_{m2A}r_{o2A}(r_{o2}\parallel r_{o12}) = 183 \times (1.33\ \mathrm{mS})(410\ \mathrm{k}\Omega)(102.5\ \mathrm{k}\Omega) = 183 \times 56.0\ \mathrm{M}\Omega = 10.3\ \mathrm{G}\Omega,
$$

$$
A_v \approx g_{m1}(R_{up}\parallel R_{down}) = (1.33\ \mathrm{mS})(5.13\ \mathrm{G}\Omega) = 6.8\times 10^6 \quad (137\ \mathrm{dB}),
$$

而没有有源共源共栅时仅为 $A_{v,0} \approx (1.33\ \mathrm{mS})(28.0\ \mathrm{M}\Omega) = 3.7\times 10^4$（$91\ \mathrm{dB}$）。

### 第 5 步 — 辅助放大器输入对的裕量分析

在 $A_1$ 中，两输入端位于 $V_{BIAS2} = V_{DD} - 0.25\ \mathrm{V} = +1.40\ \mathrm{V}$，输出端（$M_{4A}$ 的栅极）比 $s_4 \approx V_{BIAS2}$ 低一个 $V_{SG4A}$。因此 $M_{22}$ 的栅漏电压为

$$
V_{GD22} = V(s_4) - V(o_{1b}) = V_{SG4A} = |V_{tp4A}| + |V_{ov4A}|.
$$

饱和条件要求 $V_{DS22} - V_{ov22} = V_{tn22} - V_{GD22} \ge 0$，因此 $M_{22}$ 的饱和裕量为

$$
V_{DS22} - V_{ov22} = V_{tn22} - |V_{tp4A}| - |V_{ov4A}|.
$$

- **不计体效应时**：$V_{tn22} = |V_{tp4A}| = 0.70\ \mathrm{V}$，故 $V_{DS22} - V_{ov22} = -|V_{ov}| < 0$，$M_{22}$ 将进入线性区。
- **计入体效应时**（$\gamma = 0.25\ \mathrm{V^{1/2}}$，$2\phi_F = 0.66\ \mathrm{V}$，衬底接电源轨）：$M_{22}$ 源极高于 $-V_{SS}$ 约 $V_{SB22} \approx 2.00\ \mathrm{V}$，使 $V_{tn22}$ 升至 $0.70 + 0.25(\sqrt{0.66+2.00}-\sqrt{0.66}) = 0.904\ \mathrm{V}$；而 $M_{4A}$ 仅有 $V_{BS4A} \approx 0.25\ \mathrm{V}$，$|V_{tp4A}|$ 仅升至 $0.735\ \mathrm{V}$。在 $|V_{ov}| = 0.15\ \mathrm{V}$ 时，净饱和裕量只剩 $0.904 - 0.735 - 0.144 \approx 25\ \mathrm{mV}$。$A_2$ 中的 $M_{32}$ 为完全镜像对称的 p 沟道情形（裕量约 $24\ \mathrm{mV}$）。
- **$M_{22}$ 与 $M_{32}$ 能否也达到 $100\ \mathrm{mV}$ 裕量？**在 $|V_{ov}| = 0.15\ \mathrm{V}$ 下不能。但由于裕量 $V_{tn22} - |V_{tp4A}| - |V_{ov}|$ 会随 $|V_{ov}|$ 减小而增大（同时 $V_{SB22}$ 略增），若将统一过驱动电压降至 $|V_{ov}| \le 0.089\ \mathrm{V}$（例如 $|V_{ov}| = 0.08\ \mathrm{V}$，此时摆幅为 $2.78\ \mathrm{V}$，$M_{22}$ 与 $M_{32}$ 裕量约 $111\ \mathrm{mV}$），则全部 43 只工作在有源区的晶体管可同时严格满足 $100\ \mathrm{mV}$ 裕量，代价是器件宽度放大 $(0.15/0.08)^2 \approx 3.5$ 倍且工作点接近中/弱反型区。下文沿用摆幅限制下的标准教材设计 $|V_{ov}| = 0.15\ \mathrm{V}$。

### 第 6 步 — SPICE 验证：线性区器件宽度、裕量、摆幅与开环增益

在 ngspice 中采用 level-1 模型仿真完整电路：$V_{t0} = \pm 0.7\ \mathrm{V}$，$\gamma = 0.25\ \mathrm{V^{1/2}}$，$2\phi_F = 0.66\ \mathrm{V}$，$L_d = 0.09\ \mu\mathrm{m}$，$\lambda_n = 0.0244\ \mathrm{V^{-1}}$，$\lambda_p = 0.0488\ \mathrm{V^{-1}}$，所有衬底接电源轨。为在直流下建立 $V_I = 0$（$V_{out} \approx 0$）工作点且不在交流下负载约 $6\ \mathrm{G}\Omega$ 的输出节点，反馈回路采用超大电感 $L_f = 1\ \mathrm{TH}$（直流下为 $0\ \Omega$ 短路，$1\ \mathrm{Hz}$ 下感抗 $6.28\ \mathrm{T}\Omega \gg R_{out}$）与 $C_f = 1\ \mathrm{F}$（若误用 $1\ \mathrm{G}\Omega$ 反馈电阻，会把 $R_{out}$ 负载衰减近 $7$ 倍）：

```spice
* grsim-06-22 folded cascode with active cascodes (W in um, L = 1 um drawn)
.model nm nmos level=1 kp=194u  vto=0.7  gamma=0.25 phi=0.66 lambda=0.0244 ld=0.09u
.model pm pmos level=1 kp=64.7u vto=-0.7 gamma=0.25 phi=0.66 lambda=0.0488 ld=0.09u
VDD vdd 0 1.65
VSS vss 0 -1.65
IB   vdd  n1   25u
M101 n1   n1   b4   vss nm w=9.39u l=1u
M102 b4   b4   vss  vss nm w=9.39u l=1u
M104 n104 n1   n103 vss nm w=9.39u l=1u
M103 n103 b4   vss  vss nm w=9.39u l=1u
M105 n104 n104 b2   vdd pm w=28.2u l=1u
M106 b2   n104 vdd  vdd pm w=4.08u l=1u
M109 n108 n1   n110 vss nm w=9.39u l=1u
M110 n110 b4   vss  vss nm w=9.39u l=1u
M108 n108 n108 b1   vdd pm w=28.2u l=1u
M107 b1   b1   vdd  vdd pm w=28.2u l=1u
M111 n111 b1   vdd  vdd pm w=28.2u l=1u
M112 n113 n108 n111 vdd pm w=28.2u l=1u
M113 n113 n113 b3   vss nm w=9.39u l=1u
M114 b3   n113 vss  vss nm w=1.36u l=1u
M5  cs  b1  vdd vdd pm w=225.3u l=1u
M1  f1  inp cs  vdd pm w=112.7u l=1u
M2  f2  inm cs  vdd pm w=112.7u l=1u
M11 f1  b4  vss vss nm w=75.1u  l=1u
M12 f2  b4  vss vss nm w=75.1u  l=1u
M1A m   o2a f1  vss nm w=37.6u  l=1u
M2A out o2b f2  vss nm w=37.6u  l=1u
M3  s3  m   vdd vdd pm w=112.7u l=1u
M4  s4  m   vdd vdd pm w=112.7u l=1u
M3A m   o1a s3  vdd pm w=112.7u l=1u
M4A out o1b s4  vdd pm w=112.7u l=1u
.subckt amp1 p n o vdd vss b4
M21 x p  t   vss nm w=37.6u  l=1u
M22 o n  t   vss nm w=37.6u  l=1u
M23 x x  vdd vdd pm w=112.7u l=1u
M24 o x  vdd vdd pm w=112.7u l=1u
M25 t b4 vss vss nm w=75.1u  l=1u
.ends
.subckt amp2 p n o vdd vss b1
M35 t b1 vdd vdd pm w=225.3u l=1u
M31 x p  t   vdd pm w=112.7u l=1u
M32 o n  t   vdd pm w=112.7u l=1u
M33 x x  vss vss nm w=37.6u  l=1u
M34 o x  vss vss nm w=37.6u  l=1u
.ends
XA1a b2 s3 o1a vdd vss b4 amp1
XA1b b2 s4 o1b vdd vss b4 amp1
XA2a b3 f1 o2a vdd vss b1 amp2
XA2b b3 f2 o2b vdd vss b1 amp2
Vp inp 0 dc 0 ac 1
Lf out inm 1T
Cf inm 0 1
.ac lin 1 1 1
.end
```

对 $V_{SD106} = 0.25\ \mathrm{V}$ 与 $V_{DS114} = 0.25\ \mathrm{V}$ 求根，得 $W_{106} = 4.08\ \mu\mathrm{m}$、$W_{114} = 1.36\ \mu\mathrm{m}$，即 $(W/L_{\text{eff}})_{106} = 4.98$、$(W/L_{\text{eff}})_{114} = 1.66$。两者均为 $M_{105}$、$M_{113}$ 宽度的 $0.145$ 倍，低于手算比值 $0.164$，主要原因是 $M_{105}$ 与 $M_{113}$ 的**体效应**：两者 $|V_{SB}| = 0.25\ \mathrm{V}$ 使 $|V_t|$ 增大 $\Delta|V_t| = 35.4\ \mathrm{mV}$，第 3 步比值分母由 $0.06875$ 增至 $(0.15 + 0.0354)(0.25) + \tfrac{1}{2}(0.25)^2 = 0.0776\ \mathrm{V}^2$，对 NMOS 与 PMOS 同样预测出 $0.01125/0.0776 = 0.145$（仅沟道长度调制本身对该比值的影响只有约 $0.1\%$）。

$V_I = 0$ 时的工作点与小信号仿真结果：

| 量 | 手算 | ngspice |
|---|---|---|
| $V_{BIAS1}$、$V_{BIAS2}$、$V_{BIAS3}$、$V_{BIAS4}$（V） | 0.80，1.40，−1.40，−0.80 | 0.803，1.400，−1.400，−0.802 |
| $\lvert I_{D5}\rvert$、$I_{D11}/I_{D12}$、$I_{D25}$、$\lvert I_{D35}\rvert$（$\mu\mathrm{A}$） | 200，200，200，200 | 198.5，197.1，205.4，210.5 |
| 共源共栅支路电流（$\mu\mathrm{A}$） | 100 | 97.8 |
| 有源器件过驱动电压（V） | 0.15 | 0.142–0.153 |
| $\lvert V_{DS}\rvert - \lvert V_{ov}\rvert$，$M_3$、$M_4$、$M_{11}$、$M_{12}$（V） | 0.10 | 0.100–0.101 |
| $\lvert V_{DS}\rvert - \lvert V_{ov}\rvert$，$M_{22}$、$M_{32}$（每个副本）（V） | 约 0.025（计入体效应） | 0.023–0.026 |
| 其余有源器件的裕量（V） | $\ge 0.10$ | $\ge 0.30$ |
| 辅助放大器增益 $A_1$、$A_2$ | 182，182 | 187，181 |
| 开环输出电阻 $R_{out}$（$\mathrm{G}\Omega$） | 5.13 | 5.86 |
| $M_{2A}$、$M_{4A}$ 保持饱和的输出范围（V） | $\pm 1.25$ | $-1.25$ 至 $+1.25$（峰峰值 $2.50\ \mathrm{V}$） |
| 空载开环直流增益 $A_v$ | $6.8\times 10^6$（$137\ \mathrm{dB}$） | $8.22\times 10^6$（$138.3\ \mathrm{dB}$） |

除 $M_{106}$ 与 $M_{114}$ 外，所有晶体管都处于饱和区，过驱动电压集中在 $0.15\ \mathrm{V}$ 附近且满足 $\ge 100\ \mathrm{mV}$ 裕量要求，唯独 $M_{22}$ 与 $M_{32}$ 的裕量为 $23\text{–}26\ \mathrm{mV}$（如第 5 步所分析）。在保持 $V_I \approx 0$ 的条件下改变直流反馈参考电位扫描 $V_{out} \in [-1.25, +1.25]\ \mathrm{V}$ 时，$M_{2A}$ 与 $M_{4A}$ 全程保持饱和，开环增益稳定在 $8.04\text{–}8.35\times 10^6$（仅在超出 $\pm 1.254\ \mathrm{V}$ 后迅速跌落）。仿真空载开环增益（$8.22\times 10^6$，与精确 `.tf` 分析完全一致）略高于手算值（$6.8\times 10^6$），是因为 $M_1, M_2$ 的 $V_{SD} = 2.33\ \mathrm{V}$ 较大（经 $1+\lambda_p V_{SD}$ 使 $g_{m1}$ 增至 $1.40\ \mathrm{mS}$），共源共栅支路电流为 $97.8\ \mu\mathrm{A}$ 使 $r_o$ 略大且含 $g_{mb}$ 贡献，同时 $A_1 = 187$、$A_2 = 181$ 在饱和区内并无退化。

### 第 7 步 — $V_{t0} = 0.6\ \mathrm{V}$（n）与 $-0.8\ \mathrm{V}$（p）时的增益

仅修改 `.model` 语句中的零偏阈值电压（保持所有器件宽度与偏置电路不变）：

| 量 | $V_{t0} = \pm 0.7\ \mathrm{V}$ | $V_{t0} = 0.6\ \mathrm{V} / -0.8\ \mathrm{V}$ |
|---|---|---|
| 开环直流增益 $A_v$ | $8.22\times 10^6$（$138.3\ \mathrm{dB}$） | $1.34\times 10^5$（$102.6\ \mathrm{dB}$） |
| 输出电阻 $R_{out}$ | $5.86\ \mathrm{G}\Omega$ | $96.0\ \mathrm{M}\Omega$ |
| 辅助放大器增益 $A_1$ / $A_2$ | $187$ / $181$ | $0.38$ / $183$ |
| $M_{21}$（$A_1$ 中）：$V_{DS}$ / $V_{DS,sat}$ | $0.456$ / $0.151\ \mathrm{V}$（饱和） | $0.264$ / $0.151\ \mathrm{V}$（饱和） |
| $M_{22}$（$A_1$ 中）：$V_{DS}$ / $V_{DS,sat}$ | $0.175\text{–}0.178$ / $0.152\ \mathrm{V}$（饱和） | $0.061$ / $0.220\text{–}0.222\ \mathrm{V}$（线性区） |
| $M_{32}$（$A_2$ 中）：饱和裕量 | $0.023\text{–}0.025\ \mathrm{V}$ | $0.215\text{–}0.216\ \mathrm{V}$ |
| $M_3$、$M_4$：$V_{SD}$ | $0.248\ \mathrm{V}$ | $0.179\text{–}0.181\ \mathrm{V}$ |

开环直流增益骤降 **$61$ 倍（$35.7\ \mathrm{dB}$）**，由 $8.22\times 10^6$ 降至 $1.34\times 10^5$。由于 $|V_{t0p}|$ 升高到 $0.8\ \mathrm{V}$ 而 $V_{t0n}$ 降至 $0.6\ \mathrm{V}$，$M_{22}$ 的栅漏电压增大到 $V_{GD22} = |V_{tp4A}| + |V_{ov4A}| \approx 0.826 + 0.144 = 0.97\ \mathrm{V}$（不计 $M_{4A}$ 体效应时约 $0.95\ \mathrm{V}$），而计入体效应后 $M_{22}$ 的阈值降至 $V_{tn22} = 0.811\ \mathrm{V}$。于是 **$M_{22}$** 被推入深度线性区（$V_{DS22} = 0.061\ \mathrm{V} \ll V_{DS,sat22} = 0.221\ \mathrm{V}$，$r_{ds22} \approx 0.7\ \mathrm{k}\Omega$）；而 $M_{21}$ 因二极管连接的 $M_{23}$ 将其漏极拉在 $+0.70\ \mathrm{V}$，仍处于充裕的饱和区（$V_{DS21} = 0.264\ \mathrm{V} > 0.151\ \mathrm{V}$）。

随着 $M_{22}$ 进入深度线性区，$A_1$ 的电压增益由 $187$ 崩溃至 $0.38$。$A_1$ 随即无法再把 $M_3$、$M_4$ 的漏极钳位在 $V_{BIAS2} = 1.40\ \mathrm{V}$（其电位升至 $1.47\ \mathrm{V}$，使 $V_{SD3}$、$V_{SD4}$ 降至 $0.180\ \mathrm{V}$），$M_{3A}$、$M_{4A}$ 的增益提升（gain boosting）作用完全丧失。向上看的输出电阻退化为大致普通 p 沟道共源共栅的水平：

$$
R_{up} \approx \left[(1 + A_1)g_{m4A} + g_{mb4A}\right]r_{o4A}r_{o4} \approx 96\ \mathrm{M}\Omega,
$$

比 $R_{down} \approx 11\ \mathrm{G}\Omega$ 小约两个数量级。尽管 $A_2$ 一侧的裕量实际上有所改善（$V_{DG32}$ 降至约 $0.78\ \mathrm{V}$，远低于 $|V_{tp32}| \approx 1.00\ \mathrm{V}$，$M_{32}$ 裕量升至 $216\ \mathrm{mV}$，$A_2$ 升至 $183$），但总输出电阻 $R_{out} = R_{up}\parallel R_{down} \approx R_{up}$ 由退化的 p 侧决定，因此运放总增益降为 $g_{m1}R_{up} \approx 1.34\times 10^5$。
