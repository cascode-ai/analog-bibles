# 参考答案 - G016

$r_o\approx182$ kΩ，对应的局部厄利电压幅值 $V_A\approx90.9$ V。

在 $V_{BE}$ 固定时，均匀基区有 $|I_C|\propto1/W_B$。将题给耗尽层宽度变化率作为耗尽区向中性基区推进的速率，故 $dW_B/d|V_{CE}|=-0.11\ \mu\mathrm{m/V}$。因此

$$
g_o=\frac{\partial|I_C|}{\partial|V_{CE}|}
=\frac{|I_C|}{W_B}\left|\frac{dW_B}{d|V_{CE}|}\right|,
\quad
V_A=\frac{10\ \mu\mathrm m}{0.11\ \mu\mathrm{m/V}}=90.9\ \mathrm V,
\quad
r_o=\frac{1}{g_o}=\frac{90.9\ \mathrm V}{0.5\ \mathrm{mA}}\approx182\ \mathrm{k\Omega}.
$$

## 评分说明

- +2：$V_A$ 约为 91 V，且 $r_o$ 在 175–190 kΩ 内。
- +1：方法正确，有小失误。
- 0：$V_A$ 正确，但代入电流时失误导致 $r_o$ 错误。
- −2（明确断言）：颠倒 $V_A$ 与基区宽度变化率的公式（例如得 0.011 V 或 0.11 V），或 $r_o$ 错几个数量级。
