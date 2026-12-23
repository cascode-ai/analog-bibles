# 详细步骤 - grsim-07-37

$M_1$ 是共源驱动管，负载是二极管接法的 NMOS 管 $M_2$（等效为源极跟随器负载），因此低频电压增益等于 $M_1$ 跨导与 $M_2$ 总源极电导 $g_{m2} + g_{mb2}$ 之比。我们先由直流 $V_O = 2.5\ \mathrm{V}$ 求出静态工作点，计算小信号参数与器件电容，并用零值时间常数法（ZVTC）估算 $-3\ \mathrm{dB}$ 带宽；接着用 level-1 `ngspice` 模型核对结果、提取第二主极点，并在 $0\text{–}5\ \mathrm{V}$ 范围内扫描直流输入电压 $V_i$；最后在 (b) 部分串入短沟道源极电阻 $R_{SX1}$ 与 $R_{SX2}$，重复求增益与带宽。

### 第 1 步 — (a) 直流偏置与小信号参数

$M_2$ 的栅极与漏极均接 $V_{DD} = 5\ \mathrm{V}$，源极在 $V_O = 2.5\ \mathrm{V}$，衬底接地（$V_B = 0$）。由于 $V_{DS2} = V_{GS2} = 2.5\ \mathrm{V} > V_{GS2} - V_{t2}$，$M_2$ 处于饱和区，且 $V_{SB2} = 2.5\ \mathrm{V}$：

$$
V_{t2} = V_{t0} + \gamma\left(\sqrt{2\phi_f + V_{SB2}} - \sqrt{2\phi_f}\right) = 0.7 + 0.4\left(\sqrt{0.6 + 2.5} - \sqrt{0.6}\right) = 1.094\ \mathrm{V},
$$

$$
V_{ov2} = V_{GS2} - V_{t2} = 2.5 - 1.094 = 1.406\ \mathrm{V},\qquad
I_D = \frac{1}{2}\mu_n C_{ox}\left(\frac{W}{L}\right)_2 V_{ov2}^2 = \frac{1}{2}(60\ \mu\mathrm{A/V^2})(4)(1.4056)^2 = 237.1\ \mu\mathrm{A}.
$$

$M_1$ 流过相同电流，且 $V_{SB1} = 0$（$V_{t1} = 0.7\ \mathrm{V}$）。校验工作区：

$$
V_{ov1} = \sqrt{\frac{2I_D}{\mu_n C_{ox}(W/L)_1}} = \sqrt{\frac{2(237.1\ \mu\mathrm{A})}{(60\ \mu\mathrm{A/V^2})(100)}} = 0.281\ \mathrm{V},
$$

满足 $V_{DS1} = V_O = 2.5\ \mathrm{V} > V_{ov1}$，故 $M_1$ 稳固处于饱和区，对应直流输入电压为 $V_i = V_{GS1} = V_{t1} + V_{ov1} = 0.981\ \mathrm{V}$。保留未舍入中间值计算小信号参数（$\lambda = 0$，$r_o = \infty$）：

$$
g_{m1} = \frac{2I_D}{V_{ov1}} = 1.687\ \mathrm{mA/V},\qquad
g_{m2} = \frac{2I_D}{V_{ov2}} = 0.337\ \mathrm{mA/V},
$$

$$
g_{mb2} = \frac{\gamma\,g_{m2}}{2\sqrt{2\phi_f + V_{SB2}}} = \frac{0.4}{2\sqrt{3.1}}(0.3373\ \mathrm{mA/V}) = 0.0383\ \mathrm{mA/V}.
$$

### 第 2 步 — (a) 低频小信号增益

$M_2$ 的栅极、漏极与衬底均处于交流地，从 $M_2$ 源极看入的小信号负载电阻为

$$
R_L = \frac{1}{g_{m2} + g_{mb2}} = \frac{1}{0.3373 + 0.0383}\ \mathrm{k\Omega} = \frac{1}{0.3757\ \mathrm{mA/V}} = 2.662\ \mathrm{k\Omega}.
$$

