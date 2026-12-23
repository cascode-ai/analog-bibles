# 详细步骤 - A407

该前置放大器是带二极管连接负载的差分对，电流源 M5–M6 提供了输入管的大部分偏置电流，因此二极管负载只流过很小的电流，呈现较高的小信号电阻。先求直流支路电流并核验饱和工作区，再用差模半电路分析：增益等于 $g_{m1}$ 除以输出节点电导，主极点等于该电导除以单个输出节点的总电容，浮接的 $C_L$ 按 $2C_L$ 计。

### 第 1 步 — 支路电流与工作区核验

在对称偏置下各管均工作在饱和区。由于题中未给出 $V_T$ 与输入共模电平，一阶直流分析忽略沟道长度调制对电流镜比例的影响：M7 和 M8 各流过 $20\ \mu\mathrm{A}$，尺寸（$W/L = 2/1$）与 $V_{SG}$ 均相同的 M5 和 M6 将 $20\ \mu\mathrm{A}$ 镜像到 M1、M2 的漏极。每个输入管流过 $50\ \mu\mathrm{A}$ 尾电流的一半，即 $I_{D1} = I_{D2} = 25\ \mu\mathrm{A}$，由各输出节点的 KCL，二极管负载只流过

$$
I_{D3} = I_{D4} = 25 - 20 = 5\ \mu\mathrm{A}.
$$

核验 M5–M6 的饱和条件：$V_{OV3} = \sqrt{2I_{D3}/[K'_P(W/L)_3]} = 0.316\ \mathrm{V}$，$V_{OV5} = \sqrt{2I_{D5}/[K'_P(W/L)_5]} = 0.632\ \mathrm{V}$；由于 $V_{SD5} = V_{SG3} = |V_{TP}| + 0.316\ \mathrm{V}$，只要 $|V_{TP}| > 0.32\ \mathrm{V}$（典型值 $|V_{TP}| \approx 0.7\ \mathrm{V}$），M5、M6 便稳妥工作在饱和区。

### 第 2 步 — 小信号参数

