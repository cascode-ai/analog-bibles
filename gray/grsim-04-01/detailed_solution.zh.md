# 详细步骤 - grsim-04-01

五个完全相同的 npn 晶体管共用同一个基射极电压，且均工作在正向放大区。两个二极管连接的输入管（$Q_1$、$Q_2$）和三个并联的输出管（$Q_3$–$Q_5$）构成 $3/2$ 的名义镜像比。厄利效应（Early effect）使 $I_{OUT}$ 随 $V_{OUT}$ 线性增大，输出电阻为三个输出管输出电阻的并联。手算忽略基极电流，SPICE 仿真则计入基极电流。

### 第 1 步 — 输入电流与 $V_{BE}$

忽略基极电流时，流经 $R = 10\ \mathrm{k\Omega}$ 的电流均分给二极管连接的输入管对 $Q_1$、$Q_2$：

$$
I_{IN} = \frac{V_{CC} - V_{BE}}{R} = 2I_{C1}.
$$

由于 $Q_1$、$Q_2$ 的 $V_{BC} = 0$，其集电极电流满足 $I_{C1} = I_S\exp(V_{BE}/V_T)$，即 $V_{BE} = V_T\ln(I_{C1}/I_S)$。从初值 $V_{BE} \approx 0.7\ \mathrm{V}$（$I_{IN} = 1.430\ \mathrm{mA}$，$I_{C1} = 0.715\ \mathrm{mA}$）出发，代入 $V_T = 26\ \mathrm{mV}$、$I_S = 5\times10^{-15}\ \mathrm{A}$ 迭代至收敛：

$$
V_{BE} = 26\ \mathrm{mV}\,\ln\frac{0.7166\ \mathrm{mA}}{5\times10^{-15}\ \mathrm{A}} = 0.6679\ \mathrm{V} \approx 0.668\ \mathrm{V},
$$

$$
I_{IN} = \frac{15\ \mathrm{V} - 0.6679\ \mathrm{V}}{10\ \mathrm{k\Omega}} = 1.4332\ \mathrm{mA} \approx 1.433\ \mathrm{mA}, \qquad I_{C1} = I_{C2} = 0.7166\ \mathrm{mA}.
$$

### 第 2 步 — 镜像比与输出电流

$Q_3$–$Q_5$ 与 $Q_1$、$Q_2$ 具有相同的 $V_{BE}$。当 $V_{OUT} = V_{BE}$（五个器件均有 $V_{BC} = 0$，无厄利失配）时，每个输出管同样流过 $I_{C1} = I_{IN}/2$，合计

$$
I_{OUT0} = I_{OUT}\big|_{V_{OUT}=V_{BE}} = 3I_{C1} = \frac{3}{2}I_{IN} = 2.1498\ \mathrm{mA} \approx 2.150\ \mathrm{mA}.
$$

计入标准 Gummel-Poon（以 $V_{BC}$ 为基准）形式的厄利效应 $I_C = I_S\exp(V_{BE}/V_T)(1 - V_{BC}/V_A) = I_S\exp(V_{BE}/V_T)[1 + (V_{CE} - V_{BE})/V_A]$，对 $Q_1$、$Q_2$ 有 $V_{BC} = 0$，对 $Q_3$–$Q_5$ 有 $V_{BC} = V_{BE} - V_{OUT}$，因此

$$
I_{OUT}(V_{OUT}) = I_{OUT0}\left(1 + \frac{V_{OUT} - V_{BE}}{V_A}\right).
$$

用未舍入的中间值 $I_{OUT0} = 2.1498\ \mathrm{mA}$、$V_{BE} = 0.6679\ \mathrm{V}$ 以及 $V_A = 130\ \mathrm{V}$ 计算：

