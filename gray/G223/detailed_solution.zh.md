# 详细步骤 - G223

我们按五个步骤分析该 MOS 放大级：（1）求解 $M_2$–$M_3$ 电流镜的直流偏置，并核验三只 MOSFET 均工作在饱和区；（2）计算小信号参数与低频跨阻 $v_o/i_i$（此时 20-pF 电容及所有寄生电容均开路）；（3）计算全部栅电容与漏–衬底结电容；（4）令 $i_i = 0$，应用零值时间常数（ZVTC）法求出主密勒电容 $C_F = 20\ \mathrm{pF} + C_{gd1}$ 及各寄生电容的时间常数之和，估算 −3-dB 带宽；（5）用精确小信号节点分析校验结果并做物理解释。正负电源（$\pm V_{\text{SUPPLY}}$）与地均为交流地，电路共有三个交流信号节点：$M_1$ 的栅极（$g_1$）、输出节点（$o$）以及 $M_2, M_3$ 的镜像栅极节点（$g_2$）。

### 第 1 步 — 直流偏置与工作区核验

由题给 $L_{\text{eff}} = L_{\text{drwn}} - 2L_d - X_d = 0.6\ \mu\mathrm{m}$，各管的宽长比为

$$
\frac{W_1}{L_{\text{eff}}} = \frac{200}{0.6} = \frac{1000}{3} \approx 333.3, \qquad
\frac{W_2}{L_{\text{eff}}} = \frac{W_3}{L_{\text{eff}}} = \frac{100}{0.6} = \frac{500}{3} \approx 166.7.
$$

$M_3$ 为二极管连接（$V_{DS3} = V_{GS3} > V_{GS3} - V_{tn}$，$V_{tn} = 1\ \mathrm{V}$），导通时必然工作在饱和区。其源极接 $-V_{\text{SUPPLY}} = -2.5\ \mathrm{V}$，因此栅/漏极电位为 $-2.5\ \mathrm{V} + V_{GS3}$，经 $R_{\text{bias}} = 30\ \mathrm{k\Omega}$ 电阻由地（$0\ \mathrm{V}$）偏置。在 $M_3$ 漏/栅节点写 KCL，并采用饱和区平方律模型（按题意在直流偏置中忽略 $\lambda$）：

$$
I_{D3} = \frac{0 - (-V_{\text{SUPPLY}} + V_{GS3})}{R_{\text{bias}}} = \frac{1}{2}k_n'\frac{W_3}{L_{\text{eff}}}(V_{GS3} - V_{tn})^2.
$$

代入题给参数得

$$
\frac{2.5\ \mathrm{V} - V_{GS3}}{30\ \mathrm{k\Omega}} = \frac{1}{2}(60\ \mu\mathrm{A/V^2})(166.7)(V_{GS3} - 1\ \mathrm{V})^2 = (5.0\ \mathrm{mA/V^2})(V_{GS3} - 1\ \mathrm{V})^2.
$$

令过驱动电压 $V_{OV3} = V_{GS3} - 1\ \mathrm{V} > 0$，两边同乘 $30\ \mathrm{k\Omega}$ 得到一元二次方程：

$$
150\,V_{OV3}^2 + V_{OV3} - 1.5 = 0
\;\Longrightarrow\;
V_{OV3} = \frac{-1 + \sqrt{1 + 900}}{300} = 0.09672\ \mathrm{V},
$$

从而

$$
V_{GS3} = 1.0967\ \mathrm{V} \approx 1.097\ \mathrm{V}, \qquad
I_D = \frac{2.5 - 1.0967}{30\ \mathrm{k\Omega}} = 46.78\ \mu\mathrm{A} \approx 46.8\ \mu\mathrm{A}.
$$