由 $g_m = \sqrt{2K'(W/L)I_D}$ 和 $g_{ds} = \lambda I_D$：

| 参数 | 表达式 | 数值 |
|---|---|---|
| $g_{m1}$ | $\sqrt{2(110)(10)(25)}\ \mu\mathrm{S}$ | $234.52\ \mu\mathrm{S}$ |
| $g_{m3}$ | $\sqrt{2(50)(2)(5)}\ \mu\mathrm{S}$ | $31.62\ \mu\mathrm{S}$ |
| $g_{ds1}$ | $0.04(25)\ \mu\mathrm{S}$ | $1.00\ \mu\mathrm{S}$ |
| $g_{ds3}$ | $0.05(5)\ \mu\mathrm{S}$ | $0.25\ \mu\mathrm{S}$ |
| $g_{ds5}$ | $0.05(20)\ \mu\mathrm{S}$ | $1.00\ \mu\mathrm{S}$ |

### 第 3 步 — 差模增益

对于差模输入 $v_{in}$，对称性使尾节点为交流地，因此 M1 承受 $v_{gs1} = +v_{in}/2$（M2 承受 $-v_{in}/2$）。每个输出节点对交流地的小信号电导为二极管连接管 M3（$g_{m3}+g_{ds3}$）与 M1、M5 输出电导之并联：

$$
G = g_{m3} + g_{ds1} + g_{ds3} + g_{ds5} = 31.62 + 1.00 + 0.25 + 1.00 = 33.87\ \mu\mathrm{S} \approx 33.9\ \mu\mathrm{S}.
$$

在左半电路中 $v_{d1} = -(g_{m1}/G)(v_{in}/2)$，由对称性 $v_{d2} = +(g_{m1}/G)(v_{in}/2)$。按图 1 标注的输出极性 $v_{out} = v_{d2} - v_{d1}$，差模增益为正值：

$$
\frac{v_{out}}{v_{in}} = \frac{g_{m1}}{G} = \frac{234.52\ \mu\mathrm{S}}{33.87\ \mu\mathrm{S}} = 6.92\ \mathrm{V/V}.
$$

忽略输出电导时得 $g_{m1}/g_{m3} = 7.42\ \mathrm{V/V}$。若没有 M5–M6，同样器件只能得到 $\sqrt{(110\cdot10)/(50\cdot2)} = 3.32\ \mathrm{V/V}$：将电流从二极管负载分流出去，在保持 $g_{m1}$ 不变的同时降低了 $g_{m3}$，使紧凑尺寸的输入对仍能获得可用的增益。

### 第 4 步 — 每个输出节点的电容

由于 $C_L$ 跨接在差分输出端之间（$v_{d1} = -v_{out}/2$，$v_{d2} = +v_{out}/2$），其中点为虚交流地，因此在每个半电路中折合为 $2C_L$。结电容按零偏置、$W\times5\ \mu\mathrm{m}$ 漏区扩散计（面积 $W\times5\ \mu\mathrm{m}$，全周长 $2W+10\ \mu\mathrm{m}$）：

| 分量 | 表达式 | 数值 |
|---|---|---|
| $2C_L$ | $2(1\ \mathrm{pF})$ | $2000\ \mathrm{fF}$ |
| $C_{bd1}$ | $(770\ \mu\mathrm{F/m^2})(50\ \mu\mathrm{m}^2)+(380\ \mathrm{pF/m})(30\ \mu\mathrm{m})$ | $38.5 + 11.4 = 49.9\ \mathrm{fF}$ |
| $C_{gd1}$ | $C_{GDO}W_1 = (220\ \mathrm{pF/m})(10\ \mu\mathrm{m})$ | $2.20\ \mathrm{fF}$ |
| $C_{bd3}$、$C_{bd5}$ | 各为 $(560\ \mu\mathrm{F/m^2})(10\ \mu\mathrm{m}^2)+(350\ \mathrm{pF/m})(14\ \mu\mathrm{m})$ | $2 \times (5.6 + 4.9) = 21.0\ \mathrm{fF}$ |
| $C_{gs3}$ | $\frac{2}{3}C_{ox}W_3L_3+C_{GSO}W_3 = 3.29 + 0.44\ \mathrm{fF}$ | $3.73\ \mathrm{fF}$ |
| $C_{gd5}$ | $C_{GDO}W_5 = (220\ \mathrm{pF/m})(2\ \mu\mathrm{m})$ | $0.44\ \mathrm{fF}$ |
| 总电容 $C$ | | $2077\ \mathrm{fF} \approx 2.08\ \mathrm{pF}$ |

电容归属说明：
- 若场氧侧壁周长不含靠近沟道的一边（$P_D = W + 10\ \mu\mathrm{m}$），则 $C_{bd1} = 38.5 + 7.6 = 46.1\ \mathrm{fF}$，$C_{bd3} = C_{bd5} = 5.6 + 4.2 = 9.8\ \mathrm{fF}$，总电容 $C = 2072\ \mathrm{fF} \approx 2.07\ \mathrm{pF}$；若完全不计侧壁电容，则 $C = 2056\ \mathrm{fF} \approx 2.06\ \mathrm{pF}$。
- 在理想电压源 $v_{in}$ 驱动下，输出节点 KCL 为 $(G + sC)v_{d1} = -(g_{m1} - sC_{gd1})v_{g1}$，因此 $C_{gd1}$ 直接计入输出极点电容（在输出端不发生密勒倍增），仅引入位于 $g_{m1}/(2\pi C_{gd1}) \approx 17\ \mathrm{GHz}$ 的远端右半平面零点。
- $C_{gd3}$ 被 M3 的二极管连接短路。M5 的栅极接在低阻二极管节点 M7（$1/(g_{m7}+g_{ds7}) \approx 15.6\ \mathrm{k}\Omega$）上，近似为交流地，因此一阶上 $C_{gd5} = 0.44\ \mathrm{fF}$ 直接作为输出节点负载；若计入经 $C_{gd5}$ 的精确两节点电流镜耦合，其等效电容乘以 $1 + g_{m5}/(g_{m7}+g_{ds7}) \approx 2$（增至 $0.87\ \mathrm{fF}$，并在 $\approx 556\ \mathrm{MHz}$ 处形成近似相消的极零点偶），对 $f_{-3\,\mathrm{dB}}$ 的影响仅 $0.02\%$。

### 第 5 步 — 带宽

采用未舍入中间值（$G = 33.87\ \mu\mathrm{S}$，$C = 2.077\ \mathrm{pF}$）：

$$
f_{-3\,\mathrm{dB}} = \frac{G}{2\pi C} = \frac{33.87\ \mu\mathrm{S}}{2\pi(2.077\ \mathrm{pF})} = 2.60\ \mathrm{MHz}.
$$

采用三边侧壁（$C = 2.072\ \mathrm{pF}$）或计入 M5–M7 精确两节点耦合（$2.595\ \mathrm{MHz}$）时，带宽仍为 $2.60\ \mathrm{MHz}$。不计侧壁电容（$C = 2.056\ \mathrm{pF}$）时为 $2.62\ \mathrm{MHz}$；取 $G \approx g_{m3} = 31.62\ \mu\mathrm{S}$ 时为 $2.42\ \mathrm{MHz}$（不计侧壁电容时为 $2.45\ \mathrm{MHz}$）。与普通二极管负载级相比，电流注入使增益约加倍，但带宽约减半，因为提高 $1/g_{m3}$ 的同一因子也降低了输出极点频率。