- $V_{OUT} = 1\ \mathrm{V}$：$I_{OUT} = 2.1498\ \mathrm{mA}\,[1 + (1 - 0.6679)/130] = 2.1553\ \mathrm{mA} \approx 2.155\ \mathrm{mA}$。
- $V_{OUT} = 5\ \mathrm{V}$：$I_{OUT} = 2.1498\ \mathrm{mA}\,[1 + (5 - 0.6679)/130] = 2.2215\ \mathrm{mA} \approx 2.221\ \mathrm{mA}$。
- $V_{OUT} = 30\ \mathrm{V}$：$I_{OUT} = 2.1498\ \mathrm{mA}\,[1 + (30 - 0.6679)/130] = 2.6349\ \mathrm{mA} \approx 2.635\ \mathrm{mA}$。

（若改用教材中以 $V_{CE}$ 为基准的 $I_C \propto 1 + V_{CE}/V_A$ 模型，则得 $I_{OUT} = I_{OUT0}(1 + V_{OUT}/V_A)/(1 + V_{BE}/V_A)$，对应 $2.155$、$2.221$ 和 $2.632\ \mathrm{mA}$，即使在 $30\ \mathrm{V}$ 时差别也不足 $0.1\%$。）

### 第 3 步 — 输出电阻

在小信号等效电路中，$r_b = 0$ 且 $r_\mu \to \infty$，在输出端施加测试电压 $v_t$ 时不会有反馈电流耦合回公共基极节点（$v_b = 0$，从而 $v_{be3} = v_{be4} = v_{be5} = 0$，各受控源 $g_m v_{be} = 0$）。测试电流仅流经三个并联的输出电阻 $r_{o3}\parallel r_{o4}\parallel r_{o5}$。在固定 $V_{BE}$ 下对 $I_{OUT}(V_{OUT})$ 求导：

$$
\frac{1}{R_o} = \frac{\partial I_{OUT}}{\partial V_{OUT}} = \frac{I_{OUT0}}{V_A} = \frac{2.1498\ \mathrm{mA}}{130\ \mathrm{V}} = 16.54\ \mu\mathrm{A/V},
$$

$$
R_o = r_{o3}\parallel r_{o4}\parallel r_{o5} = \frac{V_A}{I_{OUT0}} = \frac{V_A + V_{OUT} - V_{BE}}{I_{OUT}} = \frac{130\ \mathrm{V}}{2.1498\ \mathrm{mA}} = 60.47\ \mathrm{k\Omega} \approx 60.5\ \mathrm{k\Omega}.
$$

由于在固定 $V_{BE}$ 下 $I_{OUT}(V_{OUT})$ 是 $V_{OUT}$ 的线性函数，$R_o$ 在整个正向放大区内保持恒定（若在较大 $V_{OUT}$ 处直接用局域电流套用简化式 $V_A/I_{OUT}$，则会漏掉精确分子 $V_A + V_{OUT} - V_{BE}$ 中的 $+V_{OUT}$ 项）。

### 第 4 步 — SPICE 验证

SPICE 仿真计入了手算中忽略的基极电流。当 $r_\mu \to \infty$ 时（在 Gummel-Poon 模型中，厄利因子 $1/q_b$ 仅调制 $I_C$，而 $I_B = (I_S/\beta_F)\exp(V_{BE}/V_T)$ 与 $V_{CE}$ 无关），五个晶体管抽取相同的基极电流 $I_B = I_{C1}/\beta_F$。对公共基极节点列写 KCL：

$$
I_{IN} = 2I_{C1} + 5I_B = 2I_{C1}\left(1 + \frac{2.5}{\beta_F}\right) \implies \frac{I_{C1}}{I_{IN}/2} = \frac{1}{1 + 2.5/\beta_F} = \frac{1}{1.0125} = 0.98765.
$$

因此，有限基极电流使 $I_{OUT0}$（及 $I_{OUT}$）降低 $1.23\%$，并使 $R_o = V_A/I_{OUT0}$ 按倒数因子 $1 + 2.5/\beta_F = 1.0125$ 增大（$60.47\ \mathrm{k\Omega} \times 1.0125 = 61.23\ \mathrm{k\Omega}$）。

