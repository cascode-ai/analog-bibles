# 详细步骤 - G351

输入由理想电压源驱动，因此只有带发射极负反馈共射级的等效输入噪声电压起作用。先求小信号参数，再分别用标准教材近似和精确节点分析推导等效输入点噪声电压谱密度，在 20 kHz 理想矩形带宽内积分，最后由等效噪声电阻和噪声系数评判该电路对低阻抗信号源的适用性。

### 第 1 步 — 起作用的噪声源与小信号参数

对于内阻为 $R_S$ 的信号源，总等效输入均方噪声电压谱密度为

$$
\frac{\overline{v_{i,\mathrm{tot}}^2}}{\Delta f}
= 4kTR_S + \frac{\overline{v_i^2}}{\Delta f} + \frac{\overline{i_i^2}}{\Delta f}R_S^2
+ 2R_S\,\mathrm{Re}\!\left(\frac{\overline{v_i i_i^*}}{\Delta f}\right).
$$

由于电路由理想电压源驱动（$R_S = 0$），信号源热噪声、等效输入噪声电流项以及相关性交叉项均恒为零，仅剩 $\overline{v_i^2}/\Delta f$。

对于工作在正向放大区、偏置在 $I_C = 0.5\ \mathrm{mA}$ 的 NPN 晶体管，已知 $\beta = 100$、$r_b = 100\ \Omega$、$R_E = 1\ \mathrm{k\Omega}$、$R_L = 10\ \mathrm{k\Omega}$、$V_T = kT/q = 26\ \mathrm{mV}$，其混合 $\pi$ 小信号参数为

$$
g_m = \frac{I_C}{V_T} = \frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}} = 19.23\ \mathrm{mS}
\quad\left(\frac{1}{g_m} = 52.0\ \Omega,\ \frac{1}{2g_m} = 26.0\ \Omega\right),
$$

$$
r_\pi = \frac{\beta}{g_m} = \frac{100}{19.23\ \mathrm{mS}} = 5.20\ \mathrm{k\Omega}, \qquad
I_B = \frac{I_C}{\beta} = 5.0\ \mu\mathrm{A}.
$$

忽略厄利效应（题目未给出 $r_o$），小信号输入电阻和电压增益为

$$
R_{\mathrm{in}} = r_b + r_\pi + (\beta+1)R_E = 0.1 + 5.2 + 101(1.0) = 106.3\ \mathrm{k\Omega} > 100\ \mathrm{k\Omega},
$$

$$
A_v = \frac{v_o}{v_s} = -\frac{\beta R_L}{r_b + r_\pi + (\beta+1)R_E}
= -\frac{100(10\ \mathrm{k\Omega})}{106.3\ \mathrm{k\Omega}} = -9.407 \approx -9.41,
$$

与快速估算值 $|A_v| \approx R_L/(R_E + 1/g_m) = 10\ \mathrm{k\Omega}/(1.052\ \mathrm{k\Omega}) = 9.506 \approx 9.51$ 接近。

### 第 2 步 — 等效输入点噪声电压谱密度

#### (a) 标准教材近似

在常用的发射极负反馈近似中（不计负载电阻，并忽略 $i_b$ 路径中的 $r_b$ 以及 $i_c$ 路径中的 $(R_E + r_b)/\beta$），未旁路发射极电阻 $R_E$ 在晶体管自身电压噪声源 $4kT(r_b + 1/(2g_m))$ 之外，再叠加自身热噪声 $4kTR_E$ 以及基极散粒噪声电流流过 $R_E$ 的压降 $2qI_BR_E^2$：

$$
\frac{\overline{v_i^2}}{\Delta f}
\approx 4kT\!\left(r_b + \frac{1}{2g_m} + R_E\right) + 2qI_B R_E^2
= (1.66\times10^{-20}\ \mathrm{V\cdot C})(1126\ \Omega) + 2(1.6\times10^{-19}\ \mathrm{C})(5.0\times10^{-6}\ \mathrm{A})(10^3\ \Omega)^2
= 2.029\times10^{-17}\ \mathrm{V^2/Hz},
$$

对应等效输入噪声电阻 $R_{\mathrm{eq}} = (\overline{v_i^2}/\Delta f)/(4kT) = 1222\ \Omega$，点噪声为 $4.50\ \mathrm{nV/\sqrt{Hz}}$。若再按近似增益 $|A_v| \approx 9.51$ 折算 10 kΩ 负载噪声，增加 $4kT(R_L/|A_v|^2) = 4kT(110.7\ \Omega) \approx 4kT(111\ \Omega) = 1.837\times10^{-18}\ \mathrm{V^2/Hz}$，近似总谱密度升至 $2.213\times10^{-17}\ \mathrm{V^2/Hz}$（$R_{\mathrm{eq}} = 1333\ \Omega$，$4.70\ \mathrm{nV/\sqrt{Hz}}$）。

#### (b) 精确小信号节点推导

