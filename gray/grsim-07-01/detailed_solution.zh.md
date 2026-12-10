# 详细步骤 - grsim-07-01

在图 7.2a 所示共射小信号放大级中，发射极接地，交流输入电压源 $v_i$ 经源电阻 $R_S$ 驱动基极，集电极经负载电阻 $R_L$ 接至交流地。下面先由偏置条件求出混合 $\pi$ 小信号参数，再用密勒近似求解第 (a) 问，随后推导精确两极点传递函数以求出第 (b) 问的次极点，最后用 ngspice 线性模型仿真核对全部极点、零点与幅频响应。

### 第 1 步 — 混合 $\pi$ 小信号参数与低频增益

取标准室温热电压 $V_T = 26\ \mathrm{mV}$，且由 $V_A = \infty$ 得 $r_o \to \infty$、$C_{cs} = 0$。在 $I_C = 0.5\ \mathrm{mA}$ 下，混合 $\pi$ 元件参数为：

$$
g_m = \frac{I_C}{V_T} = \frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}} \approx 19.23\ \mathrm{mA/V}, \qquad r_\pi = \frac{\beta}{g_m} = \frac{200}{19.23\ \mathrm{mA/V}} = 10.4\ \mathrm{k\Omega}。
$$

由特征频率 $f_T = g_m/[2\pi(C_\pi + C_\mu)] = 500\ \mathrm{MHz}$ 得：

$$
C_\pi + C_\mu = \frac{g_m}{2\pi f_T} = \frac{19.23\ \mathrm{mA/V}}{2\pi(500\ \mathrm{MHz})} \approx 6.121\ \mathrm{pF} \;\Rightarrow\; C_\pi = 6.121\ \mathrm{pF} - 0.30\ \mathrm{pF} \approx 5.82\ \mathrm{pF}。
$$

低频时所有电容视为开路，输入端由 $R_S + r_b = 5.3\ \mathrm{k\Omega}$ 与 $r_\pi = 10.4\ \mathrm{k\Omega}$ 构成电阻分压得到内部基射电压 $v_\pi$，而从 $v_\pi$ 到 $v_o$ 的低频增益为 $-g_m R_L = -(19.23\ \mathrm{mA/V})(3\ \mathrm{k\Omega}) = -57.69$，故总低频电压增益为：

$$
A_0 = \frac{v_o}{v_i}\bigg|_{s=0} = -g_m R_L \frac{r_\pi}{R_S + r_b + r_\pi} = -(57.69)\frac{10.4\ \mathrm{k\Omega}}{5.3\ \mathrm{k\Omega} + 10.4\ \mathrm{k\Omega}} \approx -38.2 \quad (31.6\ \mathrm{dB})。
$$

### 第 2 步 — (a) −3 dB 频率的密勒近似估算

从内部基极节点 $b'$ 向输入侧看入的戴维南等效电阻为：

$$
R = (R_S + r_b) \parallel r_\pi = 5.3\ \mathrm{k\Omega} \parallel 10.4\ \mathrm{k\Omega} = \frac{5.3 \times 10.4}{5.3 + 10.4}\ \mathrm{k\Omega} \approx 3.51\ \mathrm{k\Omega}。
$$

由于 $C_\mu$ 跨接在内部基极节点 $b'$ 与集电极节点 $c$ 之间，而两节点间的低频电压增益为 $v_o/v_\pi = -g_m R_L = -57.69$，由密勒近似可将 $C_\mu$ 等效为输入端对地电容：

$$
C_M = C_\mu(1 + g_m R_L) = (0.30\ \mathrm{pF})(1 + 57.69) \approx 17.61\ \mathrm{pF}。
$$

与 $C_\pi$ 并联后，输入端总等效电容为 $C_t = C_\pi + C_M = 5.82\ \mathrm{pF} + 17.61\ \mathrm{pF} = 23.43\ \mathrm{pF}$，由此得到主极点 / $-3\ \mathrm{dB}$ 频率的密勒估算值：

$$
\omega_{-3\text{dB}} \approx \frac{1}{R C_t} = \frac{1}{(3.511\ \mathrm{k\Omega})(23.43\ \mathrm{pF})} = \frac{1}{82.26\ \mathrm{ns}} \approx 1.216 \times 10^7\ \mathrm{rad/s},
$$

$$
f_{-3\text{dB}} = \frac{\omega_{-3\text{dB}}}{2\pi} \approx 1.93\ \mathrm{MHz}。
$$