```spice
* grsim-04-01 bipolar current mirror, ratio 3/2
VCC vcc 0 15
R   vcc b 10k
Q1  b b 0 npn
Q2  b b 0 npn
Q3  out b 0 npn
Q4  out b 0 npn
Q5  out b 0 npn
VOUT out 0 5
.model npn npn is=5e-15 bf=200 vaf=130
.control
dc VOUT 0 30 0.1
let iout = -i(VOUT)
wrdata iout.txt iout
.endc
.end
```

| $V_{OUT}$ | 手算 $I_{OUT}$（忽略 $I_B$） | 手算 / $(1 + 2.5/\beta_F)$ | ngspice $I_{OUT}$（$27\ ^\circ\mathrm{C}$） |
|---|---|---|---|
| $1\ \mathrm{V}$ | $2.155\ \mathrm{mA}$ | $2.129\ \mathrm{mA}$ | $2.129\ \mathrm{mA}$ |
| $5\ \mathrm{V}$ | $2.221\ \mathrm{mA}$ | $2.194\ \mathrm{mA}$ | $2.195\ \mathrm{mA}$ |
| $30\ \mathrm{V}$ | $2.635\ \mathrm{mA}$ | $2.602\ \mathrm{mA}$ | $2.603\ \mathrm{mA}$ |

小信号 `.tf` 分析与直流扫描求导均给出在 $V_{OUT} = 1\text{–}30\ \mathrm{V}$ 内**恒定**的斜率 $16.34\ \mu\mathrm{A/V}$ 与**恒定**的输出电阻 $R_o = 61.21\ \mathrm{k\Omega}$（约 $61.2\ \mathrm{k\Omega}$），与计入基极电流修正后的手算值 $61.23\ \mathrm{k\Omega}$ 吻合在 $0.03\%$ 以内。

为何 $27\ ^\circ\mathrm{C}$ 下的 ngspice 电流仍比 $I_{OUT,\mathrm{hand}}/(1 + 2.5/\beta_F)$ 略高 $+0.03\%$？在 SPICE 的 Gummel-Poon 模型中（默认 `VAR` $\to \infty$、`IKF` $\to \infty$），厄利因子为 $1/q_b = 1 - V_{BC}/V_{AF} = 1 + (V_{CE} - V_{BE})/V_{AF}$，因此 $Q_1$、$Q_2$（$V_{BC} = 0$）满足 $q_b = 1$，$Q_3$–$Q_5$ 则与第 2 步的 $1 + (V_{OUT} - V_{BE})/V_A$ 公式完全一致。这 $+0.03\%$ 的微小残差实际来自**温度**：ngspice 默认 $T = 27\ ^\circ\mathrm{C}$（$300.15\ \mathrm{K}$），对应热电压 $V_T = kT/q = 25.865\ \mathrm{mV}$ 而非题给 $26\ \mathrm{mV}$，使 $V_{BE}$ 降低约 $3.8\ \mathrm{mV}$（降至 $0.6641\ \mathrm{V}$，其中含有限 $I_B$ 带来的 $-0.32\ \mathrm{mV}$ 偏移），导致 $I_{IN}$ 略微增大（至 $1.4336\ \mathrm{mA}$，$+0.026\%$）且 $V_{OUT} - V_{BE}$ 增大 $3.8\ \mathrm{mV}$。若设置 `.options temp=28.57 tnom=28.57`（使 $V_T = 26.00\ \mathrm{mV}$），ngspice 给出 $2.1288$、$2.1941$、$2.6024\ \mathrm{mA}$ 与 $R_o = 61.22\ \mathrm{k\Omega}$，与 $I_{OUT,\mathrm{hand}}/1.0125$ 的偏差缩至 $0.003\%$ 以内。