因此低频电压增益为

$$
A_v = -g_{m1}R_L = -\frac{g_{m1}}{g_{m2} + g_{mb2}} = -\frac{1.687}{0.3757} = -4.49\quad (13.04\ \mathrm{dB}).
$$

不计 $M_2$ 体效应时，增益为 $-\sqrt{(W/L)_1/(W/L)_2} = -5$；体效应系数 $\chi_2 = g_{mb2}/g_{m2} = 0.1136$ 使增益幅值下降 $10.2\%$。

### 第 3 步 — (a) 电容与零值时间常数

取 $C_{ox} = 1.73\ \mathrm{fF/\mu m^2}$，$C_{ol} = 0.3\ \mathrm{fF/\mu m}$，$C_{db0} = C_{sb0} = 0.8\ \mathrm{fF/\mu m}$，$\psi_o = 0.6\ \mathrm{V}$，反偏修正因子为 $1/\sqrt{1 + 2.5/0.6} = 0.4399$：

| 电容 | 表达式 | 数值 |
|---|---|---|
| $C_{gs1}$（栅极对地） | $\tfrac23(100)(1)(1.73) + 0.3(100)$ | 145.3 fF |
| $C_{gd1}$（栅极对输出） | $0.3(100)$ | 30.0 fF |
| $V_R = 2.5\ \mathrm{V}$ 下的 $C_{db1}$ | $80\ \mathrm{fF}\times 0.4399$ | 35.2 fF |
| $C_{gs2}$（输出对交流地） | $\tfrac23(4)(1)(1.73) + 0.3(4)$ | 5.81 fF |
| $V_R = 2.5\ \mathrm{V}$ 下的 $C_{sb2}$ | $3.2\ \mathrm{fF}\times 0.4399$ | 1.41 fF |

$C_{gd2}$ 被短路（栅极与漏极同接 $V_{DD}$），$C_{sb1}$ 被短路（源极与衬底接地），$C_{db2}$ 跨接在 $V_{DD}$ 与地之间（交流短路）。输出节点对地总电容为

$$
C_{\text{out}} = C_L + C_{db1} + C_{gs2} + C_{sb2} = 100 + 35.20 + 5.81 + 1.41 = 142.4\ \mathrm{fF}.
$$

其余电容开路时，各电容端所见电阻与零值时间常数分别为：

- $C_{gs1}$：$R_{gs1} = R_S = 1.00\ \mathrm{k\Omega} \implies \tau_{gs1} = (145.3\ \mathrm{fF})(1.00\ \mathrm{k\Omega}) = 0.145\ \mathrm{ns}$。
- $C_{gd1}$：$R_{gd1} = R_S + R_L + g_{m1}R_LR_S = 1.00 + 2.662 + (4.490)(1.00) = 8.152\ \mathrm{k\Omega} \implies \tau_{gd1} = (30.0\ \mathrm{fF})(8.152\ \mathrm{k\Omega}) = 0.245\ \mathrm{ns}$。
- $C_{\text{out}}$：$R_{\text{out}} = R_L = 2.662\ \mathrm{k\Omega} \implies \tau_{\text{out}} = (142.4\ \mathrm{fF})(2.662\ \mathrm{k\Omega}) = 0.379\ \mathrm{ns}$。

零值时间常数之和与带宽估算为

$$
T_0 = 0.1453 + 0.2446 + 0.3791 = 0.769\ \mathrm{ns},\qquad
f_{-3\text{dB}} \approx \frac{1}{2\pi T_0} = 207\ \mathrm{MHz}.
$$

### 第 4 步 — (a) SPICE 校验、第二极点与 0–5 V 偏置扫描

level-1 `ngspice` 模型采用题给 $k'$、$V_{t0}$、$\gamma$、$2\phi_f$、$t_{ox}$（对应 $C_{ox} = \epsilon_{ox}/t_{ox} = 1.727\ \mathrm{fF/\mu m^2}$）、交叠电容（`cgso=cgdo=0.3n` F/m）和零偏结电容（`cbd=cbs=0.8 fF/µm × W`，`pb=0.6`，`mj=0.5`）。

