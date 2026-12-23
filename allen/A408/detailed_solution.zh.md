# 详细步骤 - A408

总传播延迟 $t_p = t_1 + t_2$ 等于前置放大器建立锁存器起始不平衡 $\Delta V_i$ 所需的时间 $t_1$，加上锁存器将 $\Delta V_i$ 再生到半个输出摆幅所需的时间 $t_2$。记满输出摆幅为 $V_{sw} = V_{OH} - V_{OL}$；将电压对 $V_{sw}$ 归一化后，$V_{sw}$ 在全程消去，而时间保持实际量纲，最终除以 $\tau_L$ 得到归一化延迟。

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

当 $v_{amp}(t_1) = \Delta V_i = 0.05\,V_{sw}$（即 $v_{amp}(t_1)/V_{sw} = 0.05$）时使能锁存器：

$$
0.25\bigl(1 - e^{-t_1/\tau_L}\bigr) = 0.05
\quad\Rightarrow\quad
1 - e^{-t_1/\tau_L} = 0.2
\quad\Rightarrow\quad
e^{-t_1/\tau_L} = 0.8,
$$

解得

$$
\frac{t_1}{\tau_L} = -\ln 0.8 = \ln\frac{5}{4} \approx 0.2231 \qquad \bigl(t_1 \approx 0.223\,\tau_L\bigr).
$$

由于只需达到放大器终值（$0.25\,V_{sw}$）的五分之一，放大器仅工作在其指数上升曲线开头近似线性的区间内。

### 第 3 步 — 锁存器再生延迟

锁存器以起始不平衡 $\Delta V_i = 0.05\,V_{sw}$ 被使能后，按 $\Delta V_i e^{t'/\tau_L}$（其中 $t' = t - t_1$）指数再生，直至达到半个输出摆幅 $V_{sw}/2 = 0.5\,V_{sw}$。代入题给锁存器延迟公式：

$$
\frac{t_2}{\tau_L} = \ln\!\left(\frac{V_{OH} - V_{OL}}{2\Delta V_i}\right) = \ln\!\left(\frac{0.5\,V_{sw}}{0.05\,V_{sw}}\right) = \ln 10 \approx 2.3026 \qquad \bigl(t_2 \approx 2.303\,\tau_L\bigr).
$$

### 第 4 步 — 总归一化传播延迟

将两段未舍入的归一化延迟相加，得

$$
\frac{t_p}{\tau_L} = \frac{t_1 + t_2}{\tau_L} = \ln\frac{5}{4} + \ln 10 = \ln 12.5 \approx 0.2231 + 2.3026 = 2.5257 \approx 2.53
$$

（即 $t_p/\tau_L \approx 2.526 \approx 2.53$，等价于 $t_p \approx 2.53\,\tau_L$）。

在该较早的交接阈值（$\Delta V_i = 0.05\,V_{sw}$）下，总延迟主要由锁存器决定。放大器迅速将小输入阶跃建立为起始不平衡，随后由锁存器将其指数放大至半摆幅。