### 第 3 步 — (b) 精确两极点分母与次极点

为求次极点，先将输入网络（$v_i$、$R_S + r_b$、$r_\pi$）化为戴维南等效电路：$v_{th} = v_i \cdot r_\pi/(R_S + r_b + r_\pi)$ 串联 $R = (R_S + r_b)\parallel r_\pi$。分别对内部基极节点 $b'$ 与集电极节点 $c$ 列 KCL：

$$
\frac{v_\pi - v_{th}}{R} + s C_\pi v_\pi + s C_\mu (v_\pi - v_o) = 0, \qquad g_m v_\pi + \frac{v_o}{R_L} + s C_\mu (v_o - v_\pi) = 0。
$$

由集电极 KCL 解出 $v_o$ 与 $v_\pi$ 的关系：

$$
v_o(1 + s R_L C_\mu) = -R_L(g_m - s C_\mu) v_\pi \;\Rightarrow\; v_o = -\frac{R_L(g_m - s C_\mu)}{1 + s R_L C_\mu} v_\pi。
$$

将其代入内部基极 KCL $v_\pi\bigl[1 + s R(C_\pi + C_\mu)\bigr] - s R C_\mu v_o = v_{th}$，两边同乘 $1 + s R_L C_\mu$ 得：

$$
v_\pi\Bigl[(1 + s R_L C_\mu)\bigl(1 + s R(C_\pi + C_\mu)\bigr) + s R R_L C_\mu(g_m - s C_\mu)\Bigr] = (1 + s R_L C_\mu) v_{th}。
$$

展开方括号可见 $+s^2 R R_L C_\mu^2$ 与 $-s^2 R R_L C_\mu^2$ 两项严格相消：

$$
1 + s\bigl[R(C_\pi + C_\mu) + R_L C_\mu + g_m R R_L C_\mu\bigr] + s^2\bigl(R R_L C_\pi C_\mu + R R_L C_\mu^2 - R R_L C_\mu^2\bigr) = 1 + b_1 s + b_2 s^2。
$$

将 $v_\pi$ 代回 $v_o$ 表达式，即得精确小信号电压传递函数：

$$
\frac{v_o}{v_i}(s) = A_0 \frac{1 - s C_\mu/g_m}{1 + b_1 s + b_2 s^2},
$$

其中

$$
b_1 = R\bigl[C_\pi + C_\mu(1 + g_m R_L)\bigr] + R_L C_\mu, \qquad b_2 = R R_L C_\pi C_\mu。
$$

将分母因式分解为 $(1 - s/p_1)(1 - s/p_2) = 1 + (|p_1|^{-1} + |p_2|^{-1})s + (|p_1||p_2|)^{-1}s^2$（$p_1, p_2 < 0$ 为左半平面实极点），可见 $b_1/b_2$ 恰好等于两极点幅值之和：

$$
|p_1| + |p_2| = \frac{b_1}{b_2} = \frac{1}{R_L C_\mu} + \frac{1}{R C_\pi} + \frac{1}{R_L C_\pi} + \frac{g_m}{C_\pi}。
$$

当两极点相距很远（$|p_2| \gg |p_1|$）时，有 $|p_2| \approx b_1/b_2$。逐项代入计算：

- $\dfrac{1}{R_L C_\mu} = \dfrac{1}{(3\ \mathrm{k\Omega})(0.30\ \mathrm{pF})} = 1.111 \times 10^9\ \mathrm{s^{-1}}$，
- $\dfrac{1}{R C_\pi} = \dfrac{1}{(3.511\ \mathrm{k\Omega})(5.821\ \mathrm{pF})} = 0.049 \times 10^9\ \mathrm{s^{-1}}$，
- $\dfrac{1}{R_L C_\pi} = \dfrac{1}{(3\ \mathrm{k\Omega})(5.821\ \mathrm{pF})} = 0.057 \times 10^9\ \mathrm{s^{-1}}$，
- $\dfrac{g_m}{C_\pi} = \dfrac{19.23\ \mathrm{mA/V}}{5.821\ \mathrm{pF}} = 3.304 \times 10^9\ \mathrm{s^{-1}}$。

四项相加得次极点幅值：

$$
|p_2| \approx (1.111 + 0.049 + 0.057 + 3.304)\times 10^9\ \mathrm{s^{-1}} = 4.52 \times 10^9\ \mathrm{rad/s} \quad \left(\frac{|p_2|}{2\pi} \approx 720\ \mathrm{MHz}\right)。
$$

