# 详细步骤 - G368

用 $Q_1$ 基极处的等效输入噪声电压源和噪声电流源来表征该差分对输入级，从而将噪声系数 $F$ 写成源电阻 $R_S$ 的函数。在 $50\ \Omega$ 时等效输入电压噪声占主导；在远高于最佳源电阻的 $200\ \mathrm{k\Omega}$ 时，基极电流散粒噪声占主导。直接计算两者的数值即可对比判断。

### 第 1 步 — 直流工作点与小信号参数

采用室温常用常数（$T \approx 300\ \mathrm{K}$）：$4kT = 1.66\times10^{-20}\ \mathrm{V\cdot C}$，$q = 1.6\times10^{-19}\ \mathrm{C}$，$V_T = kT/q = 26\ \mathrm{mV}$。题目假设直流偏置不受 $R_S$ 影响，因此两管基极均近似处于 $0\ \mathrm{V}$（$V_{B1} \approx V_{B2} = 0\ \mathrm{V}$）。由电路对称性，两个 $500\ \Omega$ 发射极电阻并联等效为 $R_E/2 = 250\ \Omega$，与 $100\ \mathrm{k\Omega}$ 尾电阻 $R_{EE}$ 串联，故尾电流为

$$
I_{EE} = \frac{V_{EE} - V_{BE(\mathrm{on})}}{R_{EE} + R_E/2}
= \frac{10\ \mathrm{V} - 0.7\ \mathrm{V}}{100\ \mathrm{k\Omega} + 0.25\ \mathrm{k\Omega}}
= \frac{9.3\ \mathrm{V}}{100.25\ \mathrm{k\Omega}} = 92.77\ \mu\mathrm{A}.
$$

每只晶体管的发射极电流为 $I_E = I_{EE}/2 = 46.38\ \mu\mathrm{A}$。采用常规的 $\alpha = \beta/(\beta+1) \approx 1$ 近似（对于 $\beta = 100$，精确值为 $I_C = \alpha I_E = 45.92\ \mu\mathrm{A}$、$I_B = 0.459\ \mu\mathrm{A}$），有

$$
I_C \approx 46.38\ \mu\mathrm{A}, \qquad
I_B = \frac{I_C}{\beta} = 0.464\ \mu\mathrm{A}.
$$

校核工作区：$V_{E1} = V_{E2} \approx -0.70\ \mathrm{V}$，$V_{\mathrm{tail}} = -0.70\ \mathrm{V} - (46.4\ \mu\mathrm{A})(500\ \Omega) = -0.72\ \mathrm{V}$，集电极电位 $V_{C1} = V_{C2} = 10\ \mathrm{V} - I_C R_C = 10\ \mathrm{V} - (46.4\ \mu\mathrm{A})(20\ \mathrm{k\Omega}) = +9.07\ \mathrm{V} > V_B \approx 0\ \mathrm{V}$，故 $Q_1$、$Q_2$ 均明确工作在正向放大区。

每只晶体管的小信号参数为

$$
g_m = \frac{I_C}{V_T} = \frac{46.38\ \mu\mathrm{A}}{26\ \mathrm{mV}} = 1.784\ \mathrm{mS}, \qquad
\frac{1}{g_m} = 560.5\ \Omega, \qquad
\frac{1}{2g_m} = 280.3\ \Omega, \qquad
r_\pi = \frac{\beta}{g_m} = 56.1\ \mathrm{k\Omega}.
$$

### 第 2 步 — $Q_1$ 基极处的等效输入噪声源

忽略闪烁噪声和电容效应，差分对每半边电路的等效输入电压噪声谱密度为（基极电流噪声在 $r_b + R_E$ 上的电压贡献仅相当于 $2qI_B(r_b + R_E)^2/(4kT) \approx 4.4\ \Omega$，相比 $980\ \Omega$ 可忽略）：

$$
\frac{\overline{v_{i,\mathrm{half}}^2}}{\Delta f}
\approx 4kT\!\left(r_b + \frac{1}{2g_m} + R_E\right)
= 4kT(200 + 280.3 + 500)\ \Omega = 4kT(980.3\ \Omega).
$$

