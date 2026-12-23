# 参考答案 - grsim-05-09

$HD_2 \approx 0.40\%$（更精确为 $0.395\%$），且 $HD_3 = 0$（SPICE 仿真中可忽略）。

- 两个器件均处于饱和区，且 $k'W/L$ 相等、$\lambda = 0$，因此由 $I_{D1} = I_{D2}$ 得 $V_i - V_{t1} = -V_{t2}(V_o)$，即 $V_i = V_{t1} - V_{t20} - \gamma\left(\sqrt{2\phi_f + V_o} - \sqrt{2\phi_f}\right) = 1.2\ \mathrm{V} - (0.5\ \mathrm{V^{1/2}})\left(\sqrt{0.6\ \mathrm{V} + V_o} - \sqrt{0.6\ \mathrm{V}}\right)$。
- 在 $V_o = 1\ \mathrm{V}$ 时：$V_{t2} = -0.3548\ \mathrm{V} \approx -0.355\ \mathrm{V}$，$I_D = \tfrac{1}{2}(200\ \mu\mathrm{A/V^2})(100)(0.3548\ \mathrm{V})^2 = 1.26\ \mathrm{mA}$，直流输入 $V_I = 0.9548\ \mathrm{V} \approx 0.955\ \mathrm{V}$；两个器件均饱和（$V_{DS1} = 1\ \mathrm{V} > 0.355\ \mathrm{V}$，$V_{DS2} = 2\ \mathrm{V} > 0.355\ \mathrm{V}$）。
- 求反函数得 $\sqrt{2\phi_f + V_o} = (C - V_i)/\gamma$，其中 $C = V_{t1} - V_{t20} + \gamma\sqrt{2\phi_f} \approx 1.587\ \mathrm{V}$，因此 $V_o = \gamma^{-2}(C - V_i)^2 - 2\phi_f = (4\ \mathrm{V^{-1}})(C - V_i)^2 - 0.6\ \mathrm{V}$——恰好是 $V_i$ 的二次函数。在工作点 $V_I$ 附近展开，利用 $C - V_I = \gamma\sqrt{2\phi_f + V_O} = 0.5\sqrt{1.6}\ \mathrm{V} \approx 0.6325\ \mathrm{V}$，得 $a_1 = -2(C - V_I)/\gamma^2 = -4\sqrt{1.6} \approx -5.06$，$a_2 = 1/\gamma^2 = 4\ \mathrm{V^{-1}}$，$a_3 = 0$。
- 对 $\hat v_i = 0.01\ \mathrm{V}$：$HD_2 = \tfrac{1}{2}|a_2/a_1|\hat v_i = \hat v_i/\left(4\gamma\sqrt{2\phi_f + V_O}\right) = \tfrac{1}{2}(4/5.060)(0.01) = 3.95 \times 10^{-3} \approx 0.40\%$；三次谐波为零（$HD_3 = 0$），且直流输出上移 $+0.20\ \mathrm{mV}$（平均值为 $1.0002\ \mathrm{V}$）。

## 评分说明

正确的仿真（$V_O = 1\ \mathrm{V}$ 对应直流工作点 $V_I \approx 0.955\ \mathrm{V}$，叠加 $10\ \mathrm{mV}$ 正弦激励做瞬态与傅里叶分析）应给出小信号增益 $\approx -5.06$（或 $-5.1$）、$HD_2 \approx 0.40\%$（0.35–0.45%）且 $HD_3$ 可忽略（$< 0.01\%$）。+2：由 $M_2$ 的体效应正确推得手算结果 $0.40\%$（$\pm 10\%$，即 0.36–0.44%，可采用精确二次传输函数，或隐函数求导、增益变化/三点法等等价推导），并给出与之相符的 SPICE 仿真；+1：$HD_2$ 正确，但缺少直流输入 $V_I$ 或缺少仿真验证；0：方法正确，但出现因子 2 的疏漏（例如在 $HD_2 = \tfrac{1}{2}|a_2/a_1|\hat v_i$ 中漏掉 $\tfrac{1}{2}$）；−2：因两管同服从平方律而断言失真为零（忽略体效应），或给出的数值偏差达一个数量级。