由于 $|p_2|/|p_1| \approx 374 \gg 1$，极点分离假设高度成立（直接解二次方程 $1 + b_1 s + b_2 s^2 = 0$ 得精确极点 $|p_1| = 1.206 \times 10^7\ \mathrm{rad/s}$ 即 $1.92\ \mathrm{MHz}$，$|p_2| = 4.509 \times 10^9\ \mathrm{rad/s}$ 即 $718\ \mathrm{MHz}$）。物理上，$g_m/C_\pi$ 项占主导是因为高频时 $C_\mu$ 将集电极与内部基极交流短接，晶体管等效为电阻 $1/g_m$ 的二极管并与 $C_\pi$ 并联。另外，分子 $1 - s C_\mu/g_m$ 给出一个右半平面（RHP）零点：

$$
z = +\frac{g_m}{C_\mu} = \frac{19.23\ \mathrm{mA/V}}{0.30\ \mathrm{pF}} = 6.41 \times 10^{10}\ \mathrm{rad/s} \quad (10.2\ \mathrm{GHz}),
$$

该频率处经 $C_\mu$ 前馈到输出端的电流与受控源电流 $g_m v_\pi$ 相互抵消。

### 第 4 步 — SPICE 仿真核对

下方 ngspice 网表建立与手算完全一致的线性混合 $\pi$ 模型（其中 `Vs` 对应输入信号 $v_i$，包含 $R_S$、$r_b$、$r_\pi$、$C_\pi$、$C_\mu$、压控电流源 $g_m$ 及 $R_L$），并执行 `.ac` 交流扫描与 `.pz` 极零点分析：

```spice
* grsim-07-01 CE stage, linear hybrid-pi
Vs  s  0  ac 1
RS  s  b  5k
Rb  b  bi 300
Rpi bi 0  10.4k
Cpi bi 0  5.821p
Cmu bi c  0.3p
Gm  c  0  bi 0 19.2308m
RL  c  0  3k
.ac dec 200 1k 100G
.pz s 0 c 0 vol pz
.end
```

![共射级小信号幅频响应，标出 −3 dB 主极点、次极点与右半平面零点](/q/grsim-07-01/solution-bode.zh.svg)

| 物理量 | 手算结果 | ngspice 仿真 |
|---|---|---|
| 低频增益 $A_0$ | −38.2（31.6 dB） | 31.6 dB |
| $-3\ \mathrm{dB}$ 频率 | 1.93 MHz（密勒） | 1.915 MHz |
| 主极点 $|p_1|$ | $1.22 \times 10^7\ \mathrm{rad/s}$（1.93 MHz，密勒） | $1.206 \times 10^7\ \mathrm{rad/s}$（1.92 MHz） |
| 次极点 $|p_2|$ | $4.52 \times 10^9\ \mathrm{rad/s}$（720 MHz） | $4.51 \times 10^9\ \mathrm{rad/s}$（718 MHz） |
| 零点 $z$ | $6.41 \times 10^{10}\ \mathrm{rad/s}$（10.2 GHz，右半平面） | $6.41 \times 10^{10}\ \mathrm{rad/s}$（10.2 GHz，右半平面） |

密勒估算与仿真 $-3\ \mathrm{dB}$ 频率相差在 $1\%$ 以内，之所以略偏高，是因为密勒近似略去了输出端时间常数 $R_L C_\mu = 0.90\ \mathrm{ns}$（精确一阶系数为 $b_1 = R C_t + R_L C_\mu = 82.26\ \mathrm{ns} + 0.90\ \mathrm{ns} = 83.16\ \mathrm{ns}$）。次极点公式 $|p_2| \approx b_1/b_2$ 与仿真结果吻合度在 $0.3\%$ 以内。由于共射级低频反相（$A_0 < 0$）且右半平面零点贡献相位滞后而非超前，相对于中频反相基准的附加相移 $\angle[A_v(j\omega)/A_0]$ 仅在远高于 $10.2\ \mathrm{GHz}$ 零点时才趋近 $-270^\circ$，而输出总相位 $\angle[v_o/v_i]$ 则从 $+180^\circ$ 趋近 $-90^\circ$（若从 $-180^\circ$ 连续展开则趋近 $-450^\circ$，在约 $25\ \mathrm{MHz}$ 处即已越过 $-270^\circ$）。
