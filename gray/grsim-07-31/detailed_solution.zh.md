# 详细步骤 - grsim-07-31

先求各晶体管的直流工作点（特别计入 $Q_2, Q_3$ 基极电流对 $10\ \mu\mathrm{A}$ 射极跟随器的加载）并验证其工作在正向放大区；随后由 $f_T$ 提取 $\tau_F$，计算所有混合 $\pi$ 小信号参数与结电容。接着利用对称差模（DM）半边电路求低频增益及零值时间常数（ZVTC）带宽估算，最后在 `ngspice` 中对完整晶体管电路分别进行 $r_b = 0$ 与 $r_b = 200\ \Omega$ 的仿真，并结合极零点分布解释 ZVTC 与 SPICE 的差异。

### 第 1 步 — 直流偏置、工作区与小信号元件

$v_i = 0$ 时电路左右完全对称，$1\ \mathrm{mA}$ 尾电流由 $Q_2$ 和 $Q_3$ 平分：
$$I_{E2} = I_{E3} = 0.5\ \mathrm{mA}, \qquad I_{C2} = I_{C3} = \frac{\beta}{\beta+1}I_{E2} = \frac{200}{201}(0.5\ \mathrm{mA}) = 0.4975\ \mathrm{mA},$$
$$I_{B2} = I_{B3} = \frac{I_{E2}}{\beta+1} = \frac{0.5\ \mathrm{mA}}{201} = 2.488\ \mu\mathrm{A}.$$

对 $Q_1$（及对称侧 $Q_4$）的发射极节点列 KCL：跟随器必须同时提供自身的 $10\ \mu\mathrm{A}$ 偏置电流和差分对管的基极电流 $I_{B2}$。后者占 $10\ \mu\mathrm{A}$ 偏置源的 $25\%$，不可忽略：
$$I_{E1} = I_{E4} = 10\ \mu\mathrm{A} + I_{B2} = 12.488\ \mu\mathrm{A}, \qquad I_{C1} = I_{C4} = \frac{\beta}{\beta+1}I_{E1} = 12.425\ \mu\mathrm{A},$$
$$I_{B1} = I_{B4} = \frac{I_{C1}}{\beta} = 0.0621\ \mu\mathrm{A}.$$

手算取 $V_{BE(\text{on})} = 0.7\ \mathrm{V}$ 校验各节点直流电位：
- $V_{B1} = V_{B4} = -I_{B1}R_S = -(0.0621\ \mu\mathrm{A})(10\ \mathrm{k\Omega}) = -0.62\ \mathrm{mV} \approx 0\ \mathrm{V}$；
- $V_{E1} = V_{B2} = V_{B1} - V_{BE(\text{on})} \approx -0.70\ \mathrm{V}$，$V_{\text{tail}} \approx -1.40\ \mathrm{V}$；
- $V_{C1} = V_{C4} = +6\ \mathrm{V}$，$V_{C2} = V_{C3} = 6\ \mathrm{V} - I_{C2}R_C = 6 - (0.4975\ \mathrm{mA})(5\ \mathrm{k\Omega}) = 3.512\ \mathrm{V}$。

工作区判断：$V_{CB1} = 6.00\ \mathrm{V} > 0$，$V_{CB2} = 3.512 - (-0.701) = 4.213\ \mathrm{V} > 0$，且 $10\ \mu\mathrm{A}$ 与 $1\ \mathrm{mA}$ 电流源两端相对 $-6\ \mathrm{V}$ 分别有 $5.3\ \mathrm{V}$ 与 $4.6\ \mathrm{V}$ 裕度，故四只晶体管均工作在正向放大区。

取 $V_T = 26\ \mathrm{mV}$、$\beta = 200$（$r_o = \infty$）：

