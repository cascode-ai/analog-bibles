# 详细步骤 - G356

用等效输入噪声源表示该超 β 差分对（与 $Q_1$ 基极串联的 $\overline{v^2}$，以及每个基极到地的 $\overline{i^2}$），加上两个源电阻 $R_S$ 的热噪声，并在两个基极端口处运用诺顿–戴维南等效变换，将全部噪声源折算为与 $v_s$ 串联的单个等效输入噪声电压。

### 第 1 步 — 静态工作点与超 β 差分对的噪声源

假设两只对称晶体管工作在正向放大区，并由理想无噪声尾电流源 $I_{EE} = 1\ \mu\mathrm{A}$ 偏置，则每只管子的发射极电流为 $I_E = I_{EE}/2 = 0.5\ \mu\mathrm{A}$。因 $\beta_1 = \beta_2 = 5000$，$\alpha = \beta/(\beta+1) \approx 0.9998 \approx 1$，故

$$
I_C \approx 0.5\ \mu\mathrm{A}, \qquad I_B = \frac{I_C}{\beta} = 0.1\ \mathrm{nA}.
$$

基极直流电流在每个 $R_S$ 上产生的压降仅为 $I_B R_S = (0.1\ \mathrm{nA})(100\ \mathrm{M\Omega}) = 10\ \mathrm{mV}$，保持两管对称处于正向放大区。取 $kT/q = 26\ \mathrm{mV}$，每只晶体管的小信号参数为

$$
g_m = \frac{I_C}{kT/q} = \frac{0.5\ \mu\mathrm{A}}{26\ \mathrm{mV}} \approx 19.23\ \mu\mathrm{A/V}, \qquad \frac{1}{2g_m} = 26\ \mathrm{k\Omega}, \qquad r_\pi = \frac{\beta}{g_m} = 260\ \mathrm{M\Omega}.
$$

忽略闪烁噪声、电容效应以及可忽略的 $2qI_B r_b^2$ 和 $2qI_C/\beta^2$ 项（$I_C/\beta^2 = 20\ \mathrm{fA} \ll I_B$），两只器件互不相关的输入电压噪声源合并为一个与 $Q_1$ 基极串联的噪声源 $\overline{v^2}$，每个基极则保留各自到地的并联电流噪声源 $\overline{i^2}$：

$$
\frac{\overline{v^2}}{\Delta f} = 2\cdot 4kT\left(r_b + \frac{1}{2g_m}\right) = 4kT(53\ \mathrm{k\Omega}) = 8.80\times 10^{-16}\ \mathrm{V^2/Hz}, \qquad \frac{\overline{i^2}}{\Delta f} \approx 2qI_B = 3.20\times 10^{-29}\ \mathrm{A^2/Hz}.
$$

### 第 2 步 — 将全部噪声源折算到 $v_s$

从无噪声差分对的 $Q_1$ 基极向信号源侧看去，支路为 $v_s$、左侧 $R_S$ 的热噪声（$4kTR_S$）及 $\overline{v^2}$ 与 $R_S$ 串联，并在 $Q_1$ 基极节点处与电流噪声源 $\overline{i^2}$ 并联。将 $\overline{i^2}$ 与 $R_S$ 支路的并联组合化为戴维南等效电路，可得到一个与 $R_S$ 串联的等效电压源，其均方噪声谱密度为

$$
\frac{\overline{v_{\mathrm{th},1}^2}}{\Delta f} = 4kTR_S + \frac{\overline{i^2}}{\Delta f}R_S^2 + \frac{\overline{v^2}}{\Delta f}.
$$

同理，从 $Q_2$ 基极向外看，右侧接地的 $R_S$（热噪声为 $4kTR_S$）与 $Q_2$ 的基极电流噪声源 $\overline{i^2}$ 并联，其戴维南等效电压源（与 $R_S$ 串联）的谱密度为

$$
\frac{\overline{v_{\mathrm{th},2}^2}}{\Delta f} = 4kTR_S + \frac{\overline{i^2}}{\Delta f}R_S^2.
$$

