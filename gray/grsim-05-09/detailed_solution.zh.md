# 详细步骤 - grsim-05-09

令两个饱和器件的漏极电流相等，即可求得大信号传输函数 $V_o(V_i)$。由于两管的 $k'W/L$ 相同且 $\lambda = 0$，平方律相互抵消，只剩 $M_2$ 的体效应（body effect），它使 $V_o$ 恰好成为 $V_i$ 的二次函数。由其泰勒系数即可求出 $HD_2$，再用 level-1 ngspice 直流扫描与瞬态傅里叶分析逐项验证。

### 第 1 步 — 由漏极电流相等求传输函数

饱和区中（$\lambda = 0$），平方律模型给出 $I_D = \frac{1}{2}k'\frac{W}{L}(V_{GS} - V_t)^2$。对 $M_1$，$V_{GS1} = V_i$，$V_{SB1} = 0$，故 $V_{t1} = V_{t10} = 0.6\ \mathrm{V}$。$M_2$ 的栅极与源极相连，故 $V_{GS2} = 0$，而其源极比接地的衬底高 $V_o$，故 $V_{SB2} = V_o$：

$$
V_{t2}(V_o) = V_{t20} + \gamma\left(\sqrt{2\phi_f + V_o} - \sqrt{2\phi_f}\right), \qquad
I_{D2} = \frac{1}{2}k'\frac{W}{L}\left(0 - V_{t2}\right)^2 = \frac{1}{2}k'\frac{W}{L}\,V_{t2}^2.
$$

在整个电源电压范围 $0 \le V_o \le 3\ \mathrm{V}$ 内，$V_{t2}(V_o)$ 始终为负（直到 $V_o \approx 3.30\ \mathrm{V}$ 才归零），因此 $M_2$ 的过驱动电压 $-V_{t2} > 0$。令 $I_{D1} = I_{D2}$ 并消去相同的 $k'W/L$ 因子，两侧均取正过驱动电压，得 $V_i - V_{t1} = -V_{t2}(V_o)$：

$$
V_i = V_{t1} - V_{t20} - \gamma\left(\sqrt{2\phi_f + V_o} - \sqrt{2\phi_f}\right)
= 1.2\ \mathrm{V} - (0.5\ \mathrm{V^{1/2}})\left(\sqrt{0.6\ \mathrm{V} + V_o} - \sqrt{0.6\ \mathrm{V}}\right).
$$

若没有体效应（$\gamma = 0$），$V_{t2}$ 将为常数，$V_i$ 被固定，小信号增益（$-g_{m1}/g_{mb2}$）将为无穷大。正是 $M_2$ 的体效应同时决定了有限增益和非线性。

### 第 2 步 — 直流工作点

在 $V_O = 1\ \mathrm{V}$（$2\phi_f + V_O = 1.6\ \mathrm{V}$）时，

$$
V_{t2} = -0.6\ \mathrm{V} + (0.5\ \mathrm{V^{1/2}})\left(\sqrt{1.6\ \mathrm{V}} - \sqrt{0.6\ \mathrm{V}}\right)
= -0.6 + 0.5(1.264911 - 0.774597) = -0.354843\ \mathrm{V},
$$

$$
I_D = \frac{1}{2}(200\ \mu\mathrm{A/V^2})(100)(0.354843\ \mathrm{V})^2 = 1.259\ \mathrm{mA}, \qquad
V_I = V_{t1} - V_{t2} = 0.6 + 0.354843 = 0.954843\ \mathrm{V}.
$$

两管均深处于饱和区：$V_{DS1} = 1\ \mathrm{V} > V_{ov1} = 0.355\ \mathrm{V}$，$V_{DS2} = V_{DD} - V_O = 2\ \mathrm{V} > V_{ov2} = 0.355\ \mathrm{V}$。

### 第 3 步 — 反解为精确的二次式

把常数项合并为 $C = V_{t1} - V_{t20} + \gamma\sqrt{2\phi_f} = 1.2\ \mathrm{V} + (0.5\ \mathrm{V^{1/2}})\sqrt{0.6\ \mathrm{V}} = 1.587298\ \mathrm{V}$。于是 $\gamma\sqrt{2\phi_f + V_o} = C - V_i$（$V_i < C$ 时为正），平方得

$$
V_o = \frac{(C - V_i)^2}{\gamma^2} - 2\phi_f = (4\ \mathrm{V^{-1}})(C - V_i)^2 - 0.6\ \mathrm{V}.
$$

