# 详细步骤 - A409

总传播延迟 $t_p = t_1 + t_2$ 等于前置放大器达到锁存器使能不平衡 $\Delta V_i$ 所需的时间 $t_1$，加上锁存器将 $\Delta V_i$ 再生到半个输出摆幅所需的时间 $t_2$。记满输出摆幅为 $V_{sw} = V_{OH} - V_{OL}$；将电压对 $V_{sw}$ 归一化后，$V_{sw}$ 在全程消去，而时间保持实际量纲，最终除以 $\tau_L$ 得到无量纲归一化延迟。

### 第 1 步 — 放大器阶跃响应

前置放大器的直流增益为 $A_{v0} = 5\ \mathrm{V/V}$，单极点 $-3\ \mathrm{dB}$ 角频率带宽为 $\omega_{-3\,\mathrm{dB}} = 1/\tau_L\ \mathrm{rad/s}$，因此其一阶时间常数为 $\tau_a = 1/\omega_{-3\,\mathrm{dB}} = \tau_L$。从零初始输出（$v_{amp}(0) = 0$）出发，在 $t = 0$ 施加输入阶跃 $V_{in} = 0.05\,V_{sw}$，该单极点系统的阶跃响应为

$$
v_{amp}(t) = A_{v0} V_{in}\bigl(1 - e^{-t/\tau_a}\bigr) = 5\bigl(0.05\,V_{sw}\bigr)\bigl(1 - e^{-t/\tau_L}\bigr) = 0.25\,V_{sw}\bigl(1 - e^{-t/\tau_L}\bigr),
$$

以 $V_{sw}$ 归一化写作

$$
\frac{v_{amp}(t)}{V_{sw}} = 0.25\bigl(1 - e^{-t/\tau_L}\bigr).
$$

### 第 2 步 — 使能锁存器的时刻

当 $v_{amp}(t_1) = \Delta V_i = 0.1\,V_{sw}$（即 $v_{amp}(t_1)/V_{sw} = 0.1$，为放大器终值 $0.25\,V_{sw}$ 的五分之二）时使能锁存器：

$$
0.25\bigl(1 - e^{-t_1/\tau_L}\bigr) = 0.1
\quad\Rightarrow\quad
1 - e^{-t_1/\tau_L} = 0.4
\quad\Rightarrow\quad
e^{-t_1/\tau_L} = 0.6,
$$

解得

$$
\frac{t_1}{\tau_L} = -\ln 0.6 = \ln\frac{5}{3} \approx 0.5108 \qquad \bigl(t_1 \approx 0.511\,\tau_L\bigr).
$$

### 第 3 步 — 锁存器再生延迟

锁存器以起始不平衡 $\Delta V_i = 0.1\,V_{sw}$ 被使能后，按 $\Delta V_i e^{t'/\tau_L}$（其中 $t' = t - t_1$）指数再生，直至达到半个输出摆幅 $V_{sw}/2 = 0.5\,V_{sw}$。代入题给锁存器延迟公式：

$$
\frac{t_2}{\tau_L} = \ln\!\left(\frac{V_{OH} - V_{OL}}{2\Delta V_i}\right) = \ln\!\left(\frac{0.5\,V_{sw}}{0.1\,V_{sw}}\right) = \ln 5 \approx 1.6094 \qquad \bigl(t_2 \approx 1.609\,\tau_L\bigr).
$$

### 第 4 步 — 总归一化传播延迟

将两段未舍入的归一化延迟相加，得

$$
\frac{t_p}{\tau_L} = \frac{t_1 + t_2}{\tau_L} = \ln\frac{5}{3} + \ln 5 = \ln\frac{25}{3} \approx 0.5108 + 1.6094 = 2.1203 \approx 2.12
$$

（即 $t_p/\tau_L \approx 2.120 \approx 2.12$，等价于 $t_p \approx 2.12\,\tau_L$）。

作为交接阈值权衡的合理性检查，若更早在 $\Delta V_i = 0.05\,V_{sw}$ 处使能锁存器，则有 $t_p/\tau_L = \ln(5/4) + \ln 10 = \ln 12.5 \approx 2.53$；等到 $0.1\,V_{sw}$ 再使能会使归一化放大器延迟增加 $\ln(4/3) \approx 0.29$，但使锁存器延迟减少 $\ln 2 \approx 0.69$，净缩短 $\ln(3/2) \approx 0.41$。但继续推迟使能最终不再划算，因为放大器输出趋近终值 $0.25\,V_{sw}$ 的速度越来越慢；对一般归一化阈值 $x = \Delta V_i/V_{sw}$，有 $t_p(x)/\tau_L = \ln[0.5/(x(1-4x))]$，在 $x = 0.125$（放大器终值的一半）处取得最小归一化延迟 $t_p/\tau_L = \ln 8 \approx 2.08$。
