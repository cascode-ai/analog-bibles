# 详细步骤 - G229

对小阶跃输入，该共源级工作在线性小信号状态，输出即为其小信号阶跃响应（step response）。先用零值时间常数法（ZVTC）求主时间常数，再与精确传递函数核对单极点近似的有效性，最后由此求出 10%～90% 上升时间并绘制 0–300 ns 的输出波形。

### 第 1 步 — 小信号参数、增益与主时间常数

在饱和区平方律模型下，$W/L_{\text{eff}} = (100\ \mu\mathrm{m})/(1.6\ \mu\mathrm{m}) = 62.5$，跨导与过驱动电压为

$$
g_m = \sqrt{2 k_n' \frac{W}{L_{\text{eff}}} I_D} = \sqrt{2(60\ \mu\mathrm{A/V^2})(62.5)(0.5\ \mathrm{mA})} = 1.936\ \mathrm{mA/V}, \qquad V_{OV} = \frac{2 I_D}{g_m} = 0.516\ \mathrm{V}.
$$

由 $\lambda = 0$ 知晶体管输出电阻 $r_o \to \infty$，因此漏极交流负载即为 $R_L = 20\ \mathrm{k\Omega}$，低频电压增益为

$$
A_0 = -g_m R_L = -(1.9365\ \mathrm{mA/V})(20\ \mathrm{k\Omega}) = -38.73 \approx -38.7.
$$

由于 $C_{sb} = C_{db} = 0$，高频小信号模型中仅存在 $C_{gs}$ 和 $C_{gd}$：

$$
C_{gs} = \tfrac{2}{3} W L_{\text{eff}} C_{ox} = \tfrac{2}{3}(100\ \mu\mathrm{m})(1.6\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) = 74.67\ \mathrm{fF} \approx 74.7\ \mathrm{fF}, \qquad C_{gd} = 14\ \mathrm{fF}.
$$

令输入源置零（$v_i = 0$），$C_{gs}$ 看到的零值电阻（令 $C_{gd} = 0$）为 $R_{gs0} = R_S = 10\ \mathrm{k\Omega}$；$C_{gd}$ 看到的零值电阻（令 $C_{gs} = 0$）包含密勒倍增项：

$$
R_{gd0} = R_S + R_L + g_m R_L R_S = 10\ \mathrm{k\Omega} + 20\ \mathrm{k\Omega} + (1.9365\ \mathrm{mA/V})(20\ \mathrm{k\Omega})(10\ \mathrm{k\Omega}) = 417.3\ \mathrm{k\Omega} \approx 417\ \mathrm{k\Omega}.
$$

用未舍入中间值相加，得零值时间常数总和：

$$
T_0 = R_{gs0} C_{gs} + R_{gd0} C_{gd} = (10\ \mathrm{k\Omega})(74.67\ \mathrm{fF}) + (417.3\ \mathrm{k\Omega})(14\ \mathrm{fF}) = 0.747\ \mathrm{ns} + 5.842\ \mathrm{ns} = 6.59\ \mathrm{ns}.
$$

对栅极和漏极列写 KCL 节点方程，可得精确传递函数

$$
H(s) = \frac{V_o(s)}{V_i(s)} = \frac{A_0\,(1 - s C_{gd}/g_m)}{1 + b_1 s + b_2 s^2},
$$

其中 $b_1 = T_0 = 6.589\ \mathrm{ns}$，$b_2 = R_S R_L C_{gs} C_{gd} = 2.09\times 10^{-19}\ \mathrm{s^2}$。其两个极点位于 $p_1 = -1.525\times 10^8\ \mathrm{rad/s}$（$\approx -1.53\times 10^8\ \mathrm{rad/s}$）和 $p_2 = -3.136\times 10^{10}\ \mathrm{rad/s}$（$\approx -3.14\times 10^{10}\ \mathrm{rad/s}$），相差 $206$ 倍（大于 $200$ 倍）；右半平面零点（right-half-plane zero）位于 $z = g_m/C_{gd} = +1.38\times 10^{11}\ \mathrm{rad/s}$。因此采用 $\tau = T_0 = 6.59\ \mathrm{ns}$ 的单一主极点模型即可准确描述阶跃响应。

### 第 2 步 — 10%～90% 上升时间

单主极点系统对阶跃输入 $V_{\text{step}}$ 的响应为 $v_o(t) = A_0 V_{\text{step}}(1 - e^{-t/\tau})$。它在 $t_{10} = \tau\ln(1/0.9) = 0.1054\,\tau = 0.694\ \mathrm{ns}$（$\approx 0.69\ \mathrm{ns}$）处达到终值的 $10\%$，在 $t_{90} = \tau\ln 10 = 2.303\,\tau = 15.17\ \mathrm{ns}$（$\approx 15.2\ \mathrm{ns}$）处达到 $90\%$，因此

$$
t_r = t_{90} - t_{10} = \tau\ln 9 \approx 2.197\,(6.589\ \mathrm{ns}) = 14.48\ \mathrm{ns} \approx 14.5\ \mathrm{ns}
$$

（通常写作 $2.2\,\tau \approx 14.5\ \mathrm{ns}$）。等价地，$t_r \approx 0.35/f_{-3\mathrm{dB}}$，其中 $f_{-3\mathrm{dB}} = 1/(2\pi T_0) = 24.2\ \mathrm{MHz}$（精确的 $-3\ \mathrm{dB}$ 带宽为 $24.3\ \mathrm{MHz}$）。求解含右半平面零点的精确两极点阶跃响应得 $t_{10} = 0.730\ \mathrm{ns}$、$t_{90} = 15.14\ \mathrm{ns}$、$t_r = 14.4\ \mathrm{ns}$，与单极点估算值相差不到 $0.5\%$。

### 第 3 步 — 1 mV 阶跃输入时的输出波形

由于 $V_{\text{step}} = 1\ \mathrm{mV} \ll V_{OV} = 516\ \mathrm{mV}$，小信号线性近似误差在 $0.1\%$ 以内。该级反相放大，输出 $v_o(t)$ 从 $0$ 按指数规律下降至 $-38.7\ \mathrm{mV}$：

$$
v_o(t) \approx -38.7\ \mathrm{mV}\left(1 - e^{-t/6.59\ \mathrm{ns}}\right).
$$

| $t$ (ns) | 0.694 | 5 | 10 | 15.2 | 20 | 30 | 300 |
|---|---|---|---|---|---|---|---|
| $v_o$ (mV) | −3.87 | −20.6 | −30.2 | −34.9 | −36.9 | −38.3 | −38.7 |

![1 mV 阶跃输入下 0–300 ns 内输出电压由 0 按指数规律下降到 −38.7 mV，局部放大图展示 0–35 ns 内的 10%（0.69 ns）与 90%（15.2 ns）点、tr ≈ 14.5 ns 及 30.3 ns 的 1% 建立点](/q/G229/solution-waveform.zh.svg)

输出在 $t = T_0\ln 100 = 30.3\ \mathrm{ns}$（$\approx 30\ \mathrm{ns}$）后进入终值的 $1\%$ 以内，并在 $300\ \mathrm{ns}$ 窗口的其余时间内保持在 $-38.7\ \mathrm{mV}$。由于 $H(s)$ 为严格真分式（$R_S > 0$ 限制了流入 $C_{gs}$ 与 $C_{gd}$ 的初始电流），$v_o(0^+) = 0$，并不存在瞬时跳变；右半平面零点使初始斜率为正，即 $\left.dv_o/dt\right|_{0^+} = V_{\text{step}}/(R_S C_{gs}) = +1.34\times 10^6\ \mathrm{V/s}$，从而在 $t \approx 6.5\ \mathrm{ps}$ 处产生仅约 $+4.2\ \mu\mathrm{V}$ 的微小正向尖峰（并在 $t \approx 13\ \mathrm{ps}$ 处回零），在此坐标刻度下完全不可见。
