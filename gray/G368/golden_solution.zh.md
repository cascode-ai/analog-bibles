噪声系数**减小**：从 $R_S = 50\ \Omega$ 时的约 $16.3\ \mathrm{dB}$ 降至 $R_S = 200\ \mathrm{k\Omega}$ 时的约 $4.5\ \mathrm{dB}$（$4.4\text{–}4.5\ \mathrm{dB}$）。

- **直流偏置与 $Q_1$ 基极处的等效输入噪声源**（室温常取 $4kT = 1.66\times10^{-20}\ \mathrm{V\cdot C}$，$q = 1.6\times10^{-19}\ \mathrm{C}$，$V_T = kT/q = 26\ \mathrm{mV}$）：尾电流 $I_{EE} = (10 - 0.7)/(100\ \mathrm{k\Omega} + 250\ \Omega) = 92.8\ \mu\mathrm{A}$，每管发射极电流 $I_E = 46.4\ \mu\mathrm{A}$（$I_C \approx 46.4\ \mu\mathrm{A}$，按精确 $\alpha = 100/101$ 为 $45.9\ \mu\mathrm{A}$；$I_B \approx 0.464\ \mu\mathrm{A}$），$1/(2g_m) = 280\ \Omega$，差模增益 $|A_d| = R_C/(1/g_m + R_E) = 18.9$。将单侧等效电压噪声电阻 $r_b + 1/(2g_m) + R_E = 980\ \Omega$ 加倍，再加上折算到输入端的负载电阻噪声 $2R_C/|A_d|^2 = 112.5\ \Omega$，得 $R_{eq} = 2.07\ \mathrm{k\Omega}$：
  $$\frac{\overline{v_i^2}}{\Delta f} = 4kT(2.07\ \mathrm{k\Omega}) = 3.44\times10^{-17}\ \mathrm{V^2/Hz}, \qquad \frac{\overline{i_i^2}}{\Delta f} \approx 2qI_B = 1.48\times10^{-25}\ \mathrm{A^2/Hz}.$$
  由于 $Q_2$ 基极接地，仅 $Q_1$ 的基极散粒噪声流经 $R_S$，因此 $\overline{i_i^2}/\Delta f$ 不加倍。
- **$50\ \Omega$ 与 $200\ \mathrm{k\Omega}$ 时的数值对比**（由 $F = 1 + \dfrac{\overline{v_i^2}}{4kTR_S\,\Delta f} + \dfrac{\overline{i_i^2}R_S}{4kT\,\Delta f}$）：
  - $R_S = 50\ \Omega$（电压噪声占主导）：$F = 1 + \dfrac{2073\ \Omega}{50\ \Omega} + 0.00045 = 42.5 \implies \mathrm{NF} = 16.3\ \mathrm{dB}$。
  - $R_S = 200\ \mathrm{k\Omega}$（电流噪声占主导）：$F = 1 + 0.0104 + 1.788 = 2.80 \implies \mathrm{NF} = 4.47\ \mathrm{dB} \approx 4.5\ \mathrm{dB}$（计入精确 $\alpha = 100/101$ 与完整相关性小信号分析时，$F = 2.81 \implies 4.48\ \mathrm{dB}$）。
- **物理解释**：最佳源电阻（optimum source resistance）为 $R_{S(\mathrm{opt})} = \sqrt{\overline{v_i^2}/\overline{i_i^2}} = 15.2\ \mathrm{k\Omega}$，对应最小噪声系数 $F_{\mathrm{opt}} = 1.27$（$1.05\ \mathrm{dB}$；计入相关性时为 $1.30$，即 $1.13\ \mathrm{dB}$）。虽然 $200\ \mathrm{k\Omega}$ 已远高于 $R_{S(\mathrm{opt})}$，此时基极电流散粒噪声占主导且 $F$ 已开始重新上升，但它仍远低于 $50\ \Omega$ 时的值——在 $50\ \Omega$ 下，放大器等效输入电压噪声是信号源热噪声的 $40$ 倍以上。

## 评分说明

+2：结论为“减小”，给出接近 $4.5\ \mathrm{dB}$（$4.2\text{–}4.8\ \mathrm{dB}$）与 $\approx 16.3\ \mathrm{dB}$（$15.9\text{–}16.6\ \mathrm{dB}$）的数值，并说明此时基极电流散粒噪声占主导（$200\ \mathrm{k\Omega}$ 已超过约 $15\ \mathrm{k\Omega}$ 的最佳源电阻）。+1：结论正确且给出了最佳源电阻/电流噪声占主导的物理解释但未给出数值，或数值计算有轻微算术/舍入偏差（如省略集电极负载噪声或轻微偏置舍入）。0：结论正确（“减小”）但理由错误（例如声称“$R_S$ 越大 $F$ 总是越小”），或方法正确但在 $\overline{i_i^2}$ 上多乘了因子 2（误将基极电流噪声加倍为 $4qI_B$，算得约 $6.6\ \mathrm{dB}$）。−2（作为事实断言）：认为相对于 $50\ \Omega$ 会“增大”，或声称 $200\ \mathrm{k\Omega}$ 时的噪声系数超过 $50\ \Omega$ 时的值（$\approx 16.3\ \mathrm{dB}$）。
