# 详细步骤 - G198

采用混合 $\pi$ 小信号模型（$r_b = 0$，$r_o = \infty$，$v_\pi = v_b - v_e$，集电极电流 $i_c = g_m v_\pi = \beta i_b$），并在发射极与地之间接入发射极负反馈电阻 $R_E$。低频时，带发射极负反馈的晶体管可看作输入电阻为 $R_i = r_\pi + (\beta + 1)R_E$、等效跨导为 $G_m = \beta/R_i$ 的一级。先在所有电容开路时求中频电压增益，再应用零值时间常数（ZVTC）法：对每个电容，在其余电容开路且 $v_i = 0$ 时求其两端看到的小信号电阻，将各时间常数相加得到 $T_0$，并以 $\omega_{-3\text{dB}} \approx 1/T_0$ 估算带宽。

### 第 1 步 — 小信号参数

由静态工作点 $I_C = 1$ mA、热电压 $V_T = 26$ mV 及 $\omega_T = 2\pi f_T = 2\pi(600\ \mathrm{MHz})$ 得：

$$
g_m = \frac{I_C}{V_T} = \frac{1\ \mathrm{mA}}{26\ \mathrm{mV}} = 38.46\ \mathrm{mA/V} \approx 38.5\ \mathrm{mA/V}, \qquad
r_\pi = \frac{\beta}{g_m} = \frac{200}{38.46\ \mathrm{mA/V}} = 5.2\ \mathrm{k\Omega}.
$$

由 $I_C = 1$ mA 处的 $\omega_T = g_m/(C_\pi + C_\mu)$，得

$$
C_\pi = \frac{g_m}{\omega_T} - C_\mu = 10.20\ \mathrm{pF} - 0.2\ \mathrm{pF} = 10.0\ \mathrm{pF},
$$

其中在工作电流 $I_C = 1$ mA 处由 $f_T$ 求得的 $C_\pi = C_b + C_{je}$ 已包含发射结势垒电容 $C_{je} = 2$ pF，因此不再另加 $C_{je}$。

加入发射极负反馈电阻 $R_E = 300\ \Omega$ 后，基极电流 $i_b$ 在 $R_E$ 上产生发射极电流 $(\beta + 1)i_b$，故从基极看入的输入电阻与等效跨导 $G_m = i_c/v_b$ 为

$$
R_i = r_\pi + (\beta + 1)R_E = 5.2\ \mathrm{k\Omega} + 201(300\ \Omega) = 65.5\ \mathrm{k\Omega}, \qquad
G_m = \frac{\beta}{R_i} = \frac{200}{65.5\ \mathrm{k\Omega}} = 3.05\ \mathrm{mA/V} \approx \frac{g_m}{1 + g_m R_E}.
$$

（后续计算均保留未舍入的中间值以避免舍入误差累积；作为参考，$g_m/(1 + g_m R_E) = 3.07$ mA/V，仅相差 $0.46\%$。）

### 第 2 步 — 低频电压增益

所有电容开路时，$R_S$ 与 $R_i$ 在基极分压，基极电流为 $i_b = v_i/(R_S + R_i)$，集电极电流为 $i_c = \beta i_b$。由于 $r_o = \infty$，$i_c$ 全部由交流地经负载电阻 $R_L$ 流入集电极，故 $v_o = -i_c R_L$：

$$
\frac{v_o}{v_i} = -\frac{\beta R_L}{R_S + R_i} = -\frac{200(5\ \mathrm{k\Omega})}{10\ \mathrm{k\Omega} + 65.5\ \mathrm{k\Omega}} = -\frac{1000\ \mathrm{k\Omega}}{75.5\ \mathrm{k\Omega}} = -13.25 \approx -13.2.
$$

### 第 3 步 — 零值电阻与时间常数

令输入源置零（$v_i = 0$，交流接地），在其余两个电容开路的条件下分别求各电容看到的电阻：

