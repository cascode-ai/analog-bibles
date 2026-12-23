# 详细步骤 - grsim-04-05

在 MOS 共源共栅电流镜中，$M_1$ 复制 $M_3$ 设定的基准电流，而 $M_2$（其栅极由二极管连接的叠接管 $M_4$–$M_3$ 固定在 $2V_{GS}$）将 $M_1$ 的漏极与输出端 $V_{OUT}$ 的变化隔离开来。$M_1$ 在 $M_2$ 源极呈现出输出电阻 $r_{o1}$，且本题忽略体效应（$\gamma = 0 \implies g_{mb2} = 0$），因此小信号输出电阻为带源极负反馈的共源共栅值 $R_o = r_{o2}(1 + g_{m2}r_{o1}) + r_{o1}$。下面依次计算器件参数、推导 $R_o$、确定 $I_{OUT}$–$V_{OUT}$ 曲线的两个转折点，并在 ngspice 中验证全部结果。

### 第 1 步 — 有效尺寸与小信号参数

计入横向扩散 $L_d = 0.09\ \mu\mathrm{m}$ 且取 $X_d = 0$，四个相同器件的有效沟道长度与宽长比为

$$
L_{\mathrm{eff}} = L_{\mathrm{drawn}} - 2L_d - X_d = 1 - 2(0.09) - 0 = 0.82\ \mu\mathrm{m}, \qquad
\frac{W}{L_{\mathrm{eff}}} = \frac{100}{0.82} = 121.95.
$$

在有源区且 $I_D = I_{IN} = 100\ \mu\mathrm{A}$ 时，由简化平方律 $I_D = \frac{1}{2}k'(W/L_{\mathrm{eff}})V_{ov}^2$（保留未舍入的中间值计算）得