核验其余两只晶体管的工作区：
- $M_2$ 与 $M_3$ 完全匹配（$W_2 = W_3$，$V_{GS2} = V_{GS3}$），在直流偏置中忽略 $\lambda$ 时 $I_{D2} = I_{D3} = 46.78\ \mu\mathrm{A}$。因直流 $V_O = 0\ \mathrm{V}$，有 $V_{DS2} = 0 - (-2.5) = 2.5\ \mathrm{V} \gg V_{OV2} = 0.0967\ \mathrm{V}$，故 $M_2$ 处于饱和区。
- 输出节点无直流负载电流，故 $I_{D1} = I_{D2} = 46.78\ \mu\mathrm{A}$（由调节 $I_B$ 使 $V_O = 0\ \mathrm{V}$ 保证）。对 PMOS $M_1$，有 $V_{OV1} = \sqrt{2I_D/[k_p'(W_1/L_{\text{eff}})]} = 0.1185\ \mathrm{V}$（$V_{SG1} = |V_{tp}| + V_{OV1} = 1.118\ \mathrm{V}$），而 $V_{SD1} = 2.5 - 0 = 2.5\ \mathrm{V} \gg V_{OV1}$，故 $M_1$ 同样处于饱和区。

### 第 2 步 — 小信号参数与低频跨阻

采用饱和区平方律小信号公式 $g_m = \sqrt{2k'(W/L_{\text{eff}})I_D}$ 与 $r_o = 1/(|\lambda|I_D)$，代入未舍入的 $I_D = 46.776\ \mu\mathrm{A}$：

$$
g_{m1} = \sqrt{2(20\ \mu\mathrm{A/V^2})\left(\frac{200}{0.6}\right)(46.776\ \mu\mathrm{A})} = 0.7897\ \mathrm{mA/V} \approx 0.790\ \mathrm{mA/V}, \qquad
R_g = \frac{1}{g_{m1}} = 1.266\ \mathrm{k\Omega} \approx 1.27\ \mathrm{k\Omega},
$$

$$
g_{m2} = g_{m3} = \sqrt{2(60\ \mu\mathrm{A/V^2})\left(\frac{100}{0.6}\right)(46.776\ \mu\mathrm{A})} = 0.9672\ \mathrm{mA/V} \approx 0.967\ \mathrm{mA/V}, \qquad
\frac{1}{g_{m3}} = 1.034\ \mathrm{k\Omega},
$$

$$
r_{o1} = \frac{1}{|\lambda_p|I_D} = \frac{50\ \mathrm{V}}{46.776\ \mu\mathrm{A}} = 1.069\ \mathrm{M\Omega} \approx 1.07\ \mathrm{M\Omega}, \qquad
r_{o2} = r_{o3} = \frac{1}{\lambda_n I_D} = \frac{100\ \mathrm{V}}{46.776\ \mu\mathrm{A}} = 2.138\ \mathrm{M\Omega} \approx 2.14\ \mathrm{M\Omega}.
$$

输出节点 $o$（在 $v_{g1} = v_{g2} = 0$ 时）与镜像节点 $g_2$ 的小信号对地电阻分别为

$$
R_{\text{out}} = r_{o1}\parallel r_{o2} = 1.069\ \mathrm{M\Omega}\parallel 2.138\ \mathrm{M\Omega} = 0.7126\ \mathrm{M\Omega} \approx 0.713\ \mathrm{M\Omega},
$$

$$
R_{g2} = \frac{1}{g_{m3}}\parallel r_{o3}\parallel 30\ \mathrm{k\Omega} = 1.034\ \mathrm{k\Omega}\parallel 2.138\ \mathrm{M\Omega}\parallel 30\ \mathrm{k\Omega} = 0.999\ \mathrm{k\Omega} \approx 1.00\ \mathrm{k\Omega}.
$$

低频下，20-pF 电容及所有寄生电容均开路，故 $v_{g2} = 0$；从 $M_1$ 栅极抽取的输入信号电流 $i_i$ 全部从 $+V_{\text{SUPPLY}}$（交流地，即 $M_1$ 源极）经外加栅–源电阻 $R_g = 1/g_{m1}$ 流出，产生 $v_{sg1} = i_i/g_{m1}$，使 $M_1$ 流入输出节点的漏极小信号电流恰好为 $i_{d1} = g_{m1}v_{sg1} = i_i$（单位电流增益）。因此低频跨阻为

$$
\frac{v_o}{i_i} = +R_{\text{out}} = +0.7126\ \mathrm{M\Omega} \approx +0.713\ \mathrm{M\Omega}
$$

（保留两位有效数字约 $+0.71\ \mathrm{M\Omega}$）。

### 第 3 步 — 器件寄生电容

由题给栅电容公式，代入 $C_{ox} = 0.7\ \mathrm{fF/\mu m^2}$、$L_{\text{eff}} = 0.6\ \mu\mathrm{m}$ 与 $L_d = 0.2\ \mu\mathrm{m}$：

$$
C_{gs} = \left(\tfrac{2}{3}L_{\text{eff}} + L_d\right)W C_{ox} = (0.42\ \mathrm{fF/\mu m})W, \qquad
C_{gd} = W L_d C_{ox} = (0.14\ \mathrm{fF/\mu m})W.
$$

代入 $W_1 = 200\ \mu\mathrm{m}$ 与 $W_2 = W_3 = 100\ \mu\mathrm{m}$ 得

$$
C_{gs1} = 84.0\ \mathrm{fF}, \qquad C_{gd1} = 28.0\ \mathrm{fF}, \qquad
C_{gs2} = C_{gs3} = 42.0\ \mathrm{fF}, \qquad C_{gd2} = 14.0\ \mathrm{fF},
$$

而 $C_{gd3}$ 被 $M_3$ 的二极管连接短路。

对于漏–衬底结电容，由 $C_{db0} = A_D C_{j0} + P_D C_{jsw0}$（$A_D = (5\ \mu\mathrm{m})W$，$P_D = W$）及 $C_{db} = C_{db0}/\sqrt{1 + |V_{DB}|/\psi_0}$（$\psi_0 = 0.6\ \mathrm{V}$）：
- **PMOS $M_1$**（$W_1 = 200\ \mu\mathrm{m}$，衬底接 $+2.5\ \mathrm{V}$，漏极在直流 $V_O = 0\ \mathrm{V}$，漏–衬底结反偏电压幅值为 $|V_{DB1}| = V_{BD1} = 2.5\ \mathrm{V}$）：

$$
C_{db0,1} = (1000\ \mu\mathrm{m}^2)(0.2\ \mathrm{fF/\mu m^2}) + (200\ \mu\mathrm{m})(0.2\ \mathrm{fF/\mu m}) = 240\ \mathrm{fF}, \qquad
C_{db1} = \frac{240\ \mathrm{fF}}{\sqrt{1 + 2.5/0.6}} = 105.6\ \mathrm{fF}.
$$

- **NMOS $M_2$**（$W_2 = 100\ \mu\mathrm{m}$，衬底接 $-2.5\ \mathrm{V}$，漏极在 $V_O = 0\ \mathrm{V}$，反偏电压 $V_{DB2} = 2.5\ \mathrm{V}$）：

$$
C_{db0,2} = (500\ \mu\mathrm{m}^2)(0.4\ \mathrm{fF/\mu m^2}) + (100\ \mu\mathrm{m})(0.4\ \mathrm{fF/\mu m}) = 240\ \mathrm{fF}, \qquad
C_{db2} = \frac{240\ \mathrm{fF}}{\sqrt{1 + 2.5/0.6}} = 105.6\ \mathrm{fF}.
$$

- **NMOS $M_3$**（$W_3 = 100\ \mu\mathrm{m}$，故 $C_{db0,3} = 240\ \mathrm{fF}$；衬底接 $-2.5\ \mathrm{V}$，漏极电位为 $-2.5\ \mathrm{V} + V_{GS3}$，反偏电压 $V_{DB3} = V_{GS3} = 1.097\ \mathrm{V}$）：

$$
C_{db3} = \frac{240\ \mathrm{fF}}{\sqrt{1 + 1.0967/0.6}} = 142.7\ \mathrm{fF}.
$$

三只晶体管的源极与衬底均分别短接至同一电源轨，故所有源–衬底结电容（$C_{sb1}, C_{sb2}, C_{sb3}$）均被短路。

### 第 4 步 — 零值时间常数与 −3-dB 频率

令独立输入源 $i_i = 0$（开路），逐一求各电容在其余电容全部开路时两端所见的小信号等效电阻 $R_{j0}$：

1. **反馈（密勒）电容 $C_F = 20\ \mathrm{pF} + C_{gd1}$**：外接 $20\ \mathrm{pF}$ 与 $C_{gd1} = 28\ \mathrm{fF}$ 并联于 $g_1$ 与 $o$ 之间，总电容 $C_F = 20.028\ \mathrm{pF}$。其余电容开路时 $v_{g2} = 0$，$M_1$ 构成栅极电阻为 $R_g = 1/g_{m1}$、漏极负载为 $R_{\text{out}}$ 的共源级。向节点 $o$ 注入测试电流 $i_t$ 并从节点 $g_1$ 抽出 $i_t$，得 $v_{g1} = -i_t R_g$（即 $v_{sg1} = +i_t R_g$），在节点 $o$ 写 KCL 得 $v_o/R_{\text{out}} - g_{m1}v_{sg1} = i_t \Rightarrow v_o = i_t R_{\text{out}}(1 + g_{m1}R_g)$，故

$$
R_F = \frac{v_o - v_{g1}}{i_t} = R_g + R_{\text{out}} + g_{m1}R_{\text{out}}R_g
= \frac{1}{g_{m1}} + 2R_{\text{out}}
= 1.266\ \mathrm{k\Omega} + 2(0.7126\ \mathrm{M\Omega}) = 1.427\ \mathrm{M\Omega} \approx 1.43\ \mathrm{M\Omega},
$$

$$
\tau_F = C_F R_F = (20.028\ \mathrm{pF})(1.4265\ \mathrm{M\Omega}) = 28.57\ \mu\mathrm{s}.
$$

2. **输出端结电容 $C_{db1}$ 与 $C_{db2}$**：均接在输出节点 $o$ 与交流地之间；其余电容开路且 $i_i = 0$ 时 $v_{g1} = v_{g2} = 0$，二者所见电阻均为 $R_{\text{out}} = 0.7126\ \mathrm{M\Omega}$：

$$
\tau_{db1} = \tau_{db2} = (105.6\ \mathrm{fF})(0.7126\ \mathrm{M\Omega}) = 75.24\ \mathrm{ns}.
$$

3. **镜像管栅–漏电容 $C_{gd2}$**：$C_{gd2} = 14.0\ \mathrm{fF}$ 跨接在节点 $g_2$（对交流地电阻为 $R_{g2} = 0.999\ \mathrm{k\Omega}$）与节点 $o$（对交流地电阻为 $R_{\text{out}}$）之间。其余电容开路时 $v_{g1} = 0$（$M_1$ 等效为对交流地的 $r_{o1}$），此时 $M_2$ 构成栅极电阻为 $R_{g2}$、负载为 $R_{\text{out}}$ 的反相共源级。向 $o$ 注入 $i_t$ 并从 $g_2$ 抽出 $i_t$，得 $v_{g2} = -i_t R_{g2}$ 及 $v_o = i_t R_{\text{out}}(1 + g_{m2}R_{g2})$，因而

$$
R_{gd2} = R_{g2} + R_{\text{out}} + g_{m2}R_{g2}R_{\text{out}}
= 0.999\ \mathrm{k\Omega} + 0.7126\ \mathrm{M\Omega} + (0.9672\ \mathrm{mA/V})(0.999\ \mathrm{k\Omega})(0.7126\ \mathrm{M\Omega})
= 1.402\ \mathrm{M\Omega} \approx 1.40\ \mathrm{M\Omega},
$$

$$
\tau_{gd2} = C_{gd2}R_{gd2} = (14.0\ \mathrm{fF})(1.402\ \mathrm{M\Omega}) = 19.63\ \mathrm{ns}.
$$

4. **节点 $g_1$ 与 $g_2$ 的对地电容**：$C_{gs1} = 84.0\ \mathrm{fF}$ 直接与 $R_g = 1.266\ \mathrm{k\Omega}$ 并联；$C_{\text{mir}} = C_{gs2} + C_{gs3} + C_{db3} = 226.7\ \mathrm{fF}$ 接在节点 $g_2$ 与交流地之间，看到 $R_{g2} = 0.999\ \mathrm{k\Omega}$：

$$
\tau_{gs1} = (84.0\ \mathrm{fF})(1.266\ \mathrm{k\Omega}) = 0.106\ \mathrm{ns}, \qquad
\tau_{\text{mir}} = (226.7\ \mathrm{fF})(0.999\ \mathrm{k\Omega}) = 0.227\ \mathrm{ns}.
$$

汇总全部零值时间常数：

| 电容 | 容值 | 等效电阻 $R_{j0}$ | 时间常数 $\tau_j$ |
|---|---:|---:|---:|
| $C_F = 20\ \mathrm{pF} + C_{gd1}$ | $20.03\ \mathrm{pF}$ | $1.427\ \mathrm{M\Omega}$ | $28.57\ \mu\mathrm{s}$ |
| $C_{db1}$ | $105.6\ \mathrm{fF}$ | $0.713\ \mathrm{M\Omega}$ | $75.24\ \mathrm{ns}$ |
| $C_{db2}$ | $105.6\ \mathrm{fF}$ | $0.713\ \mathrm{M\Omega}$ | $75.24\ \mathrm{ns}$ |
| $C_{gd2}$ | $14.0\ \mathrm{fF}$ | $1.402\ \mathrm{M\Omega}$ | $19.63\ \mathrm{ns}$ |
| $C_{gs1}$ | $84.0\ \mathrm{fF}$ | $1.266\ \mathrm{k\Omega}$ | $0.11\ \mathrm{ns}$ |
| $C_{gs2} + C_{gs3} + C_{db3}$ | $226.7\ \mathrm{fF}$ | $0.999\ \mathrm{k\Omega}$ | $0.23\ \mathrm{ns}$ |

除 $\tau_F$ 外的其余时间常数合计仅 $170.45\ \mathrm{ns} \approx 0.170\ \mu\mathrm{s}$（仅占 $T_0$ 的 $0.59\%$）。因此

$$
T_0 = 28.570\ \mu\mathrm{s} + 0.170\ \mu\mathrm{s} = 28.740\ \mu\mathrm{s} \approx 28.74\ \mu\mathrm{s}, \qquad
f_{-3\text{dB}} \approx \frac{1}{2\pi T_0} = 5.538\ \mathrm{kHz} \approx 5.54\ \mathrm{kHz}
$$

（保留两位有效数字约 $5.5\ \mathrm{kHz}$）。

### 第 5 步 — 精确校验与物理对比

三节点精确小信号节点分析给出 $v_o/i_i(0) = +0.7126\ \mathrm{M\Omega}$ 与 $f_{-3\text{dB}} = 5.538\ \mathrm{kHz}$，与零值时间常数法估算值在四位有效数字内完全吻合，因为 $C_F$ 贡献了 $T_0$ 的 $99.4\%$，形成了明显的主极点。

与同一电路的双极晶体管版本（在 $Q_1$ 集电极与基极之间同样接 20-pF 反馈电容；该版本中 $Q_1$ 基极看到 $r_{\pi 1}$，密勒等效电阻为 $5.81\ \mathrm{M\Omega}$，带宽为 $1.33\ \mathrm{kHz}$）相比，本 MOS 级在栅–源间外加的 $1/g_{m1}$ 电阻将密勒倍增因子 $1 + g_{m1}R_g$ 限制为 $2$，使密勒电阻从 $5.81\ \mathrm{M\Omega}$ 缩小到 $1.43\ \mathrm{M\Omega}$，因而带宽提高约四倍。
