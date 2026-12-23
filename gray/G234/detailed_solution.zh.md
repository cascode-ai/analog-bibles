# 详细步骤 - G234

对 1 mV 阶跃输入，基极–发射极稳态电压变化量为 $v_\pi(\infty)=V_{\text{step}}\,r_\pi/(R_S+r_\pi)\approx 0.34\ \mathrm{mV}\ll V_T=26\ \mathrm{mV}$，因此正向放大区的共射级满足小信号混合 $\pi$ 线性模型（$r_b=0$、$r_o=\infty$），输出即其阶跃响应（step response）。用零值时间常数求主时间常数，把该级建模为单极点系统，再由这一指数响应求上升时间和波形。

### 第 1 步 — 增益与主时间常数

在 $I_C=1$ mA 时，$g_m=I_C/V_T=38.46$ mA/V，$r_\pi=\beta/g_m=2.6\ \mathrm{k\Omega}$；由 $\omega_T=g_m/(C_\pi+C_\mu)$ 得 $C_\pi=g_m/(2\pi f_T)-C_\mu=11.84$ pF。基极电流流过 $r_\pi$，输入在 $R_S$ 与 $r_\pi$ 之间分压，故中频增益为

$$
A_0=-g_mR_L\,\frac{r_\pi}{R_S+r_\pi}=-115.4\times\frac{2.6}{7.6}=-39.5 .
$$

$v_i$ 置零时，基极看到 $R_{\pi0}=R_S\parallel r_\pi=1.711\ \mathrm{k\Omega}\approx 1.71\ \mathrm{k\Omega}$。各电容对应的开路电阻为：$C_\pi$ 对应 $R_{\pi0}$；对 $C_\mu$，从基极向集电极注入测试电流 $i_t$ 得 $v_t=i_tR_{\pi0}+(i_t+g_mR_{\pi0}i_t)R_L$，故 $R_{\mu0}=R_{\pi0}+R_L+g_mR_LR_{\pi0}=202.1\ \mathrm{k\Omega}\approx 202\ \mathrm{k\Omega}$（密勒项）；$C_{cs}$ 对应 $R_{cs0}=R_L=3\ \mathrm{k\Omega}$。保留未舍入中间值计算得

$$
T_0=R_{\pi0}C_\pi+R_{\mu0}C_\mu+R_LC_{cs}=(1.711\ \mathrm{k\Omega})(11.84\ \mathrm{pF})+(202.1\ \mathrm{k\Omega})(0.4\ \mathrm{pF})+(3\ \mathrm{k\Omega})(1\ \mathrm{pF})=20.3+80.8+3.0=104.1\ \mathrm{ns}.
$$

精确电路的极点位于 $-9.69\times10^{6}$ 和 $-1.18\times10^{9}$ rad/s（相差 100 倍以上；精确 $f_{-3\mathrm{dB}}=1.54\ \mathrm{MHz}$），因此用 $\tau=T_0=104.1\ \mathrm{ns}$ 的单极点（$f_{-3\mathrm{dB}}=1/(2\pi T_0)=1.53\ \mathrm{MHz}$）即可很好地描述响应。

### 第 2 步 — 10%～90% 上升时间

单极点阶跃响应 $v_o(t)=A_0V_{\text{step}}(1-e^{-t/\tau})$ 在 $\tau\ln(1/0.9)$ 时达到 10%，在 $\tau\ln10$ 时达到 90%，故

$$
t_r=\tau\ln9\approx2.2\,T_0=2.2(104.1\ \mathrm{ns})\approx229\ \mathrm{ns}
$$

（用未舍入的 $T_0\ln9=228.7\ \mathrm{ns}\approx229\ \mathrm{ns}$）。等价地，$t_r\approx0.35/f_{-3\mathrm{dB}}$。精确的两极点响应给出 227 ns。

### 第 3 步 — 1 mV 阶跃输入时的输出波形

该级为反相放大，故

$$
v_o(t)\approx-39.5\ \mathrm{mV}\left(1-e^{-t/104.1\ \mathrm{ns}}\right).
$$

| $t$ (ns) | 50 | 100 | 150 | 200 | 240 | 300 |
|---|---|---|---|---|---|---|
| $v_o$ (mV) | −15.1 | −24.4 | −30.1 | −33.7 | −35.5 | −37.3 |

![0 到 300 ns 内的输出电压：按指数规律向 −39.5 mV 下降，300 ns 时尚未建立完毕](/q/G234/solution-waveform.zh.svg)

时间常数约为 300 ns 窗口的三分之一，因此到窗口结束时输出仍在明显地趋近终值：约 240 ns 时越过 90%，300 ns 时为 −37.3 mV（94%）。位于 $g_m/C_\mu\approx9.62\times10^{10}\ \mathrm{rad/s}$ 的右半平面零点只在起始处产生可忽略的正向小尖峰（约 $0.024\ \mu\mathrm{V}$，远小于 1 µV）。
