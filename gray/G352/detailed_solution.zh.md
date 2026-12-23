# 详细步骤 - G352

在理想电压源驱动下，只有该小电流共射级的等效输入噪声电压起作用。先求小信号参数，再推导等效输入点噪声电压谱密度，在 20 kHz 理想矩形带宽内积分，最后依据等效噪声电阻评判该电路对低阻抗信号源的适用性。

### 第 1 步 — 起作用的噪声源与小信号参数

对于内阻为 $R_S$ 的信号源，总等效输入均方噪声电压谱密度为

$$
\frac{\overline{v_{i,\mathrm{tot}}^2}}{\Delta f} = 4kTR_S + \frac{\overline{v_i^2}}{\Delta f} + \frac{\overline{i_i^2}}{\Delta f}R_S^2 + 2R_S\,\mathrm{Re}\!\left(\frac{\overline{v_i i_i^*}}{\Delta f}\right).
$$

由于电路由理想电压源驱动（$R_S = 0$），信号源热噪声、输入噪声电流项以及相关项均严格为零，只剩下 $\overline{v_i^2}/\Delta f$。因此，该小电流级输入噪声电流小的优点在这里没有作用。

对于工作在正向放大区的 NPN 晶体管，已知 $I_C = 13\ \mu\mathrm{A}$、$\beta = 50$、$r_b = 100\ \Omega$、$R_L = 10\ \mathrm{k\Omega}$、$V_T = kT/q = 26\ \mathrm{mV}$，其混合 $\pi$ 小信号参数为

$$
g_m = \frac{I_C}{V_T} = \frac{13\ \mu\mathrm{A}}{26\ \mathrm{mV}} = 0.5\ \mathrm{mS}, \qquad
r_\pi = \frac{\beta}{g_m} = \frac{50}{0.5\ \mathrm{mS}} = 100\ \mathrm{k\Omega}, \qquad
I_B = \frac{I_C}{\beta} = 0.26\ \mu\mathrm{A}.
$$

小信号输入电阻为 $R_{\mathrm{in}} = r_b + r_\pi = 100.1\ \mathrm{k\Omega} \approx 100\ \mathrm{k\Omega}$（与题意相符，且满足 $r_\pi \gg r_b$），电压增益幅值为

$$
|A_v| = g_m R_L \frac{r_\pi}{r_b + r_\pi} = (0.5\ \mathrm{mS})(10\ \mathrm{k\Omega})\frac{100}{100.1} = 4.995 \approx g_m R_L = 5.
$$

（题中未给出有限的无噪声输出电阻 $r_o$；即使与 $R_L$ 并联存在，它对信号电流和集电极节点各噪声电流的缩放比例完全相同，在折算到输入端时会相互抵消。）

### 第 2 步 — 等效输入点噪声电压谱密度

令输入端短路（$v_s = 0$）以求 $\overline{v_i^2}/\Delta f$。忽略闪烁噪声和电容效应后，电路中存在四个统计独立的白噪声源：

