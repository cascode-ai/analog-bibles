# 详细步骤 - G418

将共模反馈（CMFB）建模为围绕运放共模信号通路的反馈环路。所有晶体管均在给定静态电流下工作在饱和区，按题意忽略体效应，且在低频（$\omega \to 0$）下密勒补偿电容 $C$ 视为开路。由于运放结构对称，对纯共模输入（$v_{i1} = v_{i2} = v_{ic}$）以及施加在 $M_5$ 栅极的共模控制信号 $v_{cmc}$，左右两侧小信号电压完全相同（$v_{o1} = v_{o2} = v_{oc}$），因此可取右侧共模半边电路（$M_2$、$M_4$、半尾电流管 $M_{5h}$、$M_6$ 和 $M_7$）进行分析。此外，$V_{o1}$ 和 $V_{o2}$ 仅接至 $M_{21}$、$M_{24}$ 的栅极，故共模检测电路在低频下不对运放输出端构成负载。

对开环共模通路应用叠加原理，有

$$
v_{oc} = a_{cm}v_{ic} + a_{cmc}v_{cmc},
$$

其中 $a_{cm} = \left.v_{oc}/v_{ic}\right|_{v_{cmc}=0}$ 为开环共模增益，$a_{cmc} = \left.v_{oc}/v_{cmc}\right|_{v_{ic}=0}$ 为共模控制（CMC）增益。闭合 CMFB 环路后满足 $v_{cmc} = a_{cms0}v_{oc}$，由此得到

$$
a'_{cm} = \frac{v_{oc}}{v_{ic}} = \frac{a_{cm}}{1 - a_{cmc}a_{cms0}} = \frac{a_{cm}}{1 + T},
\qquad
T = -a_{cms0}a_{cmc}.
$$

### 第 1 步 — 小信号参数与第二级增益

由 $r_o = |V_A|/|I_D|$ 和 $g_m = 2|I_D|/|V_{ov}|$，并将尾电流管 $M_5$ 拆分为两个相同的并联半管 $M_{5h}$（各流过 $|I_{D5h}| = |I_{D5}|/2 = 100\ \mu\mathrm{A}$）：

| 物理量 | 计算式与代入 | 数值 |
|---|---|---|
| $r_{o2}$（PMOS） | $(20.5\ \mathrm{V})/(100\ \mu\mathrm{A})$ | $205\ \mathrm{k\Omega}$ |
| $r_{o4}$（NMOS） | $(41\ \mathrm{V})/(100\ \mu\mathrm{A})$ | $410\ \mathrm{k\Omega}$ |
| $r_{o5h} = 2r_{o5}$（PMOS 半尾管） | $2 \times (20.5\ \mathrm{V})/(200\ \mu\mathrm{A})$ | $205\ \mathrm{k\Omega}$ |
| $g_{m5h} = g_{m5}/2$（PMOS 半尾管） | $\frac{1}{2}\cdot\frac{2(200\ \mu\mathrm{A})}{0.5\ \mathrm{V}}$ | $0.40\ \mathrm{mA/V}$ |
| $r_{o6}$（NMOS）、$r_{o7}$（PMOS） | $(41\ \mathrm{V})/(400\ \mu\mathrm{A})$、$(20.5\ \mathrm{V})/(400\ \mu\mathrm{A})$ | $102.5\ \mathrm{k\Omega}$、$51.25\ \mathrm{k\Omega}$ |

第二级是以 PMOS 电流源 $M_7$ 为负载的 NMOS 共源放大级（$M_6$），其输出电阻与反相电压增益为

$$
R_2 = r_{o6} \parallel r_{o7} = 102.5\ \mathrm{k\Omega} \parallel 51.25\ \mathrm{k\Omega} = 34.17\ \mathrm{k\Omega},
$$

$$
A_2 = -g_{m6}R_2 = -(1.55\ \mathrm{mA/V})(34.17\ \mathrm{k\Omega}) = -52.96 \approx -53.0
\quad (|A_2| = 52.96).
$$