| 参数 | $Q_1, Q_4$（$I_C = 12.43\ \mu\mathrm{A}$） | $Q_2, Q_3$（$I_C = 0.4975\ \mathrm{mA}$） |
|---|---|---|
| $g_m = I_C/V_T$ | $0.4779\ \mathrm{mA/V}$ | $19.135\ \mathrm{mA/V}$ |
| $r_\pi = \beta/g_m$ | $418.5\ \mathrm{k\Omega}$ | $10.45\ \mathrm{k\Omega}$ |
| $C_\pi = \tau_F g_m + C_{je}$ | $4.124\ \mathrm{pF}$ | $8.972\ \mathrm{pF}$ |
| $C_\mu$ | $0.1449\ \mathrm{pF}$（$V_{CB1} = 6.00\ \mathrm{V}$） | $0.1699\ \mathrm{pF}$（$V_{CB2} = 4.21\ \mathrm{V}$） |
| $C_{cs}$ | 交流短路 | $0.4676\ \mathrm{pF}$（$V_{CS2} = 9.51\ \mathrm{V}$） |

其中 $\tau_F$ 由 $I_C = 2\ \mathrm{mA}$ 处的 $f_T$ 提取：该处 $g_m = 2\ \mathrm{mA}/26\ \mathrm{mV} = 76.923\ \mathrm{mA/V}$，$C_\pi + C_\mu = g_m/\omega_T = 76.923\ \mathrm{mA/V}/(2\pi \times 500\ \mathrm{MHz}) = 24.485\ \mathrm{pF}$，因此
$$\tau_F = \frac{24.485\ \mathrm{pF} - 0.5\ \mathrm{pF} - 4\ \mathrm{pF}}{76.923\ \mathrm{mA/V}} = 259.8\ \mathrm{ps} \approx 260\ \mathrm{ps}.$$

反偏结电容按 $C = C_0/\sqrt{1 + V_R/0.55\ \mathrm{V}}$ 计算，其中 $V_{CS2} = V_{C2} - (-6\ \mathrm{V}) = 9.512\ \mathrm{V}$。由于 $Q_1, Q_4$ 集电极接 $+6\ \mathrm{V}$、衬底接 $-6\ \mathrm{V}$，$C_{cs1}$ 与 $C_{cs4}$ 跨接在交流地之间，对频率响应无影响。*（注：若采用手算常用的 $\alpha \approx 1$ 近似，即 $I_{C2} = 0.5\ \mathrm{mA}$、$I_{B2} = 2.5\ \mu\mathrm{A}$、$I_{C1} = 12.5\ \mu\mathrm{A}$，后续所有结果的变化均不超过 $0.5\%$。）*

### 第 2 步 — (a) 低频电压增益

将单端输入 $(v_i, 0)$ 分解为差模分量 $(+v_i/2, -v_i/2)$ 与共模分量 $(+v_i/2, +v_i/2)$。由电路左右完全对称性，共模输入在两集电极产生相等的电压（$v_{c2,\text{cm}} = v_{c3,\text{cm}}$），故其对差分输出 $v_o = v_{c2} - v_{c3}$ 的贡献在全频段恒为零。因此差分输出与单端输入之比恒等于差模半边电路增益：
$$\frac{v_o}{v_i} = \frac{v_{c2,\text{dm}} - v_{c3,\text{dm}}}{v_i} = \frac{2 v_{c2,\text{dm}}}{v_i} = \frac{v_{c2,\text{dm}}}{v_i/2} = A_{\text{dm}}.$$

在差模半边电路（$r_b = 0$）中，公共尾节点为交流地，因此 $Q_1$ 的发射极负载为 $r_{\pi2}$。从 $Q_1$ 基极看进去的输入电阻为 $R_{i1} = r_{\pi1} + (\beta + 1)r_{\pi2} = 418.5\ \mathrm{k\Omega} + 201(10.45\ \mathrm{k\Omega}) = 2.519\ \mathrm{M\Omega}$，传递到 $Q_2$ 基极的电压比例为
$$\frac{v_{b2,\text{dm}}}{v_{i,\text{dm}}} = \frac{(\beta + 1)r_{\pi2}}{R_S + r_{\pi1} + (\beta + 1)r_{\pi2}} = \frac{2.101\ \mathrm{M\Omega}}{2.529\ \mathrm{M\Omega}} = 0.8306.$$