```spice
* grsim-07-37 (a)
.model n1 nmos level=1 kp=60u vto=0.7 gamma=0.4 phi=0.6 lambda=0 tox=20n
+ cgso=0.3n cgdo=0.3n cbd=80f  cbs=80f  pb=0.6 mj=0.5
.model n2 nmos level=1 kp=60u vto=0.7 gamma=0.4 phi=0.6 lambda=0 tox=20n
+ cgso=0.3n cgdo=0.3n cbd=3.2f cbs=3.2f pb=0.6 mj=0.5
VDD vdd 0 5
Vi  s 0 dc 0.981113 ac 1
RS  s g 1k
M1  o   g   0 0 n1 w=100u l=1u
M2  vdd vdd o 0 n2 w=4u   l=1u
CL  o 0 100f
.ac dec 400 1Meg 100G
.pz s 0 o 0 vol pz
.end
```

| 物理量 | 手算 | ngspice |
|---|---|---|
| $I_D$、$V_O$ | 237.1 µA，2.500 V | 237.1 µA，2.500 V（$V_i = 0.981\ \mathrm{V}$ 时为 236.9 µA，2.5005 V） |
| 低频增益 | −4.49（13.04 dB） | −4.49（13.04 dB） |
| −3 dB 带宽 | 207 MHz（零值法） | 238 MHz（−3.01 dB；按 −3.00 dB 为 237 MHz） |
| 主极点 | — | $-1.54\times10^9\ \mathrm{rad/s}$（245 MHz） |
| 第二主极点 | — | $-8.32\times10^9\ \mathrm{rad/s}$（1.32 GHz） |
| 零点 | — | $+5.62\times10^{10}\ \mathrm{rad/s}$（右半平面，8.95 GHz） |

零值时间常数估算（$207\ \mathrm{MHz}$）比仿真值（$238\ \mathrm{MHz}$）偏低 $13\%$，这在第二极点（$1.32\ \mathrm{GHz}$）仅比主极点（$245\ \mathrm{MHz}$）高 $5.4$ 倍时完全符合预期。

![仿真的 −3 dB 带宽随直流输入电压（0 至 5 V）的变化曲线（ngspice）](/q/grsim-07-37/solution-bandwidth.zh.svg)

在 `ngspice` 中将直流输入 $V_i$ 从 $0$ 扫描至 $5\ \mathrm{V}$，曲线分为三个工作区：