为了不必单独追踪二端口噪声源之间的相关性，可直接令输入短路（$v_s = 0$），对内部基极 $B'$、发射极 $E$ 与集电极 $C$ 列写 KCL，求解 5 个彼此互不相关的物理白噪声源：基区电阻热噪声 $v_{rb}$（$4kTr_b$）、发射极电阻热噪声 $v_{RE}$（$4kTR_E$）、由 $B'$ 流向 $E$ 的基极散粒噪声 $i_b$（$2qI_B$）、由 $C$ 流向 $E$ 的集电极散粒噪声 $i_c$（$2qI_C$）以及并联在 $R_L$ 两端的负载热噪声 $i_{RL}$（$4kT/R_L$）。将各噪声源到输出的传递函数除以 $A_v$，得精确的折算到输入的传递增益 $H_{\mathrm{in}}$：

$$
H_{\mathrm{in}}(v_{rb}) = 1, \qquad
H_{\mathrm{in}}(v_{RE}) = -1, \qquad
H_{\mathrm{in}}(i_b) = -(R_E + r_b),
$$

$$
H_{\mathrm{in}}(i_c) = \frac{r_\pi + r_b + R_E}{\beta} = \frac{1}{g_m} + \frac{R_E + r_b}{\beta}, \qquad
H_{\mathrm{in}}(i_{RL}) = \frac{R_L}{|A_v|} = R_E + \frac{1}{g_m} + \frac{R_E + r_b}{\beta}.
$$

关键在于 $i_c$ 流经集电极与发射极之间而非集电极与地之间，因此 $i_c$ 注入发射极节点并受到发射极负反馈的抑制；其折算到输入的等效阻抗仅为 $52.0 + 11.0 = 63.0\ \Omega$，而非 $R_E + 1/g_m$。将 5 项互不相关的均方贡献相加：

| 噪声源 | 表达式 | 点噪声谱密度（$\mathrm{V^2/Hz}$） | 等效噪声电阻 $R_{\mathrm{eq}}$（$\Omega$） |
|---|---|---|---|
| 基区电阻 $r_b$ | $4kTr_b$ | $1.660\times10^{-18}$ | $100.0$ |
| 发射极电阻 $R_E$ | $4kTR_E$ | $1.660\times10^{-17}$ | $1000.0$ |
| 基极散粒噪声 $i_b$ | $2qI_B(R_E + r_b)^2$ | $1.936\times10^{-18}$ | $116.6$ |
| 集电极散粒噪声 $i_c$ | $2qI_C\left(\frac{1}{g_m} + \frac{R_E + r_b}{\beta}\right)^2$ | $6.350\times10^{-19}$ | $38.3$ |
| 负载电阻 $R_L$ | $\frac{4kT}{R_L}\left(\frac{R_L}{|A_v|}\right)^2 = \frac{4kT R_L}{|A_v|^2}$ | $1.876\times10^{-18}$ | $113.0$ |
| **总计（不含 $R_L$）** | — | **$2.083\times10^{-17}$** | **$1255$** |
| **总计（计入 $R_L$）** | — | **$2.271\times10^{-17}$** | **$1368$** |

从晶体管自身的二端口噪声源 $(v_{i,Q}, i_{i,Q})$ 视角来看，不含负载的精确谱密度（$2.083\times10^{-17}$）比教材近似公式（$2.029\times10^{-17}$）多出的 $0.54\times10^{-18}\ \mathrm{V^2/Hz}$（$32.5\ \Omega$），正是因为在 $(R_E + r_b)^2$ 中保留了 $r_b$ 并在 $(1/g_m + (R_E + r_b)/\beta)^2$ 中保留了 $(R_E + r_b)/\beta$，这等价于同时计入了 $v_{i,Q}$ 与 $i_{i,Q}$ 之间的正相关性（$29.5\ \Omega$）以及较小的 $2qI_Br_b^2$ 与 $2qI_C(R_E/\beta)^2$ 项。（$4kT/(2g_m) = 4.316\times10^{-19}$ 与 $2qI_C/g_m^2 = 4.326\times10^{-19}\ \mathrm{V^2/Hz}$ 仅差 $0.24\%$，源自题给常数 $4kT = 1.66\times10^{-20}\ \mathrm{V\cdot C}$ 与 $kT/q = 26\ \mathrm{mV}$ 的舍入差异。）

### 第 3 步 — dc–20 kHz 内的总等效输入噪声电压

噪声谱密度为白噪声，锐截止给出理想矩形噪声带宽 $\Delta f = 20\ \mathrm{kHz}$：

- 标准无负载近似：
  $$
  v_{i,\mathrm{rms}} = \sqrt{(2.029\times10^{-17}\ \mathrm{V^2/Hz})(2\times10^{4}\ \mathrm{Hz})} = 0.637\ \mu\mathrm{V} \approx 0.64\ \mu\mathrm{V}\quad (4.50\ \mathrm{nV/\sqrt{Hz}}).
  $$
