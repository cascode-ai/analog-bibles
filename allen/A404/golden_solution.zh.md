取 $C = C_1 = C_2$ 及对称匹配（$g_{m1} = g_{m2}$，$g_{m3} = g_{m4}$），对 $t = 0$ 施加的阶跃输入 $\Delta V_{in}$（在线性饱和区内，$t \ge 0$）：
$$\Delta V_{out}(t) = \frac{g_{m1}}{g_{m3}}\Delta V_{in}\left(e^{t/\tau_L}-1\right), \qquad \tau_L = \frac{C}{g_{m3}}; \qquad t_p = \tau_L\ln 6 \approx 17.9\ \mathrm{ns}.$$
- 对差模半边电路列 KCL（忽略输出电导）：$sC\,\Delta V_{out} = g_{m3}\Delta V_{out} + g_{m1}\Delta V_{in}$，因此 $\Delta V_{out}(s) = \dfrac{g_{m1}\Delta V_{in}(s)}{sC-g_{m3}}$。
- 零初始输出差下的阶跃输入 $\Delta V_{in}(s) = \Delta V_{in}/s$：$\Delta V_{out}(s) = \dfrac{g_{m1}}{g_{m3}}\Delta V_{in}\left[\dfrac{1}{s-g_{m3}/C}-\dfrac{1}{s}\right] \Rightarrow \Delta V_{out}(t) = \dfrac{g_{m1}}{g_{m3}}\Delta V_{in}\left(e^{g_{m3}t/C}-1\right)$（$t \ge 0$）。
- 数值：$\tau_L = 1\ \mathrm{pF}/100\ \mu\mathrm{S} = 10\ \mathrm{ns}$，$g_{m1}/g_{m3} = 1\ \mathrm{mS}/100\ \mu\mathrm{S} = 10$。令 $10\times 0.01(V_{OH}-V_{OL})\left(e^{t_p/\tau_L}-1\right) = 0.5(V_{OH}-V_{OL})$ 得 $e^{t_p/\tau_L} = 6$，故 $t_p = (10\ \mathrm{ns})\ln 6 \approx 17.92\ \mathrm{ns} \approx 17.9\ \mathrm{ns}$。

## 评分说明

+2：正确给出表达式 $\Delta V_{out}(t) = (g_{m1}/g_{m3})\Delta V_{in}(e^{t/\tau_L}-1)$、$\tau_L = C/g_{m3} = 10\ \mathrm{ns}$（$C = C_1 = C_2$）以及 $t_p = \tau_L\ln 6 \approx 17.9\ \mathrm{ns}$（$\pm 5\%$ 以内，即 $17.0\text{–}18.8\ \mathrm{ns}$）。+1：表达式与 $\tau_L = 10\ \mathrm{ns}$ 正确但 $t_p$ 存在轻微算术笔误，或明确将略去“$-1$”项作为近似并据此一致求得 $t_p = \tau_L\ln 5 \approx 16.1\ \mathrm{ns}$。0：未犯原理性模型错误但仅求对所求两项之一（时域表达式或 $t_p$），或再生方法正确但显式将输入阶跃当作电容初始电压差处理（$\Delta V_{out}(0) = \Delta V_{in}$，得到 $t_p = \tau_L\ln 50 \approx 39.1\ \mathrm{ns}$）。−2（作为事实断言）：将时间常数取为 $C/g_{m1}$（$1\ \mathrm{ns}$）、得到指数衰减响应，或按非再生放大器模型求传播延迟。