$$
V_{ov} = \sqrt{\frac{2I_D}{k'(W/L_{\mathrm{eff}})}} = \sqrt{\frac{2(100\ \mu\mathrm{A})}{(194\ \mu\mathrm{A/V^2})(100/0.82)}} = 0.09194\ \mathrm{V} \approx 0.092\ \mathrm{V},
$$

$$
g_m = \frac{2I_D}{V_{ov}} = \sqrt{2k'\frac{W}{L_{\mathrm{eff}}}I_D} = 2.175\ \mathrm{mS}, \qquad
r_o = \frac{1}{\lambda I_D} = \frac{1}{(0.0244\ \mathrm{V^{-1}})(100\ \mu\mathrm{A})} = 409.8\ \mathrm{k\Omega} \approx 410\ \mathrm{k\Omega}.
$$

（若使用未舍入的 $\lambda = (dX_d/dV_{DS})/L_{\mathrm{eff}} = 0.02/0.82 = 0.02439\ \mathrm{V^{-1}}$，则 $r_o = 410.0\ \mathrm{k\Omega}$ 恰好精确。）

### 第 2 步 — 小信号输出电阻

在直流与低频下，MOSFET 栅极电流为零，因此施加在 $V_{OUT}$ 端的测试信号不会扰动偏置支路 $M_4$–$M_3$，$M_1$ 和 $M_2$ 的栅极均为精确交流地（$v_{g1} = v_{g2} = 0$）。由于 $v_{gs1} = 0$，$M_1$ 等效为接在 $M_2$ 源极与地之间的电阻 $r_{o1}$。

在 $M_2$ 漏极施加测试电压 $v_x$ 并注入测试电流 $i_x$，全部电流 $i_x$ 经 $M_2$ 源极流入 $r_{o1}$，使 $M_2$ 源极电位升高 $v_{s2} = i_x r_{o1}$，从而 $v_{gs2} = -i_x r_{o1}$。忽略体效应（$g_{mb2} = 0$），对 $M_2$ 漏极列 KCL：

$$
i_x = g_{m2}v_{gs2} + \frac{v_x - v_{s2}}{r_{o2}} = -g_{m2}r_{o1}i_x + \frac{v_x - i_x r_{o1}}{r_{o2}}.
$$

代入 $g_{m2}r_{o1} = (2.175\ \mathrm{mS})(409.8\ \mathrm{k\Omega}) = 891.5$，解得 $R_o = v_x / i_x$：

$$
R_o = r_{o2}(1 + g_{m2}r_{o1}) + r_{o1} = 409.8\ \mathrm{k\Omega}\,(1 + 891.5) + 409.8\ \mathrm{k\Omega} = 366.2\ \mathrm{M\Omega} \approx 366\ \mathrm{M\Omega},
$$

与共源共栅近似 $g_m r_o^2 = 365.4\ \mathrm{M\Omega}$ 非常接近（使用精确 $\lambda = 0.02/0.82\ \mathrm{V^{-1}}$ 时得 $R_o = 366.5\ \mathrm{M\Omega}$）。

### 第 3 步 — $I_{OUT}$–$V_{OUT}$ 特性的工作区与转折点

二极管连接的输入支路 $M_4$–$M_3$ 将 $M_1$ 栅极固定在 $V_{G1} = V_{GS} = V_t + V_{ov} = 0.692\ \mathrm{V}$，将 $M_2$ 栅极固定在 $V_{G2} = 2V_{GS} = 2(V_t + V_{ov}) = 1.384\ \mathrm{V}$。只要 $M_1$ 和 $M_2$ 均处于有源区，$M_1$ 的漏极就比 $V_{G2}$ 低一个 $V_{GS}$，即 $V_{DS1} = V_t + V_{ov} = 0.692\ \mathrm{V}$（与 $V_{DS3}$ 相等）。

1. **下转折点（$M_1$ 进入有源区，$V_{OUT} \approx 0.09\text{–}0.10\ \mathrm{V}$）：** $M_1$ 进入有源区需要 $V_{DS1} \ge V_{ov} \approx 0.092\ \mathrm{V}$。在此边界处，$M_2$ 深处线性区，其过驱动电压很大（$V_{GS2} - V_t = V_{G2} - V_{DS1} - V_t \approx 0.69\ \mathrm{V}$），导通电阻仅 $R_{\mathrm{on}2} \approx [k'(W/L_{\mathrm{eff}})(V_{GS2}-V_t)]^{-1} \approx 61\ \Omega$，因此 $M_2$ 仅分担 $V_{DS2} \approx 6\ \mathrm{mV}$ 的压降。于是 $M_1$ 在 $V_{OUT} = V_{ov} + V_{DS2} \approx 0.097\text{–}0.098\ \mathrm{V}$ 处进入有源区；低于此值时两管均在线性区，$I_{OUT}$ 从 $0$ 急剧上升。
2. **中间区域（$0.097\ \mathrm{V} < V_{OUT} < 0.782\ \mathrm{V}$）：** $M_1$ 处于有源区而 $M_2$ 仍在线性区。由于下拐点处 $V_{DS1}$ 由 $0.69\ \mathrm{V}$ 降至 $0.09\ \mathrm{V}$，沟道长度调制使 $I_{OUT}$ 降低约 $\lambda V_t/(1+\lambda V_{GS}) \approx 1.4\%$，降至 $98.6\ \mu\mathrm{A}$。随着 $V_{OUT}$ 在该区间升高，$V_{DS1}$ 经由 $M_2$ 较小的线性区导通电阻紧密跟随 $V_{OUT}$ 变化，故输出电阻接近简单电流镜的 $R_o \approx r_{o1} \approx 0.42\text{–}0.52\ \mathrm{M\Omega}$（斜率约 $2.3\ \mu\mathrm{A/V}$），$I_{OUT}$ 从 $98.6\ \mu\mathrm{A}$ 缓慢升至 $100.0\ \mu\mathrm{A}$。
3. **上转折点（$M_2$ 进入有源区，$V_{OUT(\min)} \approx 0.78\ \mathrm{V}$）：** $M_2$ 处于有源区要求 $V_{DS2} \ge V_{GS2} - V_t$，即 $V_{OUT} - V_{DS1} \ge V_{G2} - V_{DS1} - V_t$，直接化简得

$$
V_{OUT(\min)} = V_{G2} - V_t = V_t + 2V_{ov} = 0.6 + 2(0.0919) = 0.784\ \mathrm{V} \approx 0.78\ \mathrm{V}.
$$

高于 $0.78\ \mathrm{V}$ 后两管均处于有源区，$M_2$ 屏蔽 $M_1$ 的漏极，曲线在 $I_{OUT} \approx 100.0\ \mu\mathrm{A}$ 处呈平坦平台，手算斜率为 $1/R_o \approx 2.7\ \mathrm{nA/V}$。

### 第 4 步 — SPICE 验证

```spice
* grsim-04-05 MOS cascode current mirror
VDD  vdd 0 3
IIN  vdd g4 100u
M4   g4 g4 g3 0 nch W=100u L=0.82u
M3   g3 g3 0 0 nch W=100u L=0.82u
M2   out g4 d1 0 nch W=100u L=0.82u
M1   d1 g3 0 0 nch W=100u L=0.82u
VOUT out 0 2
.model nch nmos level=1 kp=194u vto=0.6 lambda=0.0244 gamma=0
.control
op
tf v(d1) VOUT
print all
dc VOUT 0 3 1m
let iout = -i(VOUT)
wrdata iv.txt iout
.endc
.end
```

直接输入有效长度 `L = 0.82u`（不设 `LD`）在 ngspice 中与输入版图长度 `L = 1u` 并在 `.model` 中设 `LD = 0.09u` 结果完全一致。`.tf` 在 `VOUT = 2 V` 处报告的输入电阻即为 $R_o$。

| 量 | 手算 | ngspice（Level-1） |
|---|---|---|
| $V_{G2} = 2V_{GS}$ | $1.384\ \mathrm{V}$ | $1.382\ \mathrm{V}$ |
| $V_{DS1}$（$V_{OUT} = 2\ \mathrm{V}$ 处） | $0.692\ \mathrm{V}$ | $0.692\ \mathrm{V}$ |
| 下 / 上转折点 | $0.092\text{–}0.098\ \mathrm{V}$ / $0.784\ \mathrm{V}$ | $0.097\ \mathrm{V}$ / $0.782\ \mathrm{V}$ |
| $R_o$（$V_{OUT} = 2\ \mathrm{V}$ 处） | $366\ \mathrm{M\Omega}$ | $390\ \mathrm{M\Omega}$（`.tf` 与 $1.5\text{–}2.5\ \mathrm{V}$ 斜率） |
| $V_{OUT} = 1 / 2 / 3\ \mathrm{V}$ 处的 $R_o$ | $366\ \mathrm{M\Omega}$ | $376 / 390 / 404\ \mathrm{M\Omega}$ |
| $0.09 / 0.097 / 0.2 / 0.782 / 2\ \mathrm{V}$ 处的 $I_{OUT}$ | — | $97.9 / 98.6 / 98.8 / 100.0 / 100.0\ \mu\mathrm{A}$ |

![MOS 共源共栅电流镜在 0 至 3 V 范围内的 ngspice IOUT–VOUT 特性曲线，标出 0.097 V 和 0.782 V 转折点及 100 μA 附近局部放大](/q/grsim-04-05/solution-iv.zh.svg)

在 $V_{OUT} = 2\ \mathrm{V}$ 处（$V_{DS1} = 0.692\ \mathrm{V}$，$V_{DS2} = 1.308\ \mathrm{V}$），仿真得到的 $R_o = 390.1\ \mathrm{M\Omega}$ 比简化手算（$366.2\ \mathrm{M\Omega}$）高 $6.5\%$。这直接来自 Level-1 电流方程 $I_D = \frac{1}{2}k'(W/L_{\mathrm{eff}})V_{ov}^2(1+\lambda V_{DS})$：在给定 $I_D$ 下，$r_o = (1+\lambda V_{DS})/(\lambda I_D)$ 按 $(1+\lambda V_{DS})$ 增大，而 $g_m = \sqrt{2k'(W/L_{\mathrm{eff}})I_D(1+\lambda V_{DS})}$ 按 $\sqrt{1+\lambda V_{DS}}$ 增大，因此主导项 $g_{m2}r_{o1}r_{o2}$ 被放大了

$$
(1+\lambda V_{DS1})(1+\lambda V_{DS2})^{3/2} = (1.0169)(1.0319)^{3/2} = 1.066 \quad (+6.6\%).
$$

基于同样原因，当 $V_{OUT}$（从而 $V_{DS2}$）从 $1\ \mathrm{V}$ 增至 $3\ \mathrm{V}$ 时，仿真 $R_o$ 从 $376\ \mathrm{M\Omega}$ 平滑增至 $404\ \mathrm{M\Omega}$。特性曲线及局部放大图清晰展示了三个工作区：$0.097\ \mathrm{V}$ 以下线性区急剧上升，$0.097\ \mathrm{V}$ 至 $0.782\ \mathrm{V}$ 之间由 $98.6\ \mu\mathrm{A}$ 缓升至 $100.0\ \mu\mathrm{A}$，以及 $0.782\ \mathrm{V}$ 以上平坦的共源共栅平台。
