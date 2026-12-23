# 详细步骤 - G350

输入由理想电压源驱动，信号源阻抗为零，等效输入噪声电流流入短路，因此只有等效输入噪声电压起作用。下面先确定该串联电阻共射级的小信号参数与电压增益，将电路中全部独立白噪声源折算到输入电压源 $v_s$ 处（并对比标准教材近似与精确小信号结果），再在锐截止的 20 kHz 带宽内对平坦谱密度积分，最后评述该电路对低阻抗信号源的适用性。

### 第 1 步 — 起作用的噪声源与小信号参数

将整个放大器（包括串联电阻 $R = 100\ \mathrm{k\Omega}$）的噪声用位于 $R$ 信号源一侧的等效输入噪声源 $\overline{v_i^2}$ 和 $\overline{i_i^2}$ 表示。对于电阻为 $R_S$ 的信号源，总等效输入噪声电压包含信号源热噪声 $4kTR_S$ 以及 $\overline{v_i^2} + \overline{i_i^2}R_S^2$（及可能的相关项）。本题为理想电压源（$R_S = 0$），$\overline{i_i^2}$ 被短路而无贡献，总等效输入噪声电压就是 $\overline{v_i^2}$。

采用混合 $\pi$ 模型（忽略厄利效应即 $r_o \to \infty$，并忽略全部电容效应），在 $I_C = 0.5\ \mathrm{mA}$、$\beta = 100$、$r_b = 100\ \Omega$、$R = 100\ \mathrm{k\Omega}$、$R_L = 10\ \mathrm{k\Omega}$、$V_T = kT/q = 26\ \mathrm{mV}$ 下有：

$$
\begin{aligned}
g_m &= \frac{I_C}{V_T} = \frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}} = 19.23\ \mathrm{mS}
\qquad \left(\frac{1}{g_m} = 52.0\ \Omega,\quad \frac{1}{2g_m} = 26.0\ \Omega\right), \\
r_\pi &= \frac{\beta}{g_m} = \frac{100}{19.23\ \mathrm{mS}} = 5.20\ \mathrm{k\Omega},
\qquad I_B = \frac{I_C}{\beta} = \frac{0.5\ \mathrm{mA}}{100} = 5.0\ \mu\mathrm{A}.
\end{aligned}
$$

从 $v_s$ 看进去的小信号输入电阻与电压增益 $A_v = v_o/v_s$ 分别为

$$
R_{\mathrm{in}} = R + r_b + r_\pi = 100\ \mathrm{k\Omega} + 0.1\ \mathrm{k\Omega} + 5.20\ \mathrm{k\Omega} = 105.3\ \mathrm{k\Omega},
$$

$$
A_v = -\frac{r_\pi}{R + r_b + r_\pi}\,g_m R_L = -\frac{\beta R_L}{R + r_b + r_\pi}
= -\frac{100 \times 10\ \mathrm{k\Omega}}{105.3\ \mathrm{k\Omega}} = -9.497 \approx -9.50,
$$

可见确实满足 $R_{\mathrm{in}} > 100\ \mathrm{k\Omega}$。

### 第 2 步 — 等效输入点噪声电压谱密度

忽略闪烁噪声后，电路共有五个互不相关的白噪声源：

1. **串联电阻 $R$ 热噪声**（$\overline{v_R^2}/\Delta f = 4kTR$）与**基区扩展电阻 $r_b$ 热噪声**（$\overline{v_{r_b}^2}/\Delta f = 4kTr_b$），两者均直接与 $v_s$ 串联：
   $$
   \frac{\overline{v_{i,R}^2}}{\Delta f} = 4kT(100\ \mathrm{k\Omega}) = 1.660\times10^{-15}\ \mathrm{V^2/Hz},
   \qquad
   \frac{\overline{v_{i,r_b}^2}}{\Delta f} = 4kT(100\ \Omega) = 1.660\times10^{-18}\ \mathrm{V^2/Hz}.
   $$
2. **基极电流散粒噪声**（$\overline{i_b^2}/\Delta f = 2qI_B$），接于内部基极 $B'$ 与地之间。当 $v_s = 0$ 时，$i_b$ 在内部基射间产生 $v_\pi = -i_b\bigl[(R + r_b) \parallel r_\pi\bigr]$，而 $v_s$ 产生 $v_\pi = v_s\,\frac{r_\pi}{R + r_b + r_\pi}$。令两者相等得精确折算输入噪声电压 $v_{i,b} = -i_b(R + r_b)$：
   $$
   \frac{\overline{v_{i,b}^2}}{\Delta f} = 2qI_B(R + r_b)^2
   = 2(1.6\times10^{-19}\ \mathrm{C})(5.0\ \mu\mathrm{A})(100.1\ \mathrm{k\Omega})^2
   = 1.6032\times10^{-14}\ \mathrm{V^2/Hz}.
   $$