- **截止区（$V_i < 0.7\ \mathrm{V}$）：** $M_1$ 截止（$I_D = 0$，$g_{m1} = 0$），低频增益为零，低通 $-3\ \mathrm{dB}$ 带宽无定义。
- **饱和区（$0.7\ \mathrm{V} < V_i \le 1.393\ \mathrm{V}$）：** $M_1$ 与 $M_2$ 均处于饱和区。随着电流增大，$g_{m2} \propto \sqrt{I_D}$ 使负载电阻 $R_L$ 减小，带宽从导通起单调上升（$0.72\ \mathrm{V}$ 时 $25\ \mathrm{MHz}$，$0.78\ \mathrm{V}$ 时 $90\ \mathrm{MHz}$，$0.80\ \mathrm{V}$ 时 $110\ \mathrm{MHz}$，$0.981\ \mathrm{V}$ 时 $238\ \mathrm{MHz}$，$1.15\ \mathrm{V}$ 时 $307\ \mathrm{MHz}$，$1.20\ \mathrm{V}$ 时 $322\ \mathrm{MHz}$，在饱和边界 $V_i = 1.393\ \mathrm{V}$、$V_O = 0.693\ \mathrm{V}$ 处达 $367\ \mathrm{MHz}$），且在较高 $V_i$ 下由于 $R_S$ 决定的输入侧固定时间常数占比增大而增速放缓。此区间内增益幅值基本稳定，因 $V_O = V_{SB2}$ 降低使 $M_2$ 体效应系数 $\chi_2 = \gamma/(2\sqrt{2\phi_f + V_{SB2}})$ 略微增大，增益幅值从导通附近的 $4.56$ 微降至 $1.393\ \mathrm{V}$ 处的 $4.25$。
- **线性区（$1.393\ \mathrm{V} < V_i \le 5.0\ \mathrm{V}$）：** 当 $V_O$ 降至 $V_{GS1} - V_t$ 以下时，$M_1$ 进入线性区而 $M_2$ 仍保持饱和。低频增益幅值迅速下降（$1.45\ \mathrm{V}$ 时 $3.7\ \mathrm{dB}$，约 $1.50\ \mathrm{V}$ 处跌破 $0\ \mathrm{dB}$，$1.55\ \mathrm{V}$ 时 $-2.2\ \mathrm{dB}$，$2.0\ \mathrm{V}$ 时 $-13.1\ \mathrm{dB}$，$3.0\ \mathrm{V}$ 时 $-23.8\ \mathrm{dB}$，$5.0\ \mathrm{V}$ 时 $-34.6\ \mathrm{dB}$），同时不断减小的沟道电阻 $1/g_{ds1}$ 推动带宽继续上升（$2.0\ \mathrm{V}$ 时 $629\ \mathrm{MHz}$，$3.0\ \mathrm{V}$ 时 $930\ \mathrm{MHz}$，$3.5\ \mathrm{V}$ 时 $1.42\ \mathrm{GHz}$，$4.0\ \mathrm{V}$ 时 $5.23\ \mathrm{GHz}$，$5.0\ \mathrm{V}$ 时 $17.2\ \mathrm{GHz}$）。当 $V_i \gtrsim 3.5\ \mathrm{V}$ 时带宽陡增，原因是深度线性区下 $g_{m1}$ 减小而 $C_{gd1}$ 趋向 $\tfrac12 WLC_{ox} + C_{ol}W$，使右半平面零点 $f_z = g_{m1}/(2\pi C_{gd1})$ 逼近主极点（$V_i = 5.0\ \mathrm{V}$ 时 $f_z = 682\ \mathrm{MHz}$，与 $f_{p1} = 671\ \mathrm{MHz}$ 几乎重合），在幅频响应上近似抵消主极点滚降，从而将 $-3\ \mathrm{dB}$ 转折频率推至第二极点（$17.8\ \mathrm{GHz}$）附近。

### 第 5 步 — (b) 以源极串联电阻建模的短沟道效应

取 $\mathcal{E}_c = 1.5\times10^6\ \mathrm{V/m}$、$\mu_n C_{ox} = 60\ \mu\mathrm{A/V^2}$，两管的等效短沟道源极电阻为

$$
R_{SX1} = \frac{1}{\mathcal{E}_c\mu_n C_{ox} W_1} = \frac{1}{(1.5\times10^6)(60\times10^{-6})(100\times10^{-6})} = 111.1\ \Omega,
$$

$$
R_{SX2} = \frac{1}{\mathcal{E}_c\mu_n C_{ox} W_2} = \frac{1}{(1.5\times10^6)(60\times10^{-6})(4\times10^{-6})} = 2.778\ \mathrm{k\Omega}.
$$

在保持偏置电流不变（$I_D = 237.1\ \mu\mathrm{A}$）且衬底接地的条件下，将 $R_{SX1}$ 串入 $M_1$ 源极与地之间后，$M_1$ 的本征源极不再处于交流地，因此 $M_1$ 的体跨导

$$
g_{mb1} = \frac{\gamma\,g_{m1}}{2\sqrt{2\phi_f}} = \frac{0.4}{2\sqrt{0.6}}(1.687\ \mathrm{mA/V}) = 0.4355\ \mathrm{mA/V}
$$

会与 $g_{m1}$ 一同参与源极负反馈：

