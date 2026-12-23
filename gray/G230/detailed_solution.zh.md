# 详细步骤 - G230

对小阶跃输入，共源共栅级工作在线性小信号状态，输出即为其小信号阶跃响应（step response）。先将各零值时间常数（ZVTC）相加得到等效时间常数 $T_0$，在单极点近似（$\tau = T_0$）下估算 10%～90% 上升时间并绘制输出波形；由于本电路没有单个极点明显占主导，再用精确的三节点传递函数检验这一估计。

### 第 1 步 — 小信号参数、增益与零值时间常数

在饱和区平方律模型下，$W/L_{\text{eff}} = (100\ \mu\mathrm{m})/(1.6\ \mu\mathrm{m}) = 62.5$，两只相同 NMOS 管的跨导为

$$
g_{m1} = g_{m2} = g_m = \sqrt{2 k_n' \frac{W}{L_{\text{eff}}} I_D} = \sqrt{2(60\ \mu\mathrm{A/V^2})(62.5)(0.5\ \mathrm{mA})} = 1.936\ \mathrm{mA/V},
$$

对应 $1/g_m = 516.4\ \Omega \approx 516\ \Omega$，过驱动电压 $V_{OV} = 2I_D/g_m = 0.516\ \mathrm{V}$。由 $\lambda = 0$ 与 $\gamma = 0$ 可知两管输出电阻均为无穷大（$r_{o1} = r_{o2} \to \infty$），且 $M_2$ 的体效应跨导为零（$g_{mb2} = 0$）。因此，从共栅管 $M_2$ 源极（节点 $x$，即 $M_1$ 的漏极）看进去的输入电阻为 $1/g_{m2} = 516.4\ \Omega$，且 $M_2$ 将 $M_1$ 的漏极交流电流无损传递至 $R_L$，低频电压增益为

$$
A_0 = -g_{m1}R_L = -(1.9365\ \mathrm{mA/V})(20\ \mathrm{k\Omega}) = -38.73 \approx -38.7.
$$

因 $C_{sb} = C_{db} = 0$，每只管子仅包含 $C_{gs}$ 和 $C_{gd}$：

$$
C_{gs} = \tfrac{2}{3} W L_{\text{eff}} C_{ox} = \tfrac{2}{3}(100\ \mu\mathrm{m})(1.6\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) = 74.67\ \mathrm{fF} \approx 74.7\ \mathrm{fF}, \qquad C_{gd} = 14\ \mathrm{fF}.
$$

令 $v_i = 0$ 且其余电容开路时，各电容看到的零值电阻如下：
- $C_{gs1}$ 接在 $M_1$ 栅极与地之间，看到 $R_{gs1,0} = R_S = 10\ \mathrm{k\Omega}$；
- $C_{gd1}$ 跨接在 $M_1$ 栅极（对地电阻 $R_{\text{left}} = R_S$）与节点 $x$（对地电阻 $R_{\text{right}} = 1/g_{m2}$）之间，加测试电流求得标准跨接端口电阻 $R_{gd1,0} = R_{\text{left}} + R_{\text{right}} + g_{m1}R_{\text{left}}R_{\text{right}} = R_S + \frac{1}{g_{m2}} + \frac{g_{m1}}{g_{m2}}R_S = 20.52\ \mathrm{k\Omega}$；
- $C_{gs2}$ 接在节点 $x$ 与交流地（$M_2$ 栅极）之间，由于 $v_{g1} = 0$ 且 $r_{o1} \to \infty$，$M_1$ 无交流电流，故 $R_{gs2,0} = 1/g_{m2} = 516.4\ \Omega$；
- $C_{gd2}$ 接在输出节点 $v_o$ 与交流地（$M_2$ 栅极）之间，因 $r_{o2} \to \infty$，故 $R_{gd2,0} = R_L = 20\ \mathrm{k\Omega}$。

| 电容 | $R_{j0}$ | $R_{j0}C_j$ (ns) |
|---|---|---|
| $C_{gs1}$ | $R_S = 10\ \mathrm{k\Omega}$ | 0.747 |
| $C_{gd1}$ | $R_S + \frac{1}{g_{m2}} + \frac{g_{m1}}{g_{m2}}R_S = 20.5\ \mathrm{k\Omega}$ | 0.287 |
| $C_{gs2}$ | $1/g_{m2} = 516\ \Omega$ | 0.039 |
| $C_{gd2}$ | $R_L = 20\ \mathrm{k\Omega}$ | 0.280 |

用未舍入中间值求和，得零值时间常数总和：

$$
T_0 = 0.7467 + 0.2872 + 0.0386 + 0.2800 = 1.352\ \mathrm{ns} \approx 1.35\ \mathrm{ns}.
$$

由于 $M_1$ 从栅极到漏极的电压增益仅为 $-g_{m1}/g_{m2} = -1$，$C_{gd1}$ 不再被显著密勒倍增，因此 $T_0$ 约为普通共源级（$6.59\ \mathrm{ns}$）的五分之一。

### 第 2 步 — 10%～90% 上升时间与精确传递函数核验

时间常数为 $\tau = T_0$ 的单极点系统，其阶跃响应为 $v_o(t) = A_0 V_{\text{step}}(1 - e^{-t/\tau})$。它在 $t_{10} = \tau\ln(1/0.9) = 0.1425\ \mathrm{ns}$（$\approx 0.14\ \mathrm{ns}$）处达到终值的 $10\%$，在 $t_{90} = \tau\ln 10 = 3.114\ \mathrm{ns}$（$\approx 3.11\ \mathrm{ns}$）处达到 $90\%$，因此

$$
t_r = t_{90} - t_{10} = \tau\ln 9 \approx 2.197\,(1.352\ \mathrm{ns}) = 2.97\ \mathrm{ns} \approx 3.0\ \mathrm{ns}
$$

（通常写作 $2.2\,T_0 \approx 3.0\ \mathrm{ns}$，或等价地 $0.35/f_{-3\mathrm{dB}}$，其中 $f_{-3\mathrm{dB}} = 1/(2\pi T_0) = 118\ \mathrm{MHz}$）。

为核验单极点近似，对三个节点（$v_{g1}$、$v_x$、$v_o$）列写 KCL。由于 $r_{o2} \to \infty$，输出节点与前级 $(v_{g1}, v_x)$ 子网络完全解耦，得到精确传递函数

$$
H(s) = \frac{V_o(s)}{V_i(s)} = \frac{A_0\,(1 - s C_{gd1}/g_{m1})}{(1 + s R_L C_{gd2})\left(1 + b_{1,\text{in}} s + b_{2,\text{in}} s^2\right)},
$$

其中 $b_{1,\text{in}} = R_S C_{gs1} + R_{gd1,0}C_{gd1} + C_{gs2}/g_{m2} = 1.072\ \mathrm{ns}$，$b_{2,\text{in}} = (R_S/g_{m2})(C_{gs1}C_{gd1} + C_{gs1}C_{gs2} + C_{gd1}C_{gs2}) = 3.96\times 10^{-20}\ \mathrm{s^2}$。其三个极点为

$$
p_1 = -9.67\times 10^8\ \mathrm{rad/s}, \qquad p_2 = -\frac{1}{R_L C_{gd2}} = -3.57\times 10^9\ \mathrm{rad/s}, \qquad p_3 = -2.61\times 10^{10}\ \mathrm{rad/s},
$$

此外还有一个位于 $z = +g_{m1}/C_{gd1} = +1.38\times 10^{11}\ \mathrm{rad/s}$ 的右半平面零点（right-half-plane zero）。由于 $p_1$ 与 $p_2$ 仅相差 $3.7$ 倍，没有单个极点绝对主导，零值时间常数法对 $-3\ \mathrm{dB}$ 带宽的估计偏保守（$118\ \mathrm{MHz}$，而精确 $-3\ \mathrm{dB}$ 带宽为 $144\ \mathrm{MHz}$，对应 $0.35/f_{-3\mathrm{dB}} = 2.43\ \mathrm{ns}$）。求解精确三极点一零点阶跃响应得 $t_{10} = 0.342\ \mathrm{ns}$、$t_{90} = 2.75\ \mathrm{ns}$、$t_r = 2.41\ \mathrm{ns}$，故精确小信号上升时间为 $2.41\ \mathrm{ns}$（相较保守的零值时间常数估算值 $2.97 \approx 3.0\ \mathrm{ns}$ 略快）。

### 第 3 步 — 1 mV 阶跃输入时的输出波形

由于 $V_{\text{step}} = 1\ \mathrm{mV} \ll V_{OV} = 516\ \mathrm{mV}$，小信号线性近似准确成立。该级为反相放大，在单极点近似下

$$
v_o(t) \approx -38.7\ \mathrm{mV}\left(1 - e^{-t/1.35\ \mathrm{ns}}\right).
$$

单极点近似与精确响应在典型时刻的数值对比如下：

| $t$ (ns) | 0.1425 | 0.3422 | 1 | 2 | 3 | 5 | 7 | 300 |
|---|---|---|---|---|---|---|---|---|
| 单极点 $v_o$ (mV) | −3.87 | −8.66 | −20.2 | −29.9 | −34.5 | −37.8 | −38.5 | −38.7 |
| 精确响应 $v_o$ (mV) | −0.61 | −3.87 | −18.1 | −30.7 | −35.7 | −38.3 | −38.7 | −38.7 |

输出在单极点近似下于 $t = T_0\ln 100 = 6.23\ \mathrm{ns}$ 进入终值 $-38.7\ \mathrm{mV}$ 的 $1\%$ 以内（精确响应为 $5.14\ \mathrm{ns}$）。因此在题目要求的 $0\text{–}300\ \mathrm{ns}$ 时间轴上，波形几乎是一个竖直跳变到 $-38.7\ \mathrm{mV}$ 的阶跃，随后保持水平直线：

![1 mV 阶跃输入下 0 到 300 ns 内的输出电压波形，在约 6–7 ns 内几乎瞬间阶跃下降到 −38.7 mV 并保持平坦](/q/G230/solution-waveform.zh.svg)

前 $15\ \mathrm{ns}$ 的局部放大图对比了单极点指数响应与三极点一零点精确响应。高阶极点使起始边沿变得圆滑（$t_{10}$ 由 $0.14\ \mathrm{ns}$ 推迟至 $0.34\ \mathrm{ns}$），而更高的精确带宽使输出略早到达 $90\%$（$2.75\ \mathrm{ns}$ 对 $3.11\ \mathrm{ns}$）。因 $H(s)$ 为严格真分式（$R_S > 0$），$v_o(0^+) = 0$；右半平面零点仅在 $t \approx 13.5\ \mathrm{ps}$ 处引起约 $+0.72\ \mu\mathrm{V}$ 的微小正向尖峰（并在 $20.6\ \mathrm{ps}$ 处回零），在此坐标刻度下完全不可见：

![输出前 15 ns 局部放大图，对比单极点近似（tr = 2.97 ns）与三极点一零点精确响应（tr = 2.41 ns）](/q/G230/solution-waveform-zoom.zh.svg)

与普通共源级（$t_r \approx 14.5\ \mathrm{ns}$）相比，在相同低频增益下，共源共栅级按零值时间常数估算约快五倍（按精确阶跃响应则快近六倍）。