3. **集电极电流散粒噪声**（$\overline{i_c^2}/\Delta f = 2qI_C$），接于集电极与地（发射极）之间，在输出端产生 $v_{o,c} = -i_c R_L$。除以 $|A_v| = \frac{\beta R_L}{R + r_b + r_\pi}$ 得到精确折算输入噪声电压 $v_{i,c} = i_c\,\frac{R + r_b + r_\pi}{\beta} = i_c\!\left(\frac{1}{g_m} + \frac{R + r_b}{\beta}\right)$：
   $$
   \frac{\overline{v_{i,c}^2}}{\Delta f} = 2qI_C\!\left(\frac{R + r_b + r_\pi}{\beta}\right)^2
   = 2(1.6\times10^{-19}\ \mathrm{C})(0.5\ \mathrm{mA})(1.053\ \mathrm{k\Omega})^2
   = 1.774\times10^{-16}\ \mathrm{V^2/Hz}.
   $$
   注意：在通常的晶体管输入短路噪声表达式中，集电极散粒噪声仅体现为 $2qI_C/g_m^2 = 4.33\times10^{-19}\ \mathrm{V^2/Hz}$（近似等于 $4kT/(2g_m) = 4.32\times10^{-19}\ \mathrm{V^2/Hz}$，0.24% 的微小差异源于题给常数 $4kT = 1.66\times10^{-20}\ \mathrm{V\cdot C}$ 与 $4qV_T = 1.664\times10^{-20}\ \mathrm{V\cdot C}$ 的舍入）。由于这里 $R + r_b = 100.1\ \mathrm{k\Omega} \gg r_\pi = 5.20\ \mathrm{k\Omega}$，集电极散粒噪声的等效输入电流分量 $2qI_C/\beta^2$ 流经 $R + r_b$（连同其与 $1/g_m$ 项的相关交叉项）使 $\overline{v_{i,c}^2}/\Delta f$ 达到 $4kT/(2g_m)$ 的约 410 倍，为总谱密度额外贡献约 1.0%。
4. **负载电阻 $R_L$ 热噪声**（$\overline{v_{R_L}^2}/\Delta f = 4kTR_L$），经 $A_v^2$ 折算到输入端：
   $$
   \frac{\overline{v_{i,R_L}^2}}{\Delta f} = \frac{4kT R_L}{A_v^2}
   = \frac{(1.66\times10^{-20}\ \mathrm{V\cdot C})(10\ \mathrm{k\Omega})}{(-9.497)^2}
   = 1.841\times10^{-18}\ \mathrm{V^2/Hz}.
   $$

将上述五个互不相关的贡献相加，得到精确等效输入点噪声电压谱密度：

| 噪声源 | 表达式 | 谱密度（$\mathrm{V^2/Hz}$） | 占比 | $R_{\mathrm{eq}}$（$\mathrm{k\Omega}$） |
|---|---|---:|---:|---:|
| 串联电阻 $R$ | $4kTR$ | $1.660\times10^{-15}$ | 9.29% | 100.0 |
| 基区电阻 $r_b$ | $4kTr_b$ | $1.660\times10^{-18}$ | 0.01% | 0.10 |
| 基极散粒噪声 $i_b$ | $2qI_B(R+r_b)^2$ | $1.6032\times10^{-14}$ | 89.70% | 965.8 |
| 集电极散粒噪声 $i_c$ | $2qI_C[(R+r_b+r_\pi)/\beta]^2$ | $1.774\times10^{-16}$ | 0.99% | 10.69 |
| 负载电阻 $R_L$ | $4kTR_L/A_v^2$ | $1.841\times10^{-18}$ | 0.01% | 0.11 |
| **总计（精确）** | $\overline{v_i^2}/\Delta f$ | **$1.787\times10^{-14}$** | **100%** | **1077** |

因此精确点噪声谱密度为

$$
\frac{\overline{v_i^2}}{\Delta f} = 1.787\times10^{-14}\ \mathrm{V^2/Hz} \approx 1.79\times10^{-14}\ \mathrm{V^2/Hz}
\qquad \left(133.7\ \mathrm{nV/\sqrt{Hz}},\quad R_{\mathrm{eq}} = \frac{\overline{v_i^2}/\Delta f}{4kT} \approx 1.08\ \mathrm{M\Omega}\right).
$$

