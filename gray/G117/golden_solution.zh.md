$R_L = 2\ \mathrm{k\Omega}$ 时约为 81.8 µW（≈ 82 µW），$R_L = 10\ \mathrm{k\Omega}$ 时约为 109.5 µW（≈ 110 µW）；两种情况下功率增益均为 $\approx \beta_F = 100$（20 dB）。
- 忽略 $Q_2, Q_3$ 基极电流时，$I_Q = (V_{CC} - V_{BE(\text{on})})/R_3 = 2.86$ mA。最大不削波幅度：$\hat V_o = \min(V_{CC} - V_{CE(\text{sat})},\ I_QR_L)$，$2\ \mathrm{k\Omega}$ 时为 $5.72$ V（$Q_1$ 截止），$10\ \mathrm{k\Omega}$ 时为 $14.8$ V（$Q_1$/$Q_2$ 饱和）；负载功率 $P_L = \hat V_o^2/(2R_L)$ 分别为 $8.18$ mW 和 $10.95$ mW。
- 跟随器的电压增益 $\approx 1$，因此驱动级的信号电压幅度 $\hat V_i \approx \hat V_o$；取 $i_{c1} \approx i_{e1} = i_o$，信号基极电流幅度为 $\hat I_b \approx (\hat V_o/R_L)/\beta_F$（分别为 $28.6$ µA 和 $14.8$ µA）。
- 驱动级提供的平均信号功率 $P_i = \tfrac{1}{2}\hat V_i\hat I_b \approx P_L/\beta_F$：$\tfrac{1}{2}(5.72\ \mathrm V)(28.6\ \mu\mathrm{A}) = 81.8$ µW；$\tfrac{1}{2}(14.8\ \mathrm V)(14.8\ \mu\mathrm{A}) = 109.5$ µW。
- 功率增益 $G_P = P_L/P_i \approx \beta_F = 100$（20 dB）；若采用精确发射极关系 $i_{e1} = (\beta_F+1)i_{b1}$，则 $P_i$ 分别为 $81.0$ µW 和 $108.4$ µW，功率增益 $G_P = \beta_F + 1 = 101$（20.0 dB）。
- 若同时计入 $Q_2$ 和 $Q_3$ 的基极电流（$\beta_F = 100$），则 $I_Q = 2.86/(1 + 2/100) = 2.804$ mA（$\approx 2.80$ mA），于是 $2\ \mathrm{k\Omega}$ 时 $\hat V_o = 5.61$ V，$P_i = 78.6$ µW（若用 $\beta_F+1$ 则为 $77.8$ µW）；$10\ \mathrm{k\Omega}$ 的情况和功率增益不变。

## 评分说明

+2：两种负载下的输入信号功率均在 ±5% 以内（约 81.8 µW 和 109.5 µW），且功率增益约为 100（或 101）。由于题目仅给出了 $Q_1$ 的 $\beta_F$，对 $Q_2$ 和 $Q_3$ 也取 $\beta_F = 100$（得 $I_Q \approx 2.80$ mA，$2\ \mathrm{k\Omega}$ 时 $P_i \approx 78.6$ µW，用 $\beta_F + 1$ 时为 $77.8$ µW）同样正确。+1：功率增益正确，其中一个输入功率因轻微疏漏而有偏差。0：思路正确（功率增益 $\approx \beta_F$）但未给出输入功率，或使用直流基极电流而非信号分量计算输入功率但明确标注。−2（作为事实断言）：认为功率增益等于电压增益（$\approx 1$）、给出功率增益 $\beta_F^2$ 或偏差超过 2 倍的数值，或把负载功率当作驱动功率。