当 $v_i$ 升高时，$v_{b2}$ 升高、$i_{c2}$ 增大，使 $v_{c2}$（即 $v_o$ 的“$+$”端）下降而 $v_{c3}$ 上升，因此 $v_o/v_i < 0$：
$$\frac{v_o}{v_i} = -g_{m2}R_C \cdot \frac{(\beta + 1)r_{\pi2}}{R_S + r_{\pi1} + (\beta + 1)r_{\pi2}} = -(95.68)(0.8306) = -79.5\ (38.00\ \mathrm{dB}).$$

低电流射极跟随器导致约 $17\%$ 的信号衰减，因为 $r_{\pi1} = 418.5\ \mathrm{k\Omega}$ 在 $(\beta + 1)r_{\pi2} = 2.10\ \mathrm{M\Omega}$ 中占有不可忽略的比例。

### 第 3 步 — (b) 差模半边电路的零值时间常数

令差模半边电路输入 $v_{i,\text{dm}} = 0$（$r_b = 0$），将其他电容依次开路，用未舍入中间值计算每个电容看到的端口电阻：

- **$C_{\pi1}$**（跨接 $b_1$–$e_1$）：先分离 $r_{\pi1}$，向 $b_1$–$e_1$ 注入测试电流得 $v_x/i_x' = (R_S + r_{\pi2})/(1 + g_{m1}r_{\pi2})$，再并联 $r_{\pi1}$：
  $$R_{\pi10} = r_{\pi1} \parallel \frac{R_S + r_{\pi2}}{1 + g_{m1}r_{\pi2}} = 418.5\ \mathrm{k\Omega} \parallel \frac{20.45\ \mathrm{k\Omega}}{1 + 4.995} = 418.5\ \mathrm{k\Omega} \parallel 3.411\ \mathrm{k\Omega} = 3.384\ \mathrm{k\Omega}.$$
- **$C_{\mu1}$**（$b_1$ 对交流地）：
  $$R_{\mu10} = R_S \parallel [r_{\pi1} + (\beta + 1)r_{\pi2}] = 10\ \mathrm{k\Omega} \parallel 2.519\ \mathrm{M\Omega} = 9.960\ \mathrm{k\Omega}.$$
- **$C_{\pi2}$**（$e_1 = b_2$ 对交流地）：$r_{\pi2}$ 与跟随器输出电阻 $R_{\text{out1}} = (R_S + r_{\pi1})/(\beta + 1) = 428.5\ \mathrm{k\Omega}/201 = 2.132\ \mathrm{k\Omega}$ 并联：
  $$R_{\pi20} = R_{b2} = r_{\pi2} \parallel R_{\text{out1}} = 10.45\ \mathrm{k\Omega} \parallel 2.132\ \mathrm{k\Omega} = 1.771\ \mathrm{k\Omega}.$$
- **$C_{\mu2}$**（跨接 $b_2$–$c_2$，$Q_2$ 基极侧电阻为 $R_{b2}$、集电极负载为 $R_C$）：
  $$R_{\mu20} = R_{b2} + R_C + g_{m2}R_C R_{b2} = 1.771 + 5.000 + (95.68)(1.771) = 176.2\ \mathrm{k\Omega}.$$
- **$C_{cs2}$**（$c_2$ 对交流地）：
  $$R_{cs20} = R_C = 5.000\ \mathrm{k\Omega}.$$