令 $v_i = V_i - V_I$，在工作点 $V_I$ 处展开，利用 $C - V_I = \gamma\sqrt{2\phi_f + V_O} = (0.5\ \mathrm{V^{1/2}})\sqrt{1.6\ \mathrm{V}} = 0.632456\ \mathrm{V}$，可得 $v_o = V_o - V_O$ 的精确二项展开式：

$$
v_o = a_1 v_i + a_2 v_i^2,
$$

其中

$$
a_1 = -\frac{2(C - V_I)}{\gamma^2} = -\frac{2\sqrt{2\phi_f + V_O}}{\gamma} = -4\sqrt{1.6} = -5.0596, \qquad
a_2 = \frac{1}{\gamma^2} = 4\ \mathrm{V^{-1}}, \qquad
a_3 = 0.
$$

小信号电压增益为 $a_1 = -5.060$（与 $-g_{m1}/g_{mb2} = -1/\chi_2$ 一致），且不含三次及更高次项。

### 第 4 步 — 二次谐波失真

当 $v_i = \hat v_i \sin\omega t$ 时，由 $\sin^2\omega t = \frac{1}{2}(1 - \cos 2\omega t)$ 可知，二次项产生 $+a_2\hat v_i^2/2 = +0.200\ \mathrm{mV}$ 的直流偏移以及幅值为 $|a_2|\hat v_i^2/2 = 0.200\ \mathrm{mV}$ 的二次谐波，而基波幅值为 $|a_1|\hat v_i = 50.60\ \mathrm{mV}$。因此，

$$
HD_2 = \frac{|a_2|\hat v_i^2/2}{|a_1|\hat v_i} = \frac{1}{2}\left|\frac{a_2}{a_1}\right|\hat v_i = \frac{\hat v_i}{4\gamma\sqrt{2\phi_f + V_O}} = \frac{1}{2}\cdot\frac{4\ \mathrm{V^{-1}}}{5.0596}\cdot 0.01\ \mathrm{V} = 3.953\times 10^{-3} \approx 0.40\%.
$$

在整个输入摆幅 $v_i \in [-10, +10]\ \mathrm{mV}$ 内，输出电压处于 $V_o \in [0.950, 1.051]\ \mathrm{V}$，两管过驱动电压处于 $[0.345, 0.365]\ \mathrm{V}$，整个周期内均保持深饱和，因此 $HD_3 = 0$ 严格成立。

### 第 5 步 — SPICE 验证

level-1 模型采用题给参数。`.control` 块先对 `Vi` 做直流扫描，确认 $V_O = 1\ \mathrm{V}$ 时的偏置点（`vi_1v`）、漏极电流（`id_1v`）和小信号增益（`av_1v`），再叠加 $10\ \mathrm{mV}$、$1\ \mathrm{kHz}$ 的正弦激励做瞬态仿真，并用 `fourier` 分析最后一个周期。

```spice
* grsim-05-09 CS amplifier with depletion load
.model nen nmos level=1 kp=200u vto=0.6  gamma=0.5 phi=0.6 lambda=0
.model nde nmos level=1 kp=200u vto=-0.6 gamma=0.5 phi=0.6 lambda=0
VDD vdd 0 3
Vi  in  0 dc 0.954843 sin(0.954843 0.01 1k)
M1 out in  0   0 nen w=100u l=1u
M2 vdd out out 0 nde w=100u l=1u
.control
dc Vi 0.94 0.97 0.0001
meas dc vi_1v when v(out)=1.0
let gain = deriv(v(out))
meas dc av_1v find gain when v(out)=1.0
meas dc id_1v find i(VDD) when v(out)=1.0
tran 2u 5m 3m 1u
fourier 1k v(out)
.endc
.end
```

| 量 | 手算 | ngspice |
|---|---|---|
| $V_O=1\ \mathrm{V}$ 时的 $V_I$ | 0.95484 V | 0.95484 V |
| $V_O=1\ \mathrm{V}$ 时的 $I_D$ | 1.259 mA | 1.259 mA |
| 小信号增益 | −5.060 | −5.060 |
| $v_o$ 的基波 | 50.60 mV | 50.60 mV |
| 二次谐波 | 0.200 mV | 0.200 mV |
| $HD_2$ | 0.395 % | 0.395 % |
| $HD_3$ | 0 | ≈ $1.6\times 10^{-10}\%$（数值噪声） |

直流输出平均值也上升 $a_2\hat v_i^2/2 = 0.200\ \mathrm{mV}$ 至 $1.0002\ \mathrm{V}$，与傅里叶分析中的直流分量（`1.0002 V`）相符。仿真与手算在四位有效数字内一致，因为 level-1 模型正是采用相同体效应表达式的平方律：$HD_2 \approx 0.40\%$，$HD_3$ 可以忽略。
