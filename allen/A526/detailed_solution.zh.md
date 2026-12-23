# 详细步骤 - A526

在全并行 ADC 中，全部 $2^N - 1$ 个比较器同时工作，因此转换速率受最慢的比较器判决限制，而最慢的判决出现在过驱动最小时。由 [图 1] 中的理想电阻梯确定最坏情况的过驱动，用比较器的单极点阶跃响应求出输出走完 $1\ \mathrm{V}$ 二值摆幅一半所需的时间，并分别校验最慢比较器与其余大过驱动比较器的压摆率限制。

### 第 1 步 — 最坏情况的过驱动

在 [图 1] 中，采样输入 $v^*_{in}$ 接每个比较器的同相端（`+`），电阻梯抽头 $V_i$ 接反相端（`−`），因此第 $i$ 个比较器的差分输入为 $v_{id,i} = v^*_{in} - V_i$。对 $V_{REF} = 5\ \mathrm{V}$ 且电阻梯等间距的 6 位转换器，

$$
1\ \mathrm{LSB} = \frac{V_{REF}}{2^6} = \frac{5\ \mathrm{V}}{64} = 78.125\ \mathrm{mV}.
$$

抽头位于码跳变处，转换器必须能分辨离抽头只有半个 LSB 的输入（位于某个码中点、即相邻抽头正中的输入）。因此比较器必须分辨的最小过驱动为

$$
|v^*_{in} - V_i| = \tfrac12\ \mathrm{LSB} = \frac{5\ \mathrm{V}}{128} = 39.0625\ \mathrm{mV} \approx 39.1\ \mathrm{mV}.
$$

### 第 2 步 — 线性单极点响应

每个比较器的直流增益为 $A_0 = 10^4$，主极点 $\omega_p = 10^3\ \mathrm{rad/s}$（时间常数 $\tau_c = 1/\omega_p = 1\ \mathrm{ms}$），二值输出电平为 $V_{OH} = 1\ \mathrm{V}$ 与 $V_{OL} = 0\ \mathrm{V}$。从初始状态 $0\ \mathrm{V}$ 出发、施加正向最坏过驱动 $v^*_{in} - V_i = +5/128\ \mathrm{V}$ 时，未限幅的线性单极点阶跃响应为

$$
v_{out}(t) = A_0\left(1 - e^{-\omega_p t}\right)(v^*_{in} - V_i)
= (10^4)\left(\frac{5\ \mathrm{V}}{128}\right)\left(1 - e^{-10^3 t}\right)
= 390.625\ \mathrm{V}\left(1 - e^{-10^3 t}\right),
$$

直到输出在 $1\ \mathrm{V}$ 处限幅（施加 $-0.5\ \mathrm{LSB}$ 过驱动、从 $1\ \mathrm{V}$ 下降至 $0\ \mathrm{V}$ 的过程对称，延迟相同）。令 $v_{out}(T)$ 达到摆幅一半即 $0.5\ \mathrm{V}$，得

$$
1 - e^{-10^3 T} = \frac{0.5\ \mathrm{V}}{390.625\ \mathrm{V}} = 0.00128
\;\Longrightarrow\;
T = -\frac{\ln(1 - 0.00128)}{10^3\ \mathrm{s^{-1}}} = 1.2808\ \mu\mathrm{s} \approx 1.281\ \mu\mathrm{s}.
$$

等价地，按比较器输入分辨率 $V_{in(\min)} = (V_{OH} - V_{OL})/A_0 = 1\ \mathrm{V}/10^4 = 0.1\ \mathrm{mV}$ 与过驱动倍数 $k = |v^*_{in} - V_i|/V_{in(\min)} = 39.0625/0.1 = 390.625$ 表示，有

$$
T = \tau_c\ln\!\left(\frac{2k}{2k - 1}\right) = (1\ \mathrm{ms})\ln\!\left(\frac{781.25}{780.25}\right) = 1.281\ \mu\mathrm{s}.
$$

由于 $0.00128 \ll 1$，输出在 $0.5\ \mathrm{V}$ 半摆幅内基本线性上升，$v_{out}(t) \approx A_0\omega_p(v^*_{in} - V_i)\,t$，即增益带宽积乘以过驱动（若将线性零输入参考点取在中点 $0.5\ \mathrm{V}$ 而非 $0\ \mathrm{V}$，则 $T = \tau_c\ln[(2k+1)/(2k)] = 1.279\ \mu\mathrm{s}$，相差仅 $0.13\%$）。

### 第 3 步 — 压摆率检查

线性响应的最大斜率出现在 $t = 0$：

$$
\left.\frac{dv_{out}}{dt}\right|_{\max} = A_0\omega_p|v^*_{in} - V_i| = (10^7\ \mathrm{s^{-1}})(39.0625\ \mathrm{mV}) = 3.91 \times 10^5\ \mathrm{V/s} = 0.391\ \mathrm{V/\mu s},
$$

远低于 $3\ \mathrm{V/\mu s}$ 的压摆率（等价地，$3\ \mathrm{V/\mu s} \times 1.281\ \mu\mathrm{s} = 3.84\ \mathrm{V} \gg 0.5\ \mathrm{V}$），因此最慢比较器不会发生压摆。只有当比较器过驱动超过

$$
V_{in,\mathrm{slew}} = \frac{SR}{A_0\omega_p} = \frac{3 \times 10^6\ \mathrm{V/s}}{10^7\ \mathrm{s^{-1}}} = 0.3\ \mathrm{V}\quad(3.84\ \mathrm{LSB})
$$

时才会进入压摆区；而这些发生压摆的比较器跨过 $0.5\ \mathrm{V}$ 中点仅需 $t_{p,\mathrm{SR}} = 0.5\ \mathrm{V}/(3\ \mathrm{V/\mu s}) = 0.167\ \mu\mathrm{s} \ll 1.281\ \mu\mathrm{s}$。因此压摆率不限制转换速率。

### 第 4 步 — 最高转换速率

$$
f_{\max} = \frac{1}{T} = \frac{1}{1.2808\ \mu\mathrm{s}} \approx 0.781 \times 10^6\ \mathrm{samples/s} \approx 0.78 \times 10^6\ \mathrm{samples/s}.
$$

若过驱动取 $1\ \mathrm{LSB}$（$78.125\ \mathrm{mV}$），转换时间减半至约 $0.640\ \mu\mathrm{s}$（$1.56\ \mathrm{MS/s}$）；半 LSB 才是最坏情况，决定最高转换速率。