- 不含负载精确值：
  $$
  v_{i,\mathrm{rms}} = \sqrt{(2.083\times10^{-17}\ \mathrm{V^2/Hz})(2\times10^{4}\ \mathrm{Hz})} = 0.646\ \mu\mathrm{V} \approx 0.65\ \mu\mathrm{V}\quad (4.56\ \mathrm{nV/\sqrt{Hz}}).
  $$
- 计入 10 kΩ 负载精确值：
  $$
  v_{i,\mathrm{rms}} = \sqrt{(2.271\times10^{-17}\ \mathrm{V^2/Hz})(2\times10^{4}\ \mathrm{Hz})} = 0.674\ \mu\mathrm{V} \approx 0.67\ \mu\mathrm{V}\quad (4.77\ \mathrm{nV/\sqrt{Hz}}).
  $$

因此，总等效输入噪声电压的大小为 $\approx 0.64\text{–}0.67\ \mu\mathrm{V}$ rms（约 $4.5\text{–}4.8\ \mathrm{nV/\sqrt{Hz}}$）。

### 第 4 步 — 对低阻抗信号源的适用性

1 kΩ 发射极电阻的热噪声占主导（不含 $R_L$ 时占总谱密度的 80%–82%，计入 $R_L$ 时占 73%），整个放大器相当于一个等效输入噪声电阻 $R_{\mathrm{eq}} = (\overline{v_i^2}/\Delta f)/(4kT) \approx 1.22\text{–}1.37\ \mathrm{k\Omega}$（$\approx 1.2\text{–}1.4\ \mathrm{k\Omega}$）。按有效值噪声电压计，这比在基极串联 100 kΩ 电阻的方案（$\approx 18.9\ \mu\mathrm{V}$ rms，噪声功率高出近 800 倍）安静约 28–30 倍，在获得 $R_{\mathrm{in}} > 100\ \mathrm{k\Omega}$ 的各种方法中算是合理的。

然而，对于内阻为 $R_S$ 的真正低阻抗信号源，放大器自身噪声仍占主导。当有限源电阻 $R_S$ 串联在 $v_s$ 回路中时，$R_S$ 直接叠加到第 2(b) 步的 $i_b$、$i_c$ 和 $i_{RL}$ 传递增益中的 $r_b$ 上，因此计入 $\overline{i_i^2}$ 与相关性后的精确噪声系数（noise figure）为 $\mathrm{NF} = 10\log_{10}\!\left[1 + (\overline{v_{i,\mathrm{amp}}^2}/\Delta f)/(4kTR_S)\right]$（其中 $\overline{v_{i,\mathrm{amp}}^2}/\Delta f$ 将 $r_b$ 替换为 $r_b + R_S$ 计算）。将其与仅计入电压噪声的近似值 $\mathrm{NF}_{v} = 10\log_{10}\!\left[1 + (\overline{v_i^2}/\Delta f)/(4kTR_S)\right]$（取 $\overline{v_i^2}/\Delta f = 2.03\text{–}2.27\times10^{-17}\ \mathrm{V^2/Hz}$）对比如下：

| $R_S$ | 仅计电压噪声 $\mathrm{NF}_v$ | 精确 $\mathrm{NF}$（不含 $R_L$ – 计入 $R_L$） |
|---|---|---|
| $50\ \Omega$ | $14.1\text{–}14.5\ \mathrm{dB}$ | $14.2\text{–}14.6\ \mathrm{dB}$ |
| $600\ \Omega$ | $4.8\text{–}5.2\ \mathrm{dB}$ | $5.3\text{–}5.5\ \mathrm{dB}$ |

（在 $R_S = 600\ \Omega$ 时，精确值比 $\mathrm{NF}_v$ 高出约 $0.35\ \mathrm{dB}$，主要来自基极散粒噪声的交叉项 $2(R_E + r_b)R_S\cdot 2qI_B$，等效为 $127\ \Omega$，外加等效为 $35\ \Omega$ 的 $\overline{i_i^2}R_S^2$ 项。）

低阻抗信号源并不需要 $R_{\mathrm{in}} > 100\ \mathrm{k\Omega}$。去掉 $R_E$ 后，同一级的等效噪声电阻仅为 $r_b + \frac{1}{2g_m} = 126\ \Omega$（计入 $R_L$ 精确为 $128\ \Omega$，即 $1.45\text{–}1.46\ \mathrm{nV/\sqrt{Hz}}$，20 kHz 内为 $0.205\text{–}0.206\ \mu\mathrm{V}$ rms），噪声约低 10 dB（此时在 $50\ \Omega$ 和 $600\ \Omega$ 下的精确 NF 分别降至 $5.6\ \mathrm{dB}$ 和 $1.1\ \mathrm{dB}$）。因此，在高输入电阻电路中该级可以接受，但信号源阻抗较低时，未旁路的发射极负反馈并不是最佳选择。