$$
G_{m1} = \frac{g_{m1}}{1 + (g_{m1} + g_{mb1})R_{SX1}} = \frac{1.687\ \mathrm{mA/V}}{1 + (1.687 + 0.4355)(0.1111)} = 1.365\ \mathrm{mA/V}.
$$

对于 $M_2$（栅、漏、衬底均处于交流地，$R_{SX2}$ 接在本征源极与输出节点之间），等效负载电阻直接串联增大：

$$
R_L' = R_{SX2} + \frac{1}{g_{m2} + g_{mb2}} = 2.778 + 2.662 = 5.440\ \mathrm{k\Omega}.
$$

由此得低频电压增益：

$$
A_v' = -G_{m1} R_L' = -(1.365\ \mathrm{mA/V})(5.440\ \mathrm{k\Omega}) = -7.42\quad (17.4\ \mathrm{dB}).
$$

由于题设将器件电容接在所加源极电阻的下端（即分别接地与接输出节点），电容网络拓扑与 (a) 部分相同，只需做替换 $g_{m1} \to G_{m1}$、$R_L \to R_L'$：

- $C_{gs1}$：$R_S = 1.00\ \mathrm{k\Omega} \implies \tau_{gs1} = 0.145\ \mathrm{ns}$。
- $C_{gd1}$：$R_S + R_L' + G_{m1}R_L'R_S = 1.00 + 5.440 + 7.425 = 13.86\ \mathrm{k\Omega} \implies \tau_{gd1} = (30.0\ \mathrm{fF})(13.86\ \mathrm{k\Omega}) = 0.416\ \mathrm{ns}$。
- $C_{\text{out}}$：$(142.4\ \mathrm{fF})(5.440\ \mathrm{k\Omega}) = 0.775\ \mathrm{ns}$。

求和得

$$
T_0' = 0.1453 + 0.4159 + 0.7747 = 1.336\ \mathrm{ns},\qquad
f_{-3\text{dB}}' \approx \frac{1}{2\pi T_0'} = 119\ \mathrm{MHz}.
$$

用上述元件建立的线性 `ngspice` 小信号模型给出 $A_v' = -7.42$（$17.41\ \mathrm{dB}$）、$f_{-3\text{dB}}' = 131\ \mathrm{MHz}$、主极点 $132\ \mathrm{MHz}$ 以及第二极点 $1.20\ \mathrm{GHz}$。

**关于 $R_{SX}$ 模型中不同体效应约定的说明：**

| 模型约定 | $G_{m1}$ | $R_L'$ | 增益 $A_v'$ | 零值法 $f_{-3\text{dB}}'$ | 线性 SPICE 精确值 |
|---|---|---|---|---|---|
| 严格四端 MOSFET + $R_{SX}$（衬底接地，见上） | 1.365 mA/V | 5.44 kΩ | −7.42（17.4 dB） | 119 MHz | 131 MHz |
| 在 $M_1$ 上略去 $g_{mb1}$（$G_{m1} = g_{m1}/(1 + g_{m1}R_{SX1})$） | 1.420 mA/V | 5.44 kΩ | −7.73（17.8 dB） | 118 MHz | 130 MHz |
| 两管 $v_{bs}$ 均参考至 $R_{SX}$ 下端（外部源极参考） | 1.420 mA/V | 5.16 kΩ | −7.32（17.3 dB） | 124 MHz | 136 MHz |

第三行将 $v_{bs}$ 同样参考至 $R_{SX}$ 下端，体现了速度饱和并不改变真实源-衬结电势的物理含义，此时 $R_L' = (1 + g_{m2}R_{SX2})/(g_{m2} + g_{mb2}) = 5.16\ \mathrm{k\Omega}$。无论采用哪种约定，窄尺寸负载管 $M_2$ 的大电阻 $R_{SX2} = 2.78\ \mathrm{k\Omega}$ 都使负载电阻增大约一倍，而 $R_{SX1} = 111\ \Omega$ 仅使 $M_1$ 跨导降低 $16\text{–}19\%$；因此速度饱和（velocity saturation）使**增益升高、带宽降低**。
