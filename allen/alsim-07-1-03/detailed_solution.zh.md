# 详细步骤 - alsim-07-1-03

交越级由两个共源反相器组成：M1–M3（输出 $v_{G5}$ 驱动 NMOS 管 M5 的栅极）和 M2–M4（输出 $v_{G6}$ 驱动 PMOS 管 M6 的栅极），二者共用同一输入 $v_{in}'$。每个反相器均由 n 沟道驱动管与经 M7 镜像得到的 p 沟道电流源负载构成。由于两路驱动管宽长比和负载电流不同，两条电压传输曲线在横轴上彼此错开。在 [图 2] 中，$V_A$ 定义为使 M1–M3 输出 $v_{G5}$ 下降至 M5 截止阈值（$V_{SS} + V_{TN}$）时的输入电压 $v_{in}'$，$V_B$ 定义为使 M2–M4 输出 $v_{G6}$ 跨过 M6 截止/导通阈值（$V_{DD} - |V_{TP}|$）时的输入电压 $v_{in}'$；交越电压 $V_C = V_B - V_A$ 即为两个输出管同时截止的死区宽度。下面先用 LEVEL 1 方程解析计算偏置电流、翻转点与截止点，再用 SPICE 仿真验证完整的电压传输特性。

### 第 1 步 — 偏置镜像与负载电流

电路中所有 NMOS 管的源极均接在 $V_{SS} = -6$ V，所有 PMOS 管的源极均接在 $V_{DD} = +6$ V（与各自衬底电位相同），因此所有晶体管均满足 $V_{SB} = 0$，不存在体效应。

二极管连接的 M7（$W/L = 240/14$）工作在饱和区（$V_{SD7} = V_{SG7} > V_{SG7} - |V_{TP}|$），流过参考电流 $I_{\text{ref}} = 100\ \mu$A：

$$
I_{D7} = \frac{K'_P}{2}\left(\frac{W}{L}\right)_7 (V_{SG7} - |V_{TP}|)^2 (1 + \lambda_P V_{SD7}).
$$

代入 $K'_P = 17\ \mu\mathrm{A/V^2}$、$(W/L)_7 = 240/14$、$|V_{TP}| = 0.9$ V 和 $\lambda_P = 0.04\ \mathrm{V^{-1}}$，得

$$
100\ \mu\mathrm{A} = \frac{17\ \mu\mathrm{A/V^2}}{2}\left(\frac{240}{14}\right)(V_{SG7} - 0.9)^2 (1 + 0.04\,V_{SG7}) \;\Rightarrow\; V_{SG7} = 1.702\ \mathrm{V},
$$

即 $V_{G7} = V_{DD} - V_{SG7} = 4.298$ V（不计 $\lambda_P$ 时 $V_{SG7} = 1.728$ V）。由于过驱动电压 $|V_{OV}| = V_{SG7} - |V_{TP}| = 0.802$ V，只要 $V_{SD} \ge 0.802$ V（即 $v_{G5}, v_{G6} \le 5.20$ V），M3 和 M4 就保持在饱和区。

M3（$144/14$）和 M4（$240/14$）共用栅源电压 $V_{SG7}$。不计沟道长度调制时，二者的镜像电流为

$$
I_{3,0} = \frac{144}{240}(100\ \mu\mathrm{A}) = 60\ \mu\mathrm{A}, \qquad I_{4,0} = \frac{240}{240}(100\ \mu\mathrm{A}) = 100\ \mu\mathrm{A}.
$$

在饱和区计入 $\lambda_P = 0.04\ \mathrm{V^{-1}}$ 后，镜像电流需乘以 $(1 + \lambda_P V_{SD})/(1 + \lambda_P V_{SG7})$：
- 电源中点处（$v_{G5} = 0$ V 或 $v_{G6} = 0$ V，$V_{SD} = 6$ V）：
  $$
  I_3(0\ \mathrm{V}) = 60\ \mu\mathrm{A}\cdot\frac{1 + 0.04(6)}{1 + 0.04(1.702)} = 69.7\ \mu\mathrm{A}, \qquad I_4(0\ \mathrm{V}) = 100\ \mu\mathrm{A}\cdot\frac{1.24}{1.068} = 116.1\ \mu\mathrm{A}.
  $$
- M5 截止点处（$v_{G5} = V_{SS} + V_{TN} = -5.3$ V，$V_{SD3} = 11.3$ V）：
  $$
  I_3(-5.3\ \mathrm{V}) = 60\ \mu\mathrm{A}\cdot\frac{1 + 0.04(11.3)}{1 + 0.04(1.702)} = 81.6\ \mu\mathrm{A}.
  $$
- M6 截止/导通点处（$v_{G6} = V_{DD} - |V_{TP}| = +5.1$ V，$V_{SD4} = 0.9$ V $> 0.802$ V，M4 仍处于饱和区）：
  $$
  I_4(+5.1\ \mathrm{V}) = 100\ \mu\mathrm{A}\cdot\frac{1 + 0.04(0.9)}{1 + 0.04(1.702)} = 97.0\ \mu\mathrm{A}.
  $$

### 第 2 步 — 翻转点与交越电压 $V_C$ 的解析计算

在驱动管和负载管均处于饱和区的任意输出电平处，令饱和 NMOS 驱动管电流 $I_{Dn} = \frac{1}{2}K'_N(W/L)_n(v_{in}' - V_{SS} - V_{TN})^2(1 + \lambda_N V_{DSn})$ 等于对应 PMOS 负载电流，可得