需要注意：虽然 $r_\pi = 260\ \mathrm{M\Omega}$ 仅为 $2.6\,R_S$（并非远大于 $R_S$），每侧电流噪声源在实际节点处会在 $R_S$ 与 $r_\pi$ 之间分流，但上述戴维南折算对任意 $r_\pi$ 均严格成立——因为有限输入电阻对信号 $v_s$ 和基极节点噪声电压施加的是完全相同的分压因子 $r_\pi/(R_S + r_\pi)$，折算到 $v_s$ 时恰好消去。

由于带理想无噪声尾电流源 $I_{EE}$ 的对称差分对抑制共模基极电压，输出（无论取差分集电极输出还是单端集电极输出）仅响应两个戴维南电压源之差 $v_{\mathrm{th},1} - v_{\mathrm{th},2}$，因此 $Q_2$ 侧的各独立噪声电压均可按相同均方值折算到 $v_s$。将全部互不相关项相加得

$$
\frac{\overline{v_{eq}^2}}{\Delta f} = 2\cdot 4kTR_S + 2\,\frac{\overline{i^2}}{\Delta f}R_S^2 + \frac{\overline{v^2}}{\Delta f}.
$$

*（$v$–$i$ 相关性校验）*：若用精确混合 $\pi$ 模型保留集电极散粒噪声 $2qI_C$ 引起的 $\overline{v^2}$ 与 $\overline{i^2}$ 相关性（其折算到 $v_s$ 的等效跨阻为 $1/g_m + (R_S + r_b)/\beta = 52\ \mathrm{k\Omega} + 20\ \mathrm{k\Omega} = 72\ \mathrm{k\Omega}$），集电极散粒噪声贡献仅从 $8.65\times 10^{-16}\ \mathrm{V^2/Hz}$ 增至 $1.66\times 10^{-15}\ \mathrm{V^2/Hz}$，变化量仅约 $8\times 10^{-16}\ \mathrm{V^2/Hz}$（占总谱密度的 $0.02\%$），因此将 $\overline{v^2}$ 与 $\overline{i^2}$ 视为不相关完全准确。

### 第 3 步 — 数值计算

| 贡献 | 表达式 | 数值（$\mathrm{V^2/Hz}$） |
|---|---|---|
| 两个源电阻 | $2(1.66\times 10^{-20}\ \mathrm{V\cdot C})(100\ \mathrm{M\Omega})$ | $3.32\times 10^{-12}$ |
| 两基极电流噪声在 $R_S$ 上的贡献 | $2(3.20\times 10^{-29}\ \mathrm{A^2/Hz})(100\ \mathrm{M\Omega})^2$ | $6.40\times 10^{-13}$ |
| 本级电压噪声源 | $\overline{v^2}/\Delta f$ | $8.80\times 10^{-16}$ |
| 合计 | $\overline{v_{eq}^2}/\Delta f$ | $3.961\times 10^{-12}\ (\approx 3.96\times 10^{-12})$ |

### 第 4 步 — 1 kHz 内的总噪声

该噪声谱密度为白噪声（点频噪声电压密度 $\sqrt{3.961\times 10^{-12}\ \mathrm{V^2/Hz}} \approx 1.99\ \mu\mathrm{V}/\sqrt{\mathrm{Hz}}$），因此在 $\Delta f = 1\ \mathrm{kHz}$ 带宽内：

$$
\overline{v_{eq}^2} = (3.961\times 10^{-12}\ \mathrm{V^2/Hz})(10^3\ \mathrm{Hz}) = 3.961\times 10^{-9}\ \mathrm{V^2}, \qquad v_{eq,\mathrm{rms}} = \sqrt{3.961\times 10^{-9}\ \mathrm{V^2}} \approx 62.9\ \mu\mathrm{V}\ (\approx 63\ \mu\mathrm{V}).
$$

两个源电阻的热噪声占总噪声功率的 $3.32/3.961 \approx 84\%$，两基极电流散粒噪声在各自 $R_S$ 上的贡献占 $0.64/3.961 \approx 16\%$，而本级电压噪声源仅占 $0.02\%$、在如此高的源阻抗下可以忽略。因此，即使面对 $100\ \mathrm{M\Omega}$ 源电阻，超 β 差分对也只在两个源电阻自身热噪声之上增加了 $10\log_{10}(3.961/3.32) \approx 0.77\ \mathrm{dB}$（$\approx 0.8\ \mathrm{dB}$）。