| 电容 | $C\ (\mathrm{pF})$ | $R\ (\mathrm{k\Omega})$ | $RC\ (\mathrm{ns})$ |
|---|---|---|---|
| $C_{\pi1}$ | $4.124$ | $3.384$ | $13.96$ |
| $C_{\mu1}$ | $0.1449$ | $9.960$ | $1.44$ |
| $C_{\pi2}$ | $8.972$ | $1.771$ | $15.89$ |
| $C_{\mu2}$ | $0.1699$ | $176.2$ | $29.93$ |
| $C_{cs2}$ | $0.4676$ | $5.000$ | $2.34$ |
| **总和 $T_0$** | | | **$63.56$** |

$$f_{-3\text{dB}} \approx \frac{1}{2\pi T_0} = \frac{1}{2\pi (63.56\ \mathrm{ns})} = 2.50\ \mathrm{MHz}.$$

经密勒放大的 $C_{\mu2}$ 贡献了总时间常数的近一半（$47\%$），其次是 $C_{\pi2}$（$25\%$）和 $C_{\pi1}$（$22\%$）。

### 第 4 步 — (c) SPICE 仿真（$r_b = 0$）

为完整再现图 1 的直流工作点（自动计入 $I_{E1} = 10\ \mu\mathrm{A} + I_{B2}$）和结电容电压关系，在 `ngspice` 中直接对四只非线性 BJT 搭建完整电路仿真。设置 `temp=tnom=28.567` 使 $V_T = kT/q = 26.00\ \mathrm{mV}$，`IS=1.018e-15` 使 $I_{C2} = 0.498\ \mathrm{mA}$ 时 $V_{BE2} = 0.700\ \mathrm{V}$，`CJE=4p MJE=0` 使发射结耗尽电容保持在题给偏置点值 $C_{je} = 4\ \mathrm{pF}$，而 $C_\mu$（`CJC`）与 $C_{cs}$（`CJS`，衬底接 `vee`）严格遵循 $n = 0.5$、$\psi_0 = 0.55\ \mathrm{V}$ 的电压关系。

```spice
* grsim-07-31 full-circuit BJT simulation (RB = 0; set RB = 200 for part d)
.option temp=28.567 tnom=28.567
VCC vcc 0 DC 6
VEE vee 0 DC -6
Vi  s 0 DC 0 AC 1
RS1 s b1 10k
RS4 b4 0 10k
Q1  vcc b1 e1 vee qnpn
Q4  vcc b4 e4 vee qnpn
I1  e1 vee DC 10u
I4  e4 vee DC 10u
Q2  c2 e1 tail vee qnpn
Q3  c3 e4 tail vee qnpn
IEE tail vee DC 1m
RC2 vcc c2 5k
RC3 vcc c3 5k

.model qnpn npn(IS=1.018e-15 BF=200 RB=0 TF=259.81p
+ CJE=4p VJE=0.55 MJE=0 CJC=0.5p VJC=0.55 MJC=0.5 CJS=2p VJS=0.55 MJS=0.5)

.control
op
ac dec 400 1k 1G
let vo = v(c2) - v(c3)
let mag = abs(vo)
let magdb = db(vo)
let ph = cph(vo)*180/pi
let target = magdb[0] - 3.0103
meas ac f3db when magdb=target fall=1
meas ac mag100 find mag at=100meg
meas ac db100 find magdb at=100meg
meas ac ph100 find ph at=100meg
print mag[0] magdb[0]
quit
.endc
.end
```

`op` 结果验证了 $I_{C1} = 12.43\ \mu\mathrm{A}$、$I_{C2} = 0.4975\ \mathrm{mA}$ 及 $I_{B2} = 2.49\ \mu\mathrm{A}$。由于 $I_{C2}/I_{C1} \approx 40$，实际 SPICE 中 $V_{BE1}$ 比 $V_{BE2}$ 低 $V_T \ln(40) \approx 96\ \mathrm{mV}$（$0.604\ \mathrm{V}$ 对比 $0.700\ \mathrm{V}$），使 $V_{CB2} = 4.117\ \mathrm{V}$（略低于手算 $4.213\ \mathrm{V}$），$C_{\mu2}$ 仅增大 $1\%$（$0.1716\ \mathrm{pF}$ 对比 $0.1699\ \mathrm{pF}$）。

