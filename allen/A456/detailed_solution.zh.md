# 详细步骤 - A456

直流增益足够大（$A_{vd}(0)$ 远大于静态精度所需的值）时，静态增益误差可以忽略，转换时间由运放的有限带宽决定。下面由反相输入端的电荷守恒导出电容反相级的闭环传递函数，求其阶跃响应，再求解动态建立误差降到 $0.5\ \mathrm{LSB}$ 所需的时间。

### 第 1 步 — 闭环传递函数

在 $t = 0$ 时，开关闭合，向输入电容 $C$ 的左极板施加负向阶跃 $v_{in}(t) = -V_{REF}\,u(t)$（即 $V_{in}(s) = -V_{REF}/s$）。由于两个电容初始都已放电且运放输入电流为零，对反相输入端列 KCL（等价于电荷守恒）得

$$
sC\big(V_-(s) - V_{in}(s)\big) + sC\big(V_-(s) - V_{out}(s)\big) = 0
\;\Longrightarrow\;
V_-(s) = \frac{V_{in}(s) + V_{out}(s)}{2}.
$$

同相输入端接地，故运放满足 $V_{out}(s) = -A_{vd}(s)\,V_-(s)$，即 $V_-(s) = -V_{out}(s)/A_{vd}(s)$。代入节点方程可得

$$
\frac{V_{out}(s)}{V_{in}(s)} = -\frac{C}{C}\cdot\frac{A_{vd}(s)\beta}{1 + A_{vd}(s)\beta}, \qquad \beta = \frac{C}{C + C} = \frac{1}{2},
$$

其中 $\beta = 1/2$ 为电容反馈系数。代入单极点运放模型 $A_{vd}(s) = GB/(s + \omega_a)$：

$$
\frac{V_{out}(s)}{-V_{in}(s)} = \frac{A_{vd}(s)\beta}{1 + A_{vd}(s)\beta}
= \frac{\beta\,GB}{s + \omega_a + \beta\,GB}
\approx \frac{\omega_H}{s + \omega_H}, \qquad
\omega_H = \omega_a + \beta\,GB \approx \beta\,GB.
$$

因为 $A_{vd}(0)$ 远大于 8 位 $\pm 0.5\ \mathrm{LSB}$ 静态精度所需的值（后者要求 $A_{vd}(0) \ge 1022$，即 $A_{vd}(0)\beta \ge 511$），故不仅静态增益误差 $1/\big(1 + A_{vd}(0)\beta\big) \ll 2^{-9}$ 可忽略，而且 $\omega_a = GB/A_{vd}(0) \ll \beta\,GB$，因此 $\omega_H \approx \beta\,GB$ 成立。

### 第 2 步 — 极点数值与阶跃响应

题给 $GB = 1\ \mathrm{MHz}$ 是以赫兹表示的频率，换算为角频率为 $GB = 2\pi \times 10^6\ \mathrm{rad/s}$，因此

$$
\omega_H = \frac{1}{2}\left(2\pi \times 10^6\ \mathrm{rad/s}\right) = \pi \times 10^6\ \mathrm{rad/s} \approx 3.142 \times 10^6\ \mathrm{rad/s},
\qquad
\tau = \frac{1}{\omega_H} = \frac{1}{\pi}\ \mu\mathrm{s} \approx 0.318\ \mu\mathrm{s}.
$$

代入 $V_{in}(s) = -V_{REF}/s$，输出的拉普拉斯变换为 $V_{out}(s) = \dfrac{V_{REF}}{s}\cdot\dfrac{\omega_H}{s + \omega_H}$，因此 $t \ge 0$ 时输出从 $0$ 单调上升并趋向终值 $V_{REF}$（满量程）：

$$
v_{out}(t) = V_{REF}\left(1 - e^{-\omega_H t}\right).
$$

### 第 3 步 — 建立到 ±0.5 LSB

对于参考电压为 $V_{REF}$ 的 8 位 DAC，$1\ \mathrm{LSB} = V_{REF}/2^8$，故 $0.5\ \mathrm{LSB} = V_{REF}/2^9$。剩余建立误差 $V_{REF} - v_{out}(T) = V_{REF}\,e^{-\omega_H T}$ 不得超过 $0.5\ \mathrm{LSB}$：

$$
V_{REF}\,e^{-\omega_H T} \le \frac{V_{REF}}{2^9}
\;\Longrightarrow\;
e^{-\omega_H T} \le 2^{-9}
\;\Longrightarrow\;
T \ge \frac{9\ln 2}{\omega_H} = \frac{9\ln 2}{\pi \times 10^6\ \mathrm{s^{-1}}} \approx 1.986\ \mu\mathrm{s} \approx 1.99\ \mu\mathrm{s}.
$$

因此最小转换时间为 $T_{\min} \approx 1.99\ \mu\mathrm{s}$（约 $2\ \mu\mathrm{s}$），对应闭环时间常数的 $9\ln 2 \approx 6.24$ 倍。