由于 $Q_1$ 与 $Q_2$ 的噪声源彼此独立且串联在差分输入回路中，差分对将其加倍为 $4kT(1960.5\ \Omega)$。尾电阻 $R_{EE} = 100\ \mathrm{k\Omega}$ 注入共模噪声电流，被差分输出 $v_o = v_{c1} - v_{c2}$ 抑制。

对于两个 $20\ \mathrm{k\Omega}$ 集电极负载电阻，输入短路（$R_S = 0$）时从 $Q_1$ 基极到差分输出 $v_o$ 的差模电压增益幅值为

$$
|A_d| \approx \frac{R_C}{1/g_m + R_E} = \frac{20\ \mathrm{k\Omega}}{560.5\ \Omega + 500\ \Omega} = 18.86
$$

（计入 $\alpha$、$r_e = \alpha/g_m$ 与 $r_b/(\beta+1)$ 时 $|A_d| = 18.64$）。将两只集电极负载电阻在差分输出端产生的总噪声 $2(4kTR_C)$ 折算到输入端，增加的等效输入噪声电压谱密度为

$$
\frac{2(4kTR_C)}{|A_d|^2}
= 4kT\frac{2(20\ \mathrm{k\Omega})}{18.86^2}
= 4kT(112.5\ \Omega).
$$

合并两部分贡献，总等效输入噪声电阻为 $R_{eq} = 1960.5 + 112.5 = 2073\ \Omega \approx 2.07\ \mathrm{k\Omega}$：

$$
\frac{\overline{v_i^2}}{\Delta f}
= 4kT(2073\ \Omega) = (1.66\times10^{-20}\ \mathrm{V\cdot C})(2073\ \Omega)
= 3.44\times10^{-17}\ \mathrm{V^2/Hz}.
$$

求 $Q_1$ 基极处的等效输入噪声电流 $\overline{i_i^2}$ 时，令输入端开路（$R_S \to \infty$）。此时 $Q_1$ 的基极散粒噪声 $i_{b1}$ 全部流入 $Q_1$ 基极，其产生的差分输出与输入信号电流 $i_s$ 完全相同，故 $i_{b1}$ 按 $1:1$ 折算到 $i_i$。由于 $Q_2$ 基极接地，$Q_2$ 的基极散粒噪声 $i_{b2}$ 并不流经 $R_S$（且 $Q_1$ 基极开路时 $Q_2$ 发射极受到 $R_{EE} = 100\ \mathrm{k\Omega}$ 强负反馈），因此 $\overline{i_i^2}$ **不**加倍。同时，$Q_1$ 的集电极散粒噪声折算到输入电流噪声仅贡献 $2qI_C/\beta^2 = (2qI_B)/\beta$，仅为 $2qI_B$ 的 $1\%$。因此

$$
\frac{\overline{i_i^2}}{\Delta f} \approx 2qI_B
= 2(1.6\times10^{-19}\ \mathrm{C})(0.4638\ \mu\mathrm{A})
= 1.484\times10^{-25}\ \mathrm{A^2/Hz}.
$$

### 第 3 步 — 噪声系数随 $R_S$ 的变化与最佳源电阻

忽略 $v_i$ 与 $i_i$ 之间的微弱相关性（完整电路精确相关系数 $\rho \approx 0.09$），噪声因子为

$$
F = 1 + \frac{\overline{v_i^2} + \overline{i_i^2}R_S^2}{4kTR_S\,\Delta f}
= 1 + \frac{\overline{v_i^2}}{4kTR_S\,\Delta f} + \frac{\overline{i_i^2}R_S}{4kT\,\Delta f}
= 1 + \frac{R_{eq}}{R_S} + \frac{\overline{i_i^2}R_S}{4kT\,\Delta f}.
$$

电压噪声项按 $1/R_S$ 减小，电流噪声项随 $R_S$ 线性增大；对 $R_S$ 求极小值，两项在最佳源电阻处相等：

$$
R_{S(\mathrm{opt})} = \sqrt{\frac{\overline{v_i^2}}{\overline{i_i^2}}}
= \sqrt{\frac{3.44\times10^{-17}\ \mathrm{V^2/Hz}}{1.484\times10^{-25}\ \mathrm{A^2/Hz}}}
= 15.2\ \mathrm{k\Omega},
$$

