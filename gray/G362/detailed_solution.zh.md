# 详细步骤 - G362

在标准的不相关噪声发生器模型中，500 Hz 处的基极电流闪烁噪声叠加在基极散粒噪声上，只增大等效输入噪声电流。先由 1 kHz 转折频率求出这一增量，再应用不相关噪声源下点噪声系数最小值的闭式解。最后检验计入相关性以及基极电流噪声流经 $r_b$ 时的完整结果。

### 第 1 步 — 500 Hz 处的基极电流噪声与等效输入噪声源

直流基极电流与跨导为

$$
I_B = \frac{I_C}{\beta_F} = \frac{2\ \mathrm{mA}}{50} = 40\ \mu\mathrm{A},\qquad
g_m = \frac{I_C}{kT/q} = \frac{2\ \mathrm{mA}}{26\ \mathrm{mV}} = 76.9\ \mathrm{mS},
$$

故 $1/g_m = 13\ \Omega$，$1/(2g_m) = 6.5\ \Omega$。

转折频率 $f_c$ 处闪烁项 $K_1I_B/f$ 等于散粒项 $2qI_B$，故 $K_1I_B = 2qI_Bf_c$，在 $f = 500\ \mathrm{Hz}$ 处有

$$
\frac{\overline{i_b^2}}{\Delta f} = 2qI_B\left(1 + \frac{f_c}{f}\right) = 2qI_B\left(1 + \frac{1000\ \mathrm{Hz}}{500\ \mathrm{Hz}}\right) = 3\cdot 2qI_B = 3.84\times 10^{-23}\ \mathrm{A^2/Hz}.
$$

在标准的不相关噪声源近似下（忽略 $i_b r_b$ 与 $i_c/\beta_F$ 项），闪烁噪声仅进入等效输入噪声电流，使 $\overline{i_i^2}$ 变为三倍，而 $\overline{v_i^2}$ 保持不变：

$$
\frac{\overline{v_i^2}}{\Delta f} = 4kT\left(r_b + \frac{1}{2g_m}\right) = 1.66\times 10^{-20}\,(100 + 6.5) = 1.768\times 10^{-18}\ \mathrm{V^2/Hz},
$$

$$
\frac{\overline{i_i^2}}{\Delta f} = 3\,\frac{2qI_C}{\beta_F} = 3.84\times 10^{-23}\ \mathrm{A^2/Hz}.
$$

### 第 2 步 — 最佳源电阻与点噪声系数

对于不相关噪声源，点噪声系数

$$
F = 1 + \frac{\overline{v_i^2} + \overline{i_i^2}R_S^2}{4kTR_S\,\Delta f}
$$

在 $dF/dR_S = 0$ 即 $\overline{i_i^2}R_S^2 = \overline{v_i^2}$ 时取得最小值：

$$
R_{S(\mathrm{opt})} = \sqrt{\frac{\overline{v_i^2}}{\overline{i_i^2}}},\qquad
F_{\mathrm{opt}} = 1 + \frac{2\sqrt{\overline{v_i^2}\,\overline{i_i^2}}}{4kT\,\Delta f}.
$$

利用 $2qI_C = 2kTg_m = (4kT/2)g_m$，不计闪烁噪声时的白噪声基准为

$$
2g_m r_b = 2(76.92\ \mathrm{mS})(100\ \Omega) = 15.38,\qquad
1 + 2g_m r_b = 16.38,
$$

$$
R_{S(\mathrm{opt}),\mathrm{white}} = \frac{\sqrt{\beta_F}}{g_m}\sqrt{1 + 2g_m r_b} = 372\ \Omega,\qquad
F_{\mathrm{opt,white}} - 1 = \sqrt{\frac{1 + 2g_m r_b}{\beta_F}} = \sqrt{\frac{16.38}{50}} = 0.572,
$$

对应 $F_{\mathrm{opt,white}} = 1.572$（$1.97\ \mathrm{dB}$）。$\overline{i_i^2}$ 变为三倍，使 $R_{S(\mathrm{opt})}$ 除以 $\sqrt{3}$，$F_{\mathrm{opt}} - 1$ 乘以 $\sqrt{3}$。

### 第 3 步 — 500 Hz 处的数值

由白噪声结果按比例缩放：

$$
R_{S(\mathrm{opt})} = \frac{372\ \Omega}{\sqrt{3}} \approx 215\ \Omega,\qquad
F_{\mathrm{opt}} = 1 + \sqrt{3}\,(0.5724) \approx 1.992 \approx 1.99,
$$

$$
10\log_{10}(1.992) \approx 2.99\ \mathrm{dB} \approx 3.0\ \mathrm{dB}.
$$

直接代入 $\overline{v_i^2}/\Delta f = 1.768\times 10^{-18}\ \mathrm{V^2/Hz}$、$\overline{i_i^2}/\Delta f = 3.84\times 10^{-23}\ \mathrm{A^2/Hz}$ 与 $4kT = 1.66\times 10^{-20}\ \mathrm{V\cdot C}$，得到 $R_{S(\mathrm{opt})} = 214.6\ \Omega \approx 215\ \Omega$、$F_{\mathrm{opt}} = 1.993$（$2.99\ \mathrm{dB} \approx 3.0\ \mathrm{dB}$），在三位有效数字内完全一致；而在远高于闪烁噪声转折频率处为 1.97 dB。

### 第 4 步 — 计入相关性的计算

在完整的低频混合 $\pi$ 噪声模型中，基极电流噪声 $\overline{i_b^2}$（含闪烁分量）接在内基极与发射极之间，因此流经 $r_b + R_S$；而集电极散粒噪声 $\overline{i_c^2} = 2qI_C\Delta f$ 折算到输入端为 $i_c[(R_S + r_b)/\beta_F + 1/g_m]$。将四个互不相关的物理噪声源（$4kTR_S$、$4kTr_b$、$\overline{i_b^2}$、$\overline{i_c^2}$）直接叠加，得到

$$
F(R_S) = 1 + \frac{r_b}{R_S} + \frac{\overline{i_b^2}/\Delta f}{4kT}\frac{(R_S + r_b)^2}{R_S} + \frac{2qI_C}{4kT\,R_S}\left(\frac{R_S + r_b}{\beta_F} + \frac{1}{g_m}\right)^2 = C_0 + \frac{C_{-1}}{R_S} + C_1 R_S,
$$

在 500 Hz 处有 $C_0 = 1.486$、$C_{-1} = 131.8\ \Omega$、$C_1 = 2.329\times 10^{-3}\ \Omega^{-1}$。取极小值得 $R_{S(\mathrm{opt})} = \sqrt{C_{-1}/C_1} = 237.9\ \Omega \approx 238\ \Omega$，$F_{\mathrm{opt}} = C_0 + 2\sqrt{C_{-1}C_1} = 2.594 \approx 2.59$（4.14 dB $\approx$ 4.1 dB，无闪烁噪声时为 385 Ω 与 2.51 dB）。两种处理中，闪烁噪声都会降低最佳源电阻，并使 500 Hz 处的最小点噪声系数升高约 1.0–1.6 dB。
