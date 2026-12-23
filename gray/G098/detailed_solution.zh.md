# 详细步骤 - G098

运放迫使 $R_1$ 和 $R_2$ 上的电压相等，所以两路电流之比由 $R_2/R_1$ 决定，$R_3$ 上得到的 $\Delta V_{BE}$ 因而与绝对温度成正比（PTAT）。先由给定的 $I_1$ 和 $\Delta V_{BE}$ 求出 $I_2$ 和 $R_3$。再说明两路偏置电流都是 PTAT 的，由此确定零温度系数的输出电压。最后选取 $R_1$ 和 $R_2$ 来产生这一电压。

### 第 1 步 — 工作区、电流比与 $R_3$

$Q_1$ 与 $Q_2$ 均为二极管接法（$V_{BC}=0$），因此在有效工作点（$I_1,I_2>0$）下两管均工作在正向放大区。理想运放输入电流为零且两输入端电位相等（$V_+=V_-$）；忽略基极电流后，$I_{C1}=I_1$（流经 $R_1$ 与 $Q_1$），$I_{C2}=I_2$（流经 $R_2$、$R_3$ 与 $Q_2$）。$R_1$ 和 $R_2$ 上端均接 $V_{OUT}$，下端分别接运放两输入端，故 $I_1R_1=I_2R_2$。在 $Q_2$ 一侧，反相输入端电位为 $V_{BE2}+I_2R_3$；在 $Q_1$ 一侧，同相输入端电位为 $V_{BE1}$。由于 $Q_1$ 与 $Q_2$ 相同（$I_{S1}=I_{S2}=I_S$），

$$
I_2R_3 = V_{BE1} - V_{BE2} = V_T\ln\frac{I_1}{I_2} = 100\ \mathrm{mV}.
$$

代入 $V_T = 25.7\ \mathrm{mV}$ 与 $I_1 = 200\ \mu\mathrm{A}$ 求解：

$$
\frac{I_1}{I_2} = e^{100\ \mathrm{mV}/25.7\ \mathrm{mV}} = e^{3.8911} = 48.96 \approx 49.0,\qquad
I_2 = \frac{200\ \mu\mathrm{A}}{48.96} = 4.085\ \mu\mathrm{A} \approx 4.08\ \mu\mathrm{A},
$$

$$
R_3 = \frac{100\ \mathrm{mV}}{4.085\ \mu\mathrm{A}} = 24.48\ \mathrm{k\Omega} \approx 24.5\ \mathrm{k\Omega}.
$$

### 第 2 步 — 偏置电流是 PTAT 的

电流比 $I_1/I_2 = R_2/R_1$ 由与温度无关的电阻固定，故 $\Delta V_{BE} = V_T\ln(R_2/R_1) \propto T$（因 $V_T = kT/q \propto T$）。于是 $I_2 = \Delta V_{BE}/R_3 \propto T$，$I_1 = (R_2/R_1)I_2 \propto T$。若记 $I_C \propto T^{\alpha}$，两管集电极电流均为 PTAT 电流，即 $\alpha = 1$。

### 第 3 步 — 零 $TC_F$ 输出电压

由电路关系可得

$$
V_{OUT} = V_{BE1} + I_1R_1 = V_{BE1} + \frac{R_2}{R_3}\Delta V_{BE} = V_{BE1} + MV_T,
\qquad M = \frac{R_2}{R_3}\ln\frac{R_2}{R_1},
$$

其中 $M$ 为与温度无关的常数。记 $I_S(T) = CT^{\gamma}\exp(-V_{G0}/V_T)$ 且 $I_{C1}(T) = BT^{\alpha}$（$B,C$ 为常数），则基射电压为

$$
V_{BE1}(T) = V_T\ln\frac{I_{C1}}{I_S} = V_{G0} + V_T\ln\frac{B}{C} - (\gamma - \alpha)V_T\ln T.
$$

利用 $dV_T/dT = V_T/T$ 对温度 $T$ 求导，得