1. **基区电阻热噪声** $\overline{v_{rb}^2}/\Delta f = 4kTr_b$ 串联在基极支路中，直接折算到输入端为 $4kTr_b = (1.66\times10^{-20}\ \mathrm{V\cdot C})(100\ \Omega) = 1.66\times10^{-18}\ \mathrm{V^2/Hz}$。
2. **基极电流散粒噪声** $\overline{i_b^2}/\Delta f = 2qI_B$ 跨接在内基极与发射极之间。在 $v_s = 0$ 时它流过 $r_b \parallel r_\pi$，折算到输入端为 $2qI_B r_b^2 = 2(1.6\times10^{-19}\ \mathrm{C})(0.26\times10^{-6}\ \mathrm{A})(100\ \Omega)^2 = 8.32\times10^{-22}\ \mathrm{V^2/Hz}$（等效电阻仅 $0.05\ \Omega$），完全可以忽略。
3. **集电极电流散粒噪声** $\overline{i_c^2}/\Delta f = 2qI_C$ 位于集电极节点。利用 $r_\pi \gg r_b$ 经 $g_m^2$ 折算到输入端得
   $$
   \frac{2qI_C}{g_m^2} = \frac{2q(g_m V_T)}{g_m^2} = \frac{2kT}{g_m} = 4kT\left(\frac{1}{2g_m}\right),
   $$
   其中 $\frac{1}{2g_m} = \frac{1}{2(0.5\ \mathrm{mS})} = 1\ \mathrm{k\Omega}$，贡献 $4kT(1000\ \Omega) = 1.66\times10^{-17}\ \mathrm{V^2/Hz}$。（若直接代入 $q = 1.6\times10^{-19}\ \mathrm{C}$ 计算 $2qI_C/g_m^2$，得 $1.664\times10^{-17}\ \mathrm{V^2/Hz}$，两者 0.24% 的微小差异源于题给常数 $4qV_T = 1.664\times10^{-20}$ 与 $4kT = 1.66\times10^{-20}\ \mathrm{V\cdot C}$ 的舍入。）
4. **负载电阻热噪声** $\overline{i_L^2}/\Delta f = 4kT/R_L$ 并联在 $R_L$ 两端。经 $g_m^2$ 折算到输入端得 $\frac{4kT}{g_m^2 R_L}$，其等效噪声电阻为
   $$
   \frac{1}{g_m^2 R_L} = \frac{1}{(0.5\ \mathrm{mS})^2(10\ \mathrm{k\Omega})} = 400\ \Omega,
   $$
   贡献 $4kT(400\ \Omega) = 6.64\times10^{-18}\ \mathrm{V^2/Hz}$。

将各不相关噪声项相加，得到等效输入点噪声电压谱密度：

$$
\frac{\overline{v_i^2}}{\Delta f} = 4kT\left(r_b + \frac{1}{2g_m}\right) + \frac{4kT}{g_m^2 R_L}
= (1.66\times10^{-20}\ \mathrm{V\cdot C})(100 + 1000 + 400)\ \Omega = 2.49\times10^{-17}\ \mathrm{V^2/Hz},
$$

对应等效噪声电阻 $R_{\mathrm{eq}} = 1.5\ \mathrm{k\Omega}$，点噪声电压 $\sqrt{2.49\times10^{-17}}\ \mathrm{V}/\sqrt{\mathrm{Hz}} \approx 4.99\ \mathrm{nV}/\sqrt{\mathrm{Hz}}$。不计负载项时，$R_{\mathrm{eq}} = 1.1\ \mathrm{k\Omega}$，谱密度为 $\overline{v_i^2}/\Delta f = 4kT(1100\ \Omega) = 1.826\times10^{-17}\ \mathrm{V^2/Hz}$（$\approx 4.27\ \mathrm{nV}/\sqrt{\mathrm{Hz}}$）。（若保留精确分压因子 $\left(\frac{r_b+r_\pi}{r_\pi}\right)^2 = 1.002$ 及 $2qI_B r_b^2$，谱密度仅变化 0.2%。）

### 第 3 步 — dc–20 kHz 内的总噪声

在锐截止（理想矩形）带宽 $\Delta f = 20\ \mathrm{kHz} = 2\times10^4\ \mathrm{Hz}$ 内谱密度为白噪声，积分得

$$
v_{i,\mathrm{rms}} = \sqrt{\frac{\overline{v_i^2}}{\Delta f}\,\Delta f}
= \sqrt{(2.49\times10^{-17}\ \mathrm{V^2/Hz})(2\times10^4\ \mathrm{Hz})}
= 0.706\ \mu\mathrm{V} \approx 0.71\ \mu\mathrm{V}.
$$

仅计晶体管时（使用未舍入的谱密度 $1.826\times10^{-17}\ \mathrm{V^2/Hz}$）：