顺带校核题给共模检测增益：两个检测差分对（$M_{21}$–$M_{22}$ 与 $M_{23}$–$M_{24}$）各有一栅极接交流地（$V_{CM}$），故 $i_{d21} \approx \frac{1}{2}g_{m21}v_{o1}$、$i_{d24} \approx \frac{1}{2}g_{m21}v_{o2}$，总电流 $i_{cms} \approx g_{m21}v_{oc}$ 从二极管连接的 PMOS 管 $M_{25}$（对 $V_{DD}$ 的小信号电阻约 $1/g_{m25}$）向下流出，使 $v_{cmc} = v_{cms}$ 下降 $i_{cms}/g_{m25}$。由 $g_{m21} = 2(100\ \mu\mathrm{A})/(0.35\ \mathrm{V}) = 0.5714\ \mathrm{mA/V}$ 及 $g_{m25} = 2(200\ \mu\mathrm{A})/(0.5\ \mathrm{V}) = 0.80\ \mathrm{mA/V}$，确得 $a_{cms0} = -g_{m21}/g_{m25} = -5/7 \approx -0.71$。

### 第 2 步 — 第一级负载电阻与开环共模增益 $a_{cm}$

在 $v_{cmc} = 0$ 的共模半边电路中，$M_2$ 受 $r_{o5h}$ 的源极负反馈（source degeneration）。从 $M_2$ 漏极向上看进去的精确输出电阻为

$$
R_{o(\mathrm{up})} = r_{o2}(1 + g_{m2}r_{o5h}) + r_{o5h} = (205\ \mathrm{k\Omega})(1 + 205) + 205\ \mathrm{k\Omega} = 42.44\ \mathrm{M\Omega}.
$$

与栅极接交流地（$V_{B2}$）的 $M_4$ 并联，第一级输出节点 $v_1$ 的负载电阻为

$$
R_1 = r_{o4} \parallel R_{o(\mathrm{up})} = 410\ \mathrm{k\Omega} \parallel 42.44\ \mathrm{M\Omega} = 406.1\ \mathrm{k\Omega}.
$$

采用源极负反馈级的教材常规近似（$g_{m2}r_{o2} \gg 1$，相对于 $1 + g_{m2}r_{o5h} = 206$ 忽略 $r_{o5h}/r_{o2} = 1$），$M_2$ 的等效跨导为

$$
G_m \approx \frac{g_{m2}}{1 + g_{m2}r_{o5h}} = \frac{1.0\ \mathrm{mA/V}}{1 + 205} = 4.854\ \mu\mathrm{A/V}.
$$

$v_{ic}$ 升高使 $|V_{GS2}|$ 减小，从 $M_2$ 流入节点 $v_1$ 的 PMOS 电流减小，导致 $v_1$ 降低（$A_{cm1} = -G_mR_1 \approx -1.971$）；第二级再次反相使 $v_{oc}$ 升高，因此 $a_{cm}$ 为正：

$$
a_{cm} = A_{cm1}A_2 = +G_mR_1|A_2| \approx (4.854\ \mu\mathrm{A/V})(406.1\ \mathrm{k\Omega})(52.96) = +104.4 \approx +104.
$$

*（精确 KCL 校验：若在短路跨导中保留有限 $r_{o2}$，则 $G_{m,\mathrm{exact}} = g_{m2}/(1 + g_{m2}r_{o5h} + r_{o5h}/r_{o2}) = (1.0\ \mathrm{mA/V})/207 = 4.831\ \mu\mathrm{A/V}$，$A_{cm1,\mathrm{exact}} = -1.962$，$a_{cm,\mathrm{exact}} = +103.9$，与近似值仅差 $0.48\%$。）*

### 第 3 步 — CMC 增益 $a_{cmc}$