$$
\frac{dV_{BE1}}{dT} = \frac{V_T}{T}\ln\frac{B}{C} - (\gamma - \alpha)\frac{V_T}{T}(\ln T + 1)
= \frac{V_{BE1} - V_{G0} - (\gamma - \alpha)V_T}{T},
$$

再加上 $d(MV_T)/dT = MV_T/T$，即得

$$
\frac{dV_{OUT}}{dT} = \frac{V_{OUT} - V_{G0} - (\gamma - \alpha)V_T}{T}.
$$

由于 $TC_F = \dfrac{1}{V_{OUT}}\dfrac{dV_{OUT}}{dT}$，在 $T = 298\ \mathrm{K}$ 处使 $TC_F = 0$ 等价于令 $dV_{OUT}/dT = 0$。代入 $\alpha = 1$：

$$
V_{OUT} = V_{G0} + (\gamma - 1)V_T = 1.205\ \mathrm{V} + (3.2 - 1)(25.7\ \mathrm{mV}) = 1.2615\ \mathrm{V}.
$$

### 第 4 步 — $R_1$、$R_2$ 与验证

在 $25\ ^\circ\mathrm{C}$ 下，代入 $I_1 = 200\ \mu\mathrm{A}$ 与 $I_S = 5\times10^{-15}\ \mathrm{A}$：

$$
V_{BE1} = V_T\ln\frac{I_1}{I_S} = (25.7\ \mathrm{mV})\ln\frac{200\ \mu\mathrm{A}}{5\times10^{-15}\ \mathrm{A}} = 0.6274\ \mathrm{V}.
$$

输出电压的其余部分加在 $R_1$ 上，也同样加在 $R_2$ 上：

$$
I_1R_1 = I_2R_2 = V_{OUT} - V_{BE1} = 1.2615\ \mathrm{V} - 0.6274\ \mathrm{V} = 0.6341\ \mathrm{V},
$$

$$
R_1 = \frac{0.6341\ \mathrm{V}}{200\ \mu\mathrm{A}} = 3.171\ \mathrm{k\Omega} \approx 3.17\ \mathrm{k\Omega},\qquad
R_2 = \frac{0.6341\ \mathrm{V}}{4.085\ \mu\mathrm{A}} = 155.2\ \mathrm{k\Omega} \approx 155\ \mathrm{k\Omega}.
$$

验证：$R_2/R_3 = (I_2R_2)/(I_2R_3) = 0.6341\ \mathrm{V}/100\ \mathrm{mV} = 6.341$，$V_{OUT} = V_{BE1} + (R_2/R_3)\Delta V_{BE} = 0.6274\ \mathrm{V} + (6.341)(100\ \mathrm{mV}) = 1.2615\ \mathrm{V}$。在该工作点下，$r_{d1} = V_T/I_1 = 128.5\ \Omega$，$r_{d2} = V_T/I_2 = 6.29\ \mathrm{k\Omega}$，反相支路反馈系数 $(R_3 + r_{d2})/(R_2 + R_3 + r_{d2}) \approx 0.165$ 大于同相支路反馈系数 $r_{d1}/(R_1 + r_{d1}) \approx 0.039$，确认为净负反馈。按题给器件模型对 $V_{OUT}(T)$ 进行数值检验，未舍入电阻值（$3.171\ \mathrm{k\Omega}$、$155.2\ \mathrm{k\Omega}$、$24.48\ \mathrm{k\Omega}$）在 $298\ \mathrm{K}$ 处严格满足 $dV_{OUT}/dT = 0$；采用三位有效数字舍入值（$R_1 = 3.17\ \mathrm{k\Omega}$、$R_2 = 155\ \mathrm{k\Omega}$、$R_3 = 24.5\ \mathrm{k\Omega}$）时，$V_{OUT}(298\ \mathrm{K}) \approx 1.260\ \mathrm{V}$，残余 $TC_F \approx -4.7\ \mathrm{ppm/K}$，可忽略不计。若改用 $V_T = 26\ \mathrm{mV}$，则得 $R_1 \approx 3.14\ \mathrm{k\Omega}$、$R_2 \approx 147\ \mathrm{k\Omega}$ 和 $R_3 \approx 23.4\ \mathrm{k\Omega}$。