| 量 | 手算（第 1–3 步） | `ngspice` BJT 仿真（$r_b = 0$） |
|---|---|---|
| 低频增益 $v_o/v_i$ | $-79.5$（$38.00\ \mathrm{dB}$） | $-79.5$（$38.00\ \mathrm{dB}$） |
| $-3\text{-dB}$ 带宽 | $2.50\ \mathrm{MHz}$（零值法） | $3.66\ \mathrm{MHz}$（固定 $V_{BE}$ 线性模型 $3.67\ \mathrm{MHz}$） |
| $100\ \mathrm{MHz}$ 处 $\lvert v_o/v_i\rvert$ | — | $0.467$（$-6.61\ \mathrm{dB}$） |
| $100\ \mathrm{MHz}$ 处相位 | — | $+46.8^\circ$（相对低频 $180^\circ$ 滞后 $133.2^\circ$） |

*（敏感性校验：在 SPICE 默认温度 $27^\circ\mathrm{C}$ 即 $V_T = 25.85\ \mathrm{mV}$ 下，增益为 $-79.9$、$f_{-3\text{dB}} = 3.66\ \mathrm{MHz}$；若改用 `MJE=0.5` 并校准 $0.7\ \mathrm{V}$ 处 $C_{je} = 4\ \mathrm{pF}$ 得 $3.72\ \mathrm{MHz}$，直接取 `CJE=2p, MJE=0.5` 则得 $3.48\ \mathrm{MHz}$。）*

**零值法偏保守约 $1.46$ 倍的物理成因**：对差模半边电路做精确小信号极零点分析可得：主极点是一对复共轭极点 $-2.59 \pm j2.54\ \mathrm{MHz}$（自然频率 $f_n = 3.63\ \mathrm{MHz}$，阻尼比 $\zeta = 0.714$，几乎达到最平坦 Butterworth 响应），第三个实极点位于 $-141\ \mathrm{MHz}$，$C_{\pi1}$ 前馈在 $-f_{z1} = -(g_{m1} + 1/r_{\pi1})/(2\pi C_{\pi1}) = -18.5\ \mathrm{MHz}$ 处产生一个左半平面（LHP）零点，$C_{\mu2}$ 在 $+17.7\ \mathrm{GHz}$ 处产生一个高频右半平面零点。射极跟随器的感性输出阻抗与 $Q_2$ 的密勒输入电容相互作用，把主极点推至 $\zeta \approx 0.714$，使真实 $-3\text{-dB}$ 带宽接近 $f_n \approx 3.63\ \mathrm{MHz}$，而非单主极点近似下的 $f_n/(2\zeta) \approx 2.54\ \mathrm{MHz}$。在 $100\ \mathrm{MHz}$ 处，$-18.5\ \mathrm{MHz}$ 零点提供 $+79.5^\circ$ 相位超前，与复极点（$-177^\circ$）及 $-141\ \mathrm{MHz}$ 极点（$-35.4^\circ$）叠加后，净相位滞后为 $133.2^\circ$（绝对相位 $+46.8^\circ$）。

### 第 5 步 — (d) 基区电阻 $r_b = 200\ \Omega$ 的影响

在每只晶体管基极串联 $r_b = 200\ \Omega$ 后，等效源电阻变为 $R_{S,\text{eff}} = R_S + r_b = 10.2\ \mathrm{k\Omega}$，$Q_1$ 发射极负载变为 $R_{L1} = r_b + r_{\pi2} = 10.65\ \mathrm{k\Omega}$：
- **低频增益**：受控电流源 $g_{m2}v_{\pi2}$ 仅受 $r_{\pi2}$ 两端分压 $v_{\pi2} = v_{e1}\cdot r_{\pi2}/(r_b + r_{\pi2})$ 控制，因此
  $$\frac{v_o}{v_i} = -g_{m2}R_C \cdot \frac{(\beta + 1)r_{\pi2}}{R_S + r_b + r_{\pi1} + (\beta + 1)(r_b + r_{\pi2})} = -95.68 \times 0.8175 = -78.2\ (37.87\ \mathrm{dB}).$$
