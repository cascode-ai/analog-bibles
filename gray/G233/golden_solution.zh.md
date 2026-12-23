共射级：$T_0 = 104$ ns → $f_{-3\mathrm{dB}} \approx 1.53$ MHz（$\approx 1.5$ MHz）。共射–共基级：$T_0 = 26.2$ ns → $f_{-3\mathrm{dB}} \approx 6.08$ MHz（$\approx 6.1$ MHz），带宽约宽 4 倍。

- $g_m = I_C/V_T = 38.46$ mA/V（$\approx 38.5$ mA/V），$r_\pi = \beta/g_m = 2.6\ \mathrm{k\Omega}$，$C_\pi = g_m/\omega_T - C_\mu = 11.84$ pF；$R_{\pi0} = R_S\parallel r_\pi = 1.71\ \mathrm{k\Omega}$。
- 共射级：$C_\pi$：$1.71\ \mathrm{k\Omega}$ → $20.3$ ns；$C_\mu$：$1.71\ \mathrm{k\Omega} + 3\ \mathrm{k\Omega} + (38.46\ \mathrm{mA/V})(3\ \mathrm{k\Omega})(1.71\ \mathrm{k\Omega}) = 202\ \mathrm{k\Omega}$ → $80.8$ ns；$C_{cs}$：$3\ \mathrm{k\Omega}$ → $3.0$ ns；$T_0 = 104.1$ ns → $1.53$ MHz（精确值：$1.54$ MHz）。
- 共射–共基级：$Q_1$ 的负载是共基级的输入电阻 $R_x = r_\pi/(\beta+1) = r_\pi\parallel(1/g_m) = 25.7\ \Omega$。$C_{\pi1}$：$20.26$ ns；$C_{\mu1}$：$1.71\ \mathrm{k\Omega} + 25.7\ \Omega + (38.46\ \mathrm{mA/V})(25.7\ \Omega)(1.71\ \mathrm{k\Omega}) = 3.43\ \mathrm{k\Omega}$ → $1.37$ ns；$C_{cs1}$：$25.7\ \Omega$ → $0.03$ ns；$C_{\pi2}$：$25.7\ \Omega$ → $0.30$ ns；$C_{\mu2}$ 和 $C_{cs2}$（输出到交流地）：$R_L = 3\ \mathrm{k\Omega}$ → $1.20$ ns 和 $3.00$ ns；$T_0 = 26.16$ ns（$\approx 26.2$ ns）→ $6.08$ MHz（精确值：$7.10$ MHz）。
- 这里限制共射–共基级带宽的是 $C_{\pi1}$ 与 $R_S\parallel r_\pi$，因此改善幅度（$\approx 4\times$）比对应的 MOS 电路略小。

## 评分说明

+2：共射级 $\approx 1.53$ MHz（1.4–1.65 MHz）且共射–共基级 $\approx 6.08$ MHz（零值时间常数法容差 5.5–6.7 MHz；若由精确传递函数求得 $\approx 7.1$ MHz 亦可），计入全部相关电容，说明共射–共基结构大幅抑制了 $C_{\mu1}$ 的密勒倍增，并指出新的带宽瓶颈为 $C_{\pi1}$（与 $R_S\parallel r_\pi$）。+1：两电路结果均在零值时间常数法（或精确值）$\pm 20\%$ 内但缺少比较/物理解释，或漏计某个次要时间常数（例如在共射–共基级中漏计 $C_{cs2}$ 或 $C_{\mu2}$）。0：仅有一个电路正确。−2（作为事实断言）：声称共射–共基级带宽更窄，或在共射–共基级中仍按整级增益 $-g_mR_L$ 对 $C_{\mu1}$ 做密勒倍增。