令 $v_{ic} = 0$，$v_{cmc}$ 驱动 PMOS 半尾管 $M_{5h}$ 的栅极。$v_{cmc}$ 升高使 $M_{5h}$ 向下注入的电流减小 $g_{m5h}v_{cmc}$。由于 $M_2$ 作为共栅电流缓冲器满足 $1/g_{m2} = 1\ \mathrm{k\Omega} \ll r_{o5h} = 205\ \mathrm{k\Omega}$，该电流变化几乎全部经 $M_2$ 传至节点 $v_1$，使 $v_1$ 降低、$v_{oc}$ 升高：

$$
a_{cmc} \approx +g_{m5h}R_1|A_2| = (0.40\ \mathrm{mA/V})(406.1\ \mathrm{k\Omega})(52.96) = +8602 \approx +8.60 \times 10^3.
$$

*（精确 KCL 校验：从 $v_{cmc}$ 到节点 $v_1$ 的精确短路跨导包含共栅电流分配因子 $(g_{m2}r_{o5h} + r_{o5h}/r_{o2})/(1 + g_{m2}r_{o5h} + r_{o5h}/r_{o2}) = 206/207 = 0.9952$，给出 $G_{m,cmc,\mathrm{exact}} = 0.3981\ \mathrm{mA/V}$ 及 $a_{cmc,\mathrm{exact}} = +8560$，同样偏低 $0.48\%$。）*

### 第 4 步 — 环路增益、闭环共模增益与简洁形式

由于 $a_{cmc} > 0$ 且 $a_{cms0} = -0.71 < 0$（$v_{oc}$ 升高使 $I_{cms}$ 增大、$v_{cmc}$ 降低），环路返回比 $T = -a_{cms0}a_{cmc} > 0$，确为负反馈。使用第 2、3 步未舍入中间值计算：

$$
T = -a_{cms0}a_{cmc} \approx -(-0.71)(8602) = 6107,
\qquad
a'_{cm} = \frac{a_{cm}}{1 + T} \approx \frac{104.4}{1 + 6107} = +0.0171 \approx +0.017.
$$

若使用精确半边电路 KCL 数值，则 $T_{\mathrm{exact}} = -(-0.71)(8560.5) = 6078$，$a'_{cm} = 103.9/(1 + 6078) = +0.0171 \approx +0.017$。实际上，因 $r_{o2} = r_{o5h}$，$206/207$ 因子在精确比值中严格抵消：

$$
\frac{a_{cm}}{a_{cmc}} = \frac{g_{m2}r_{o2}}{g_{m5h}r_{o5h}(1 + g_{m2}r_{o2})} = \frac{G_m}{g_{m5h}} = \frac{1}{82.4}.
$$

当 $T \gg 1$ 且 $g_{m2}r_{o5h} \gg 1$ 时，$R_1$ 与 $|A_2|$ 完全抵消，可得简洁形式

$$
a'_{cm} \approx \frac{a_{cm}}{T} = \frac{a_{cm}}{a_{cmc}|a_{cms0}|} \approx \frac{1}{g_{m5h}r_{o5h}|a_{cms0}|} = \frac{1}{g_{m5}r_{o5}|a_{cms0}|} = \frac{1}{(82)(0.71)} = +0.0172 \approx +0.017,
$$

其中 $g_{m5h}r_{o5h} = (g_{m5}/2)(2r_{o5}) = g_{m5}r_{o5} = 82$ 正是尾电流管 $M_5$ 的本征增益。（若采用未舍入的检测增益 $a_{cms0} = -5/7 \approx -0.714$，结果为 $+0.0170$；若再计入 $M_{21}$–$M_{27}$ 的有限输出电阻 $r_o$，则 $a_{cms0} = -0.707$、$a'_{cm} = +0.0172$，均舍入为 $+0.017$。）因此，CMFB 环路使低频共模增益减小了 $1 + T \approx 6100$ 倍，从约 $+104$ 降到 $+0.017$。
