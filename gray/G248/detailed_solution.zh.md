# 详细步骤 - G248

对放大器特性的各段分别处理：在线性段，环路保持 $S_o\approx S_i/f$，$S_\epsilon$ 很小；放大器一旦饱和，$S_o$ 固定，误差只由环路方程 $S_\epsilon=S_i-fS_o$ 决定。然后代入 $S_i=2\sin\omega t$ V。

### 第 1 步 — 拐点与限幅阈值

由奇对称开环特性，第一个斜率变化点（$S_{o1} = 7$ V）位于

$$
S_{\epsilon 1} = \frac{S_{o1}}{a_1} = \frac{7\ \mathrm{V}}{50{,}000} = 0.14\ \mathrm{mV},
$$

输出达到饱和（$S_{o2} = 15$ V）时

$$
S_{\epsilon 2} = S_{\epsilon 1} + \frac{S_{o2} - S_{o1}}{a_2} = 0.14\ \mathrm{mV} + \frac{8\ \mathrm{V}}{20{,}000} = 0.54\ \mathrm{mV}.
$$

由 $S_i = S_\epsilon + fS_o$（$f = 0.1$）可得对应的闭环输入电平为 $S_{i1} = 0.14\ \mathrm{mV} + (0.1)(7\ \mathrm{V}) = 0.70014$ V（出现在 $\omega t = \arcsin(0.70014/2) = 20.5^\circ$），以及限幅起始点

$$
S_{i2} = S_{\epsilon 2} + fS_{o2} = 0.54\ \mathrm{mV} + (0.1)(15\ \mathrm{V}) = 1.50054\ \mathrm{V}.
$$

输入峰值 2 V 超过 $S_{i2}$，因此输出被限幅。在正弦波 $S_i = 2\sin\omega t$ V 上，限幅的起止点为

$$
\omega t = \arcsin\frac{1.50054}{2} = 48.6^\circ,\qquad 180^\circ - 48.6^\circ = 131.4^\circ,
$$

负半周则对称地位于 228.6° 和 311.4°。

### 第 2 步 — 未限幅区间（$|S_i| < 1.50054$ V）

- **第一线性段**（$|S_i| \le 0.70014$ V，直到 $\omega t = 20.5^\circ$）：$S_o = a_1 S_\epsilon = 50{,}000\,S_\epsilon$，于是 $S_i = S_\epsilon + fS_o = (1 + f a_1)S_\epsilon = 5001\,S_\epsilon$，得到 $S_\epsilon = S_i/5001$，$S_o = (50{,}000/5001)S_i \approx 9.998\,S_i$。
- **第二线性段**（$0.70014\ \mathrm{V} \le |S_i| \le 1.50054\ \mathrm{V}$，第一四分之一周期内 $20.5^\circ \le \omega t \le 48.6^\circ$）：当 $S_o \ge 7$ V 时，开环段方程为

$$
S_o = 7\ \mathrm{V} + 20{,}000\,(S_\epsilon - 0.14\ \mathrm{mV}) = 20{,}000\,S_\epsilon + 4.2\ \mathrm{V}.
$$

代入反馈方程 $S_i = S_\epsilon + fS_o$（$f = 0.1$）得

$$
S_i = S_\epsilon + 0.1\,(20{,}000\,S_\epsilon + 4.2\ \mathrm{V}) = 2001\,S_\epsilon + 0.42\ \mathrm{V}.
$$

由正负半周的奇对称性（$S_\epsilon$ 的符号与 $S_i$ 相同），

$$
|S_\epsilon| = \frac{|S_i| - 0.42\ \mathrm{V}}{2001}, \qquad S_o = \frac{S_i - S_\epsilon}{f}.
$$

因此 $S_o$ 在 0.05% 以内跟随 $10S_i$，$|S_\epsilon|$ 从 0 增大到 0.14 mV（在 20.5° 处转折），在限幅点增大到 0.54 mV。

### 第 3 步 — 限幅区间（$|S_i| > 1.50054$ V）

放大器饱和时 $a_3 = 0$：无论 $S_\epsilon$ 为何值，输出都固定在 $S_o = \pm 15$ V，环路实际上断开，故

$$
S_\epsilon = S_i - fS_o = S_i \mp (0.1)(15\ \mathrm{V}) = S_i \mp 1.5\ \mathrm{V}
$$

（正半周为 $S_i - 1.5$ V，负半周为 $S_i + 1.5$ V）。在输入峰值（$S_i = \pm 2$ V）处，$S_\epsilon = \pm(2 - 1.5) = \pm 0.5$ V，约为未饱和时最大误差的一千倍。误差在每个限幅点都是连续的，此处 $|S_i| - 1.5\ \mathrm{V} = 0.54$ mV。

### 第 4 步 — 波形

| $\omega t$ | 20.5° | 48.6° | 90° | 131.4° |
|---|---|---|---|---|
| $S_i$ (V) | 0.700 | 1.5005 | 2.0 | 1.5005 |
| $S_o$ (V) | 7.0 | 15 | 15 | 15 |
| $S_\epsilon$ | 0.14 mV | 0.54 mV | 0.5 V | 0.54 mV |

输出跟随 $10S_i$，每个半周中有 82.8° 被削平在 ±15 V：

![一个周期内的输出电压：幅度 20 V 的正弦波在 48.6° 与 131.4° 之间被削平于 ±15 V](/q/G248/solution-output.zh.svg)

环路起作用时误差几乎为零（低于 0.54 mV）；限幅期间误差是正负交替、峰值 ±0.5 V 的帽形脉冲，即输入正弦波超出 ±1.5 V 的顶部：

![一个周期内的误差电压：除以输入峰值为中心、峰值 ±0.5 V 的帽形脉冲外几乎为零](/q/G248/solution-error.zh.svg)

因此，大的误差信号是放大器被驱出线性范围的标志：基本放大器已无法再改变输出，反馈也就无法加以校正。