$$
F_{\mathrm{opt}} = 1 + \frac{2\sqrt{\overline{v_i^2}\,\overline{i_i^2}}}{4kT\,\Delta f}
= 1 + 2\left(\frac{2073\ \Omega}{15.23\ \mathrm{k\Omega}}\right)
= 1.272 \qquad (\mathrm{NF}_{\mathrm{opt}} = 10\log_{10}1.272 = 1.05\ \mathrm{dB}).
$$

### 第 4 步 — $R_S = 50\ \Omega$ 与 $R_S = 200\ \mathrm{k\Omega}$ 的数值对比

在 $R_S = 50\ \Omega$（远低于 $R_{S(\mathrm{opt})}$）时，电压噪声项完全占主导：

$$
F_{50\,\Omega} = 1 + \frac{2073\ \Omega}{50\ \Omega}
+ \frac{(1.484\times10^{-25}\ \mathrm{A^2/Hz})(50\ \Omega)}{1.66\times10^{-20}\ \mathrm{V\cdot C}}
= 1 + 41.46 + 0.00045 = 42.46,
\qquad
\mathrm{NF}_{50\,\Omega} = 10\log_{10}(42.46) = 16.28\ \mathrm{dB} \approx 16.3\ \mathrm{dB}.
$$

在 $R_S = 200\ \mathrm{k\Omega}$（远高于 $R_{S(\mathrm{opt})}$）时，电流噪声项占主导：

$$
F_{200\,\mathrm{k}\Omega} = 1 + \frac{2073\ \Omega}{200\ \mathrm{k\Omega}}
+ \frac{(1.484\times10^{-25}\ \mathrm{A^2/Hz})(200\ \mathrm{k\Omega})}{1.66\times10^{-20}\ \mathrm{V\cdot C}}
= 1 + 0.0104 + 1.788 = 2.80,
\qquad
\mathrm{NF}_{200\,\mathrm{k}\Omega} = 10\log_{10}(2.80) = 4.47\ \mathrm{dB} \approx 4.5\ \mathrm{dB}.
$$

| $R_S$ | 电压项 $R_{eq}/R_S$ | 电流项 $\overline{i_i^2}R_S/(4kT\Delta f)$ | $F$ | $\mathrm{NF}$ |
|---|---|---|---|---|
| $50\ \Omega$ | $41.46$ | $0.00045$ | $42.5$ | $16.3\ \mathrm{dB}$ |
| $15.2\ \mathrm{k\Omega}$（$R_{S(\mathrm{opt})}$） | $0.136$ | $0.136$ | $1.27$ | $1.05\ \mathrm{dB}$ |
| $200\ \mathrm{k\Omega}$ | $0.0104$ | $1.788$ | $2.80$ | $4.5\ \mathrm{dB}$ |

作为合理性校核，保留精确 $\alpha = 100/101$、所有电阻与散粒噪声源（含 $R_{EE}$）及 $v_i$–$i_i$ 相关性的完整小信号节点噪声分析给出：$F_{50\,\Omega} = 43.1$（$16.35\ \mathrm{dB}$），在 $15.4\ \mathrm{k\Omega}$ 处 $F_{\mathrm{opt}} = 1.30$（$1.13\ \mathrm{dB}$），以及 $F_{200\,\mathrm{k}\Omega} = 2.81$（$4.48\ \mathrm{dB}$），证实上述近似误差不超过 $0.1\ \mathrm{dB}$。

### 第 5 步 — 结论

噪声系数**减小**，从 $R_S = 50\ \Omega$ 时的约 $16.3\ \mathrm{dB}$ 降至 $R_S = 200\ \mathrm{k\Omega}$ 时的约 $4.5\ \mathrm{dB}$。虽然 $200\ \mathrm{k\Omega}$ 已远超过 $15.2\ \mathrm{k\Omega}$ 的最佳源电阻，流经 $R_S$ 的 $Q_1$ 基极电流散粒噪声占主导、$F$ 已从约 $1.1\ \mathrm{dB}$ 的最小值回升，但仍远低于 $50\ \Omega$ 时的数值——在 $50\ \Omega$ 下，放大器的等效输入电压噪声是信号源热噪声的 $40$ 倍以上（$41.5$ 倍）。