**与标准教材近似对比：**若将简化后的晶体管噪声源（$\overline{v_{i,Q}^2}/\Delta f \approx 4kT(r_b + 1/2g_m)$、$\overline{i_{i,Q}^2}/\Delta f \approx 2qI_B$）经 $R$ 折算，相当于省略了集电极散粒噪声中的 $(R + r_b)/\beta$ 项及负载电阻噪声：

$$
\begin{aligned}
\frac{\overline{v_i^2}}{\Delta f} &\approx 4kT\!\left(R + r_b + \frac{1}{2g_m}\right) + 2qI_B(R + r_b)^2 \\
&= 4kT(100.126\ \mathrm{k\Omega}) + 2(1.6\times10^{-19}\ \mathrm{C})(5.0\ \mu\mathrm{A})(100.1\ \mathrm{k\Omega})^2 \\
&= 1.662\times10^{-15}\ \mathrm{V^2/Hz} + 1.603\times10^{-14}\ \mathrm{V^2/Hz}
= 1.769\times10^{-14}\ \mathrm{V^2/Hz} \approx 1.77\times10^{-14}\ \mathrm{V^2/Hz}.
\end{aligned}
$$

它与精确值仅相差 1.0%（若用 $R$ 代替 $R+r_b$ 则得 $1.766\times10^{-14}\ \mathrm{V^2/Hz}$）。无论采用哪种形式，流经 $100\ \mathrm{k\Omega}$ 电阻的基极电流散粒噪声都约占总噪声功率的 90%。

### 第 3 步 — dc–20 kHz 内的总噪声

忽略闪烁噪声和电容效应后谱密度为白噪声，20 kHz 的锐截止使等效噪声带宽恰为 $\Delta f = 20\ \mathrm{kHz} = 2\times10^4\ \mathrm{Hz}$。采用未舍入的精确谱密度计算：

$$
\overline{v_{i,\mathrm{tot}}^2} = (1.7873\times10^{-14}\ \mathrm{V^2/Hz})(2\times10^4\ \mathrm{Hz}) = 3.575\times10^{-10}\ \mathrm{V^2} \approx 3.6\times10^{-10}\ \mathrm{V^2},
$$

$$
v_{i,\mathrm{rms}} = \sqrt{3.575\times10^{-10}\ \mathrm{V^2}} = 18.91\ \mu\mathrm{V} \approx 18.9\ \mu\mathrm{V}\ \mathrm{rms}\ (\approx 19\ \mu\mathrm{V}\ \mathrm{rms}).
$$

（采用标准教材近似谱密度 $1.769\times10^{-14}\ \mathrm{V^2/Hz}$ 则得 $v_{i,\mathrm{rms}} = 18.81\ \mu\mathrm{V} \approx 18.8\ \mu\mathrm{V}$ rms。）

### 第 4 步 — 对低阻抗信号源的适用性

该电路作为低阻抗信号源的低噪声放大器非常差：

- **自身引入的噪声占绝对主导：**其等效输入噪声电阻高达 $R_{\mathrm{eq}} \approx 1.08\ \mathrm{M\Omega}$，完全由电路自身插入的 100-kΩ 串联电阻决定——主要是流经该电阻的 5-µA 基极电流散粒噪声（约占总噪声功率的 90%），而仅 100-kΩ 电阻自身的热噪声在 20 kHz 内就已达 $\sqrt{4kT(100\ \mathrm{k\Omega})(20\ \mathrm{kHz})} = 5.76\ \mu\mathrm{V} \approx 5.8\ \mu\mathrm{V}$ rms。面对低阻抗信号源时噪声系数极高（例如 $R_S = 50\ \Omega$ 时 $\mathrm{NF} \approx 43.3\ \mathrm{dB}$，$R_S = 600\ \Omega$ 时 $\approx 32.6\ \mathrm{dB}$）。
- **与同类高 $R_{\mathrm{in}}$ 方案对比：**若采用未旁路的 1-kΩ 发射极电阻（≈ 0.64–0.67 µV rms）或小集电极电流（≈ 0.60–0.71 µV rms）来获得同样满足 $R_{\mathrm{in}} > 100\ \mathrm{k\Omega}$ 的输入电阻，有效值噪声电压约低 27–31 倍（约 30 倍）。
- **高输入电阻本身并无必要：**低阻抗信号源根本不需要 $R_{\mathrm{in}} > 100\ \mathrm{k\Omega}$。去掉 100-kΩ 串联电阻后，同一共射级的等效输入噪声电阻降至 $R_{\mathrm{eq}} \approx r_b + \frac{1}{2g_m} = 126\ \Omega$（精确值 $128\ \Omega$，20 kHz 内约 0.206 µV rms），有效值噪声电压低 90 倍以上（噪声功率低近 40 dB）。