$$
v_{i,\mathrm{rms,BJT}} = \sqrt{(1.826\times10^{-17}\ \mathrm{V^2/Hz})(2\times10^4\ \mathrm{Hz})}
= 0.604\ \mu\mathrm{V} \approx 0.60\ \mu\mathrm{V}.
$$

（若直接按 $2qI_C/g_m^2$ 计算，计入 $R_L$ 得 $0.706\ \mu\mathrm{V}$，不计 $R_L$ 得 $0.605\ \mu\mathrm{V} \approx 0.60\ \mu\mathrm{V}$；保留精确 $r_b/r_\pi$ 因子时分别得 $0.707\ \mu\mathrm{V}$ 和 $0.606\ \mu\mathrm{V}$。）

### 第 4 步 — 对低阻抗信号源的适用性

等效输入噪声电阻为 $R_{\mathrm{eq}} = r_b + \frac{1}{2g_m} + \frac{1}{g_m^2 R_L} = 1.5\ \mathrm{k\Omega}$（仅晶体管为 $1.1\ \mathrm{k\Omega}$）。它主要由小偏置电流下的集电极散粒噪声决定（$\frac{1}{2g_m} = 1\ \mathrm{k\Omega}$），而较低的增益（$g_m R_L = 5$）使 10 kΩ 负载电阻贡献了 $400\ \Omega$（占总噪声功率的 27%）。与其他实现 $R_{\mathrm{in}} \approx 100\ \mathrm{k\Omega}$ 的电路相比，这与 1 kΩ 发射极负反馈级（≈ 0.64–0.67 µV）相当，比基极串联 100 kΩ 电阻的电路（≈ 19 µV）安静约 27–31 倍，因此该级可以使用。

不过它并未针对低阻抗信号源优化。降低 $I_C$ 减小了 $I_B$，从而降低等效输入噪声电流谱密度 $\overline{i_i^2}/\Delta f \approx 2qI_B = 8.32\times10^{-26}\ \mathrm{A^2/Hz}$，但这只在 $R_S$ 较大时有利（本级的最佳源电阻约为 $R_{S,\mathrm{opt}} \approx \sqrt{\overline{v_i^2}/\overline{i_i^2}} \approx 17\ \mathrm{k\Omega}$）。当 $R_S \to 0$ 时，只有 $\overline{v_i^2}$ 起作用，而主导项 $\frac{1}{2g_m} = \frac{V_T}{2I_C}$ 会随 $I_C$ 减小而增大（例如在 $R_S = 50\ \Omega$ 时，$R_{\mathrm{eq}} = 1.1\text{–}1.5\ \mathrm{k\Omega}$ 对应的噪声系数高达 $\mathrm{NF} \approx 10\log_{10}(1 + R_{\mathrm{eq}}/R_S) \approx 13.6\text{–}14.9\ \mathrm{dB}$）。低阻抗信号源不需要 $R_{\mathrm{in}} \approx 100\ \mathrm{k\Omega}$；将同一晶体管在无负反馈下偏置到 $I_C = 0.5\ \mathrm{mA}$ 时，$g_m$ 增大至 $19.2\ \mathrm{mS}$，$\frac{1}{2g_m}$ 降至 $26\ \Omega$，$\frac{1}{g_m^2 R_L}$ 降至 $0.27\ \Omega$，等效噪声电阻降至 $R_{\mathrm{eq}} \approx 126\ \Omega$（输入噪声电压谱密度 $\overline{v_i^2}/\Delta f \approx 4kT(126\ \Omega) = 2.09\times10^{-18}\ \mathrm{V^2/Hz}$，20 kHz 内有效值约 $0.205\ \mu\mathrm{V}$，电压噪声约低 3–3.5 倍，在 $50\ \Omega$ 源阻抗下 $\mathrm{NF} \approx 5.5\ \mathrm{dB}$）。