$$
v_{in}' - V_{SS} = V_{TN} + \sqrt{\frac{2 I_{Dp}(V_{SDp})}{K'_N (W/L)_n (1 + \lambda_N V_{DSn})}}.
$$

**1. 不计 $\lambda$ 的垂直跳变参考值与 $0$ V 中点。**
令 $\lambda_N = \lambda_P = 0$，两反相器增益无穷大，翻转点分别为

$$
v_{in,1}' - V_{SS}\Big|_{\lambda=0} = 0.7 + \sqrt{\frac{2(60\ \mu\mathrm{A})}{(47\ \mu\mathrm{A/V^2})(460/7.5)}} = 0.9040\ \mathrm{V} \quad (v_{in,1}' = -5.096\ \mathrm{V}),
$$

$$
v_{in,2}' - V_{SS}\Big|_{\lambda=0} = 0.7 + \sqrt{\frac{2(100\ \mu\mathrm{A})}{(47\ \mu\mathrm{A/V^2})(360/7.5)}} = 0.9977\ \mathrm{V} \quad (v_{in,2}' = -5.002\ \mathrm{V}),
$$

无 $\lambda$ 时的间距为 $93.7$ mV。M1（$460/7.5$）比 M2（$360/7.5$）宽且负载电流更小，因此 M1–M3 先翻转。

计入 $\lambda_N = 0.05\ \mathrm{V^{-1}}$ 和 $\lambda_P = 0.04\ \mathrm{V^{-1}}$ 后，在 $0$ V 电源中点处（$V_{DSn} = V_{SDp} = 6$ V），NMOS 驱动管的沟道长度调制因子 $1 + \lambda_N(6) = 1.30$ **大于** PMOS 电流镜的电流增幅 $(1 + 0.04\cdot 6)/(1 + 0.04\cdot 1.702) = 1.161$，因此所需过驱动电压按 $\sqrt{1.161/1.30} = 0.9450$ 缩小，使两个 $0$ V 中点相比无 $\lambda$ 估算值**偏低**（分别降低 $11.2$ mV 和 $16.4$ mV）：

$$
v_{in,1}'(0\ \mathrm{V}) - V_{SS} = 0.7 + 0.9450(0.2040) = 0.8928\ \mathrm{V} \quad (v_{in,1}' = -5.1072\ \mathrm{V}),
$$

$$
v_{in,2}'(0\ \mathrm{V}) - V_{SS} = 0.7 + 0.9450(0.2977) = 0.9814\ \mathrm{V} \quad (v_{in,2}' = -5.0186\ \mathrm{V}),
$$