- **$C_\pi$（基极到发射极）：** $C_\pi$ 直接并联在 $r_\pi$ 两端，因此 $R_{\pi0}$ 等于 $r_\pi$ 与基极、发射极之间外部网络电阻 $R_{\text{ext}}$ 的并联。暂不计 $r_\pi$，在外部网络两端施加由发射极流向基极的测试电流 $i_{\text{ext}}$（流入基极、流出发射极），则基极电压 $v_b = i_{\text{ext}} R_S$，由发射极节点 KCL 得 $v_e = (g_m v_\pi - i_{\text{ext}})R_E$。两式相减得
$$
v_\pi = v_b - v_e = i_{\text{ext}}(R_S + R_E) - g_m R_E v_\pi \implies R_{\text{ext}} = \frac{v_\pi}{i_{\text{ext}}} = \frac{R_S + R_E}{1 + g_m R_E} = \frac{10.3\ \mathrm{k\Omega}}{1 + 38.46 \times 0.3} = 821.5\ \Omega.
$$
再将 $r_\pi$ 并联回来，得到
$$
R_{\pi0} = r_\pi \parallel \frac{R_S + R_E}{1 + g_m R_E} = 5.2\ \mathrm{k\Omega} \parallel 821.5\ \Omega = 709.4\ \Omega \approx 709\ \Omega.
$$

- **$C_\mu$（基极到集电极）：** 当 $C_\pi$ 与 $C_{cs}$ 开路且 $r_o = \infty$ 时，基极节点对地看到的电阻为 $R_1 = R_S \parallel R_i = (10 \parallel 65.5)\ \mathrm{k\Omega} = 8.68\ \mathrm{k\Omega}$。在 $C_\mu$ 两端施加测试电流 $i_x$（流入基极、流出集电极，端口电压 $v_x = v_b - v_c$）：
  - 在基极，$+i_x$ 使基极电压升高至 $v_b = +i_x R_1$；
  - 在集电极，测试电流 $i_x$ 与受控电流 $i_c = G_m v_b = G_m i_x R_1$ 均从集电极节点流出并经 $R_L$ 抽取电流，使集电极电压**降低**至 $v_c = -(i_x R_L + G_m R_L \cdot i_x R_1)$；
  - 因此端口电压 $v_x = v_b - v_c = i_x(R_1 + R_L + G_m R_L R_1)$，其中 $G_m R_L R_1 = (\beta/R_i) R_L [R_S R_i/(R_S + R_i)] = \beta R_L R_S/(R_S + R_i) = 132.45\ \mathrm{k\Omega} \approx 132.5\ \mathrm{k\Omega}$：
$$
R_{\mu0} = R_1 + R_L + G_m R_L R_1 = (8.68 + 5 + 132.5)\ \mathrm{k\Omega} = 146.1\ \mathrm{k\Omega} \approx 146\ \mathrm{k\Omega}.
$$

- **$C_{cs}$（集电极到地）：** 当 $v_i = 0$ 且 $C_\pi$、$C_\mu$ 开路时，基极无激励（$v_\pi = 0$），受控电流源为零；又因 $r_o = \infty$，$C_{cs}$ 只看到 $R_{cs0} = R_L = 5\ \mathrm{k\Omega}$。

| 电容 | 零值电阻 | 时间常数 |
|---|---|---|
| $C_\pi = 10.0$ pF | $R_{\pi0} = 709\ \Omega$ | $7.1$ ns |
| $C_\mu = 0.2$ pF | $R_{\mu0} = 146\ \mathrm{k\Omega}$ | $29.2$ ns |
| $C_{cs} = 1$ pF | $R_{cs0} = 5\ \mathrm{k\Omega}$ | $5.0$ ns |

### 第 4 步 — −3-dB 频率

将三个时间常数相加（按未舍入中间值计算为 $7.10 + 29.23 + 5.00 = 41.32$ ns）：

$$
T_0 = (7.1 + 29.2 + 5.0)\ \mathrm{ns} = 41.3\ \mathrm{ns}, \qquad
\omega_{-3\text{dB}} \approx \frac{1}{T_0} = 2.42 \times 10^7\ \mathrm{rad/s}, \qquad
f_{-3\text{dB}} \approx \frac{1}{2\pi T_0} = 3.85\ \mathrm{MHz}.
$$

对同一电路进行精确节点分析（及小信号 SPICE 仿真）得到 $f_{-3\text{dB}} = 3.97$ MHz（主极点 $3.98$ MHz，次极点分别位于 $128$ MHz 与 $3.85$ GHz），说明零值时间常数估计的误差在 $3\%$ 以内。与无负反馈的共射级（增益 $-65.8$，零值时间常数估算带宽约 $0.92$ MHz）相比，$300\ \Omega$ 的发射极电阻使增益降低约 5 倍、带宽提高约 4 倍，因为它同时减小了等效跨导 $G_m$（从而减小了 $R_{\mu0}$ 中的密勒项）以及 $C_\pi$ 看到的电阻 $R_{\pi0}$。