- **零值时间常数电阻**：$R_{\pi10} = 3.40\ \mathrm{k\Omega}$（$14.01\ \mathrm{ns}$），$R_{\mu10} = 10.16\ \mathrm{k\Omega}$（$1.47\ \mathrm{ns}$），$R_{\text{out1}} = (R_S + r_b + r_{\pi1})/(\beta + 1) = 2.133\ \mathrm{k\Omega}$，故 $R_{\pi20} = r_{\pi2} \parallel (r_b + R_{\text{out1}}) = 1.907\ \mathrm{k\Omega}$（$17.11\ \mathrm{ns}$），$R_{\mu20} = 189.4\ \mathrm{k\Omega}$（$32.18\ \mathrm{ns}$），$R_{cs20} = 5.00\ \mathrm{k\Omega}$（$2.34\ \mathrm{ns}$）。总时间常数 $T_0 = 67.10\ \mathrm{ns} \implies f_{-3\text{dB}} \approx 2.37\ \mathrm{MHz}$。

将 `ngspice` 网表改为 `RB=200` 重新仿真，结果对比如下：

| 量 | $r_b = 0$ | $r_b = 200\ \Omega$ | 相对变化 |
|---|---|---|---|
| 低频增益（手算 / SPICE） | $-79.5$ / $-79.5$（$38.00\ \mathrm{dB}$） | $-78.2$ / $-78.2$（$37.87\ \mathrm{dB}$） | $-1.6\%$（$-0.14\ \mathrm{dB}$） |
| 手算零值法估算 | $2.50\ \mathrm{MHz}$ | $2.37\ \mathrm{MHz}$ | $-5.3\%$ |
| 仿真 $-3\text{-dB}$ 带宽 | $3.66\ \mathrm{MHz}$（线性模型 $3.67\ \mathrm{MHz}$） | $3.45\ \mathrm{MHz}$（线性模型 $3.47\ \mathrm{MHz}$） | $-5.6\%$ |
| $100\ \mathrm{MHz}$ 处 $\lvert v_o/v_i\rvert$ | $0.467$（$-6.61\ \mathrm{dB}$） | $0.448$（$-6.97\ \mathrm{dB}$） | $-4.0\%$（$-0.35\ \mathrm{dB}$） |
| $100\ \mathrm{MHz}$ 处相位（滞后） | $+46.8^\circ$（$133.2^\circ$） | $+45.9^\circ$（$134.1^\circ$） | 额外滞后 $+0.9^\circ$ |

各项指标受 $r_b = 200\ \Omega$ 的影响均很小。增益仅下降 $1.6\%$，因为 $r_{b2} = 200\ \Omega$ 与 $r_{\pi2} = 10.45\ \mathrm{k\Omega}$ 的分压损失（约 $1.9\%$）在一定程度上被 $Q_1$ 输入电阻略增所抵消；带宽仅下降 $5.6\%$，因为在 $Q_1$ 侧 $r_{b1} = 200\ \Omega$ 相对 $R_S = 10\ \mathrm{k\Omega}$ 可忽略，在 $Q_2$ 侧 $r_{b2} = 200\ \Omega$ 只让 $C_{\pi2}$ 与密勒电容 $C_{\mu2}$ 看到的驱动电阻 $R_{b2}$ 从 $1.77\ \mathrm{k\Omega}$ 增至 $1.91\ \mathrm{k\Omega}$（增加 $7.7\%$）。