中点间距为 $0.9814 - 0.8928 = 0.0886$ V（$88.6$ mV）。每个反相器的小信号电压增益 $A_v = -g_{mn}/(g_{dsn} + g_{dsp})$ 为 $-100$ 至 $-150$ V/V 量级，因此过渡段具有有限负斜率，正如 [图 2] 所示。

**2. 截止点 $V_A$、$V_B$ 与交越电压 $V_C = V_B - V_A$（对应 [图 2] 定义）。**
NMOS 管 M5（源极在 $V_{SS} = -6$ V）在 $v_{G5} = V_{SS} + V_{TN} = -5.3$ V（此时 $V_{DS1} = 0.7$ V，$V_{SD3} = 11.3$ V）处截止；PMOS 管 M6（源极在 $V_{DD} = +6$ V）在 $v_{G6} = V_{DD} - |V_{TP}| = +5.1$ V（此时 $V_{DS2} = 11.1$ V，$V_{SD4} = 0.9$ V）处截止（或刚进入导通）。代入上述精确 LEVEL 1 关系式得

$$
V_A - V_{SS} = 0.7 + \sqrt{\frac{2(81.57\ \mu\mathrm{A})}{(47\ \mu\mathrm{A/V^2})(460/7.5)(1 + 0.05\cdot 0.7)}} = 0.9338\ \mathrm{V} \;\Rightarrow\; V_A = -5.0662\ \mathrm{V},
$$

$$
V_B - V_{SS} = 0.7 + \sqrt{\frac{2(97.00\ \mu\mathrm{A})}{(47\ \mu\mathrm{A/V^2})(360/7.5)(1 + 0.05\cdot 11.1)}} = 0.9352\ \mathrm{V} \;\Rightarrow\; V_B = -5.0648\ \mathrm{V}.
$$

（工作区核验：$V_{OV1} = 0.234\ \mathrm{V} < V_{DS1} = 0.7$ V、$V_{OV2} = 0.235\ \mathrm{V} < V_{DS2} = 11.1$ V，且 $|V_{OV3,4}| = 0.802\ \mathrm{V} < 0.9$ V，因此交越级四只管子在 $V_A$、$V_B$ 处均确实处于饱和区。）由此得到交越电压

$$
V_C = V_B - V_A = (-5.0648) - (-5.0662) = +0.0013\ \mathrm{V} = +1.3\ \mathrm{mV}.
$$

这也解释了为何两个反相器的 $0$ V 中点要设计出 $88.6$ mV 的错位：由于增益有限，M1–M3 从 $0$ V 降到 $-5.3$ V 使 $V_A$ 位于其中点右侧 $+41.0$ mV，而 M2–M4 在 $+5.1$ V 处对应的 $V_B$ 位于其中点左侧 $-46.2$ mV，二者合计抵消了 $87.2$ mV 的中点间距，最终仅留下略大于零的 $V_C = +1.3$ mV。

### 第 3 步 — SPICE 仿真网表

用直流电压源 `VIN` 代替输入级直接驱动 $v_{in}'$，并在翻转区内（$-5.2$ V 至 $-4.9$ V，对应 $v_{in}' - V_{SS} = 0.8$ V 至 $1.1$ V）进行扫描。网表中保留输出级（M5、M6、$R_L$）和补偿电容（$C_1$、$C_2$），以便同步观察 $v_{\text{out}}$ 并直接核验输出级死区（直流扫描下 M5/M6 栅极和 $C_1$、$C_2$ 的直流电流均为零，不会对 `g5`、`g6` 节点造成直流负载效应）。

```spice
* alsim-07-1-03 crossover and output stage
VDD vdd 0 DC 6
VSS vss 0 DC -6
IREF g7 0 DC 100U
M7 g7 g7 vdd vdd PCH W=240U L=14U
M3 g5 g7 vdd vdd PCH W=144U L=14U
M4 g6 g7 vdd vdd PCH W=240U L=14U
M1 g5 vin vss vss NCH W=460U L=7.5U
M2 g6 vin vss vss NCH W=360U L=7.5U
C1 vin g5 8P
C2 vin g6 5P
M5 out g5 vss vss NCH W=1400U L=14U
M6 out g6 vdd vdd PCH W=2400U L=7.5U
RL out 0 100
VIN vin 0 DC -5
.MODEL NCH NMOS LEVEL=1 KP=47U VTO=0.7 GAMMA=0.85 PHI=0.62 LAMBDA=0.05
.MODEL PCH PMOS LEVEL=1 KP=17U VTO=-0.9 GAMMA=0.25 PHI=0.62 LAMBDA=0.04
.DC VIN -5.2 -4.9 0.1M
.PRINT DC V(G5) V(G6) V(OUT)
.END
```

### 第 4 步 — 仿真传输曲线与核验

![M5 栅压 vG5（M1–M3）、M6 栅压 vG6（M2–M4）与输出电压 vout 随交越级输入 v'in 变化的仿真曲线，标出截止点 VA、VB、1.3 mV 死区 VC 及 0 V 中点](/q/alsim-07-1-03/solution-vtc.zh.svg)

| 指标 | M1–M3（$v_{G5}$，M5 栅极） | M2–M4（$v_{G6}$，M6 栅极） |
|---|---|---|
| 输出管截止阈值 | $v_{G5} = V_{SS} + V_{TN} = -5.3$ V | $v_{G6} = V_{DD} - |V_{TP}| = +5.1$ V |
| 截止处输入 $v_{in}'$（$v_{in}' - V_{SS}$） | $V_A = -5.066$ V（$0.934$ V） | $V_B = -5.065$ V（$0.935$ V） |
| 截止阈值处斜率 | $-113$ V/V | $-120$ V/V |
| 过 $0$ V 中点 $v_{in}'$（$v_{in}' - V_{SS}$） | $-5.107$ V（$0.893$ V） | $-5.019$ V（$0.981$ V） |
| 过 $0$ V 处斜率 | $-147$ V/V | $-101$ V/V |
| 从 $+5$ V 摆到 $-5$ V 区间（$v_{in}' - V_{SS}$） | $0.862$ 至 $0.931$ V（宽 $69.5$ mV） | $0.936$ 至 $1.037$ V（宽 $101.4$ mV） |

仿真得到的两条曲线均为反相的近轨到轨特性（在 $[-5.2, -4.9]$ V 扫描区间内，$v_{G5}$ 从 $+5.82$ V 摆到 $-5.92$ V，$v_{G6}$ 从 $+5.92$ V 摆到 $-5.80$ V；扩大扫描范围则可达 $\pm 6.0$ V），且 M2–M4 位于 M1–M3 右侧，与理想化的 [图 2] 完全一致。所有仿真数值与第 2 步的 LEVEL 1 闭式解析结果误差均小于 $0.1$ mV：

$$
V_A = -5.0662\ \mathrm{V}, \qquad V_B = -5.0648\ \mathrm{V}, \qquad V_C = V_B - V_A = +1.3\ \mathrm{mV}.
$$

灰色点线所示的 $v_{\text{out}}$ 曲线直观验证了输出级的交越过程：当 $v_{in}' < V_A$ 时，M5 导通并将 $v_{\text{out}}$ 拉低（$v_{in}' = -5.2$ V 时达 $-5.04$ V；其中 $v_{G5} > -2.09$ V 时 M5 处于线性区，$-5.3\ \mathrm{V} < v_{G5} \le -2.09$ V 时处于饱和区）；在 $V_A \le v_{in}' \le V_B$ 仅 $1.3$ mV 宽的死区内，M5 和 M6 均截止，$v_{\text{out}}$ 在 $0$ V 处呈现一小段平坦平台；当 $v_{in}' > V_B$ 时，M6 导通并将 $v_{\text{out}}$ 拉高（$v_{in}' = -4.9$ V 时达 $+5.13$ V；其中 $+2.01\ \mathrm{V} \le v_{G6} < +5.1$ V 时 M6 处于饱和区，$v_{G6} < +2.01$ V 时处于线性区）。可见该交越级实现了近零静态输出电流（$V_C > 0$），同时将输入死区控制在约 $1.3$ mV。
