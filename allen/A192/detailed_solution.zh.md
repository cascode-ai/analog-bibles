# 详细步骤 - A192

输出交流短路（$R_L = 0$）时，唯一变化的节点是 M1、M2 的公共栅极节点（即二极管连接的 M1 的漏极）。输入电流在该节点的 $1/(g_{m1}+g_{ds1})$ 上产生电压，M2 再将其转换回电流。下面先核对直流偏置与小信号参数，再求低频输入/输出电阻和电流增益，最后写出完整的小信号电流传输函数，确定极点、前馈零点与 −3 dB 频率。

### 第 1 步 — 工作区与小信号参数

两个器件均由 100 µA 直流电流源偏置且 $W/L = 5$（输出端 $R_L = 0$ 为小信号交流短路）。在平方律模型下，

$$
V_{OV} = \sqrt{\frac{2 I_D}{K'_N (W/L)}} = \sqrt{\frac{2(100\ \mu\mathrm{A})}{(110\ \mu\mathrm{A/V^2})(5)}} = 0.603\ \mathrm{V},
$$

因此二极管连接的 M1 满足 $V_{DS1} = V_{GS1} = V_T + V_{OV} = 1.30\ \mathrm{V} > V_{OV}$（工作在饱和区），M2 同样在 $I_{D2} = 100\ \mu\mathrm{A}$ 下工作在饱和区。小信号参数为

$$
g_{m1} = g_{m2} = \sqrt{2 K'_N (W/L) I_D} = \sqrt{2(110\ \mu\mathrm{A/V^2})(5)(100\ \mu\mathrm{A})} = 331.7\ \mu\mathrm{S},
$$

$$
g_{ds1} = g_{ds2} = \lambda I_D = (0.04\ \mathrm{V^{-1}})(100\ \mu\mathrm{A}) = 4\ \mu\mathrm{S}.
$$

（后续计算均保留未舍入的中间值 $g_m = 331.66\ \mu\mathrm{S}$ 与 $g_{m1} + g_{ds1} = 335.66\ \mu\mathrm{S}$。）

### 第 2 步 — 输入电阻与低频电流增益

在公共栅极节点，理想 100 µA 偏置电流源对交流相当于开路，因此 $i_{in}$ 流入电导为 $g_{m1} + g_{ds1}$ 的二极管连接 M1：

$$
R_{in} = \frac{1}{g_{m1} + g_{ds1}} = \frac{1}{335.7\ \mu\mathrm{S}} = 2.98\ \mathrm{k\Omega}
$$

（忽略 $g_{ds1}$ 时为 3.02 kΩ）。由此产生的栅压 $v_{gs} = i_{in} R_{in}$ 驱动 M2；因为 $R_L = 0$ 将 M2 漏极钳在交流地（$v_{ds2} = 0$，故 $g_{ds2} v_{ds2} = 0$），且 [图 1] 中 $i_{out}$ 的参考方向为流入 M2 漏极，低频时在 M2 漏极列 KCL 得 $i_{out} = g_{m2} v_{gs}$：

$$
A_i(0) = \frac{i_{out}}{i_{in}} = \frac{g_{m2}}{g_{m1} + g_{ds1}} = \frac{331.7\ \mu\mathrm{S}}{335.7\ \mu\mathrm{S}} = 0.988,
$$

忽略 $g_{ds1}$ 时恰为 1，与 1:1 电流镜一致。

### 第 3 步 — 输出电阻

低频且 $i_{in} = 0$ 时从 M2 漏极看进去（移去 $R_L$ 以测量电流镜自身输出电阻），两个理想 100 µA 偏置源均为交流开路。因无输入激励且低频下 M2 漏极对栅极无反馈，栅极节点为交流地（$v_{gs} = 0$，故 $g_{m2} v_{gs} = 0$），仅剩 $r_{ds2}$：

$$
R_{out} = r_{ds2} = \frac{1}{g_{ds2}} = \frac{1}{4\ \mu\mathrm{S}} = 250\ \mathrm{k\Omega}.
$$

### 第 4 步 — 频率响应与 −3 dB 频率

确定输出交流短路（$v_{out} = 0$）且衬底接地（源极接地）时各电容的连接方式：

- $C_{gs1}$ 和 $C_{gs2}$：公共栅极节点对地，均计入。
- $C_{bd1}$：M1 的漏极（即栅极节点）对衬底（地），计入。
- $C_{gd1}$：M1 的栅极到漏极，两端在同一节点上，被短路。
- $C_{gd2}$：栅极节点到 M2 的漏极（交流地），既计入栅极节点电容，又向 M2 漏极注入前馈电流 $s C_{gd2} v_{gs}$。
- $C_{bd2}$：M2 的漏极对衬底（地），被 $R_L = 0$ 短路。

栅极节点上的总电容为

$$
C = C_{gs1} + C_{gs2} + C_{bd1} + C_{gd2} = 20 + 20 + 10 + 5 = 55\ \mathrm{fF}.
$$

在公共栅极节点和 M2 漏极（$v_{out} = 0$）分别列 KCL 得

$$
v_{gs}(s) = \frac{i_{in}(s)}{g_{m1} + g_{ds1} + s C}, \qquad i_{out}(s) + s C_{gd2} v_{gs}(s) = g_{m2} v_{gs}(s),
$$

从而得到精确的小信号电流传输函数

$$
A_i(s) = \frac{i_{out}(s)}{i_{in}(s)} = \frac{g_{m2} - s C_{gd2}}{g_{m1} + g_{ds1} + s C} = A_i(0)\,\frac{1 - s/\omega_z}{1 + s/\omega_p}.
$$

唯一的极点位于

$$
\omega_p = \frac{g_{m1} + g_{ds1}}{C} = \frac{335.7\ \mu\mathrm{S}}{55\ \mathrm{fF}} = 6.10\times10^9\ \mathrm{rad/s}, \qquad f_p = \frac{\omega_p}{2\pi} = 971\ \mathrm{MHz}
$$

（只用 $g_{m1}$ 时为 960 MHz）。经 $C_{gd2}$ 的前馈通路产生一个右半平面零点：

$$
\omega_z = \frac{g_{m2}}{C_{gd2}} = \frac{331.7\ \mu\mathrm{S}}{5\ \mathrm{fF}} = 6.63\times10^{10}\ \mathrm{rad/s}, \qquad f_z = \frac{\omega_z}{2\pi} = 10.6\ \mathrm{GHz}.
$$

由于 $f_z \approx 10.9\,f_p \gg f_p$，主极点近似给出 $f_{-3\mathrm{dB}} \approx f_p = 971\ \mathrm{MHz}$。若保留零点精确求解 $|A_i(j\omega)| = A_i(0)/\sqrt{2}$，则

$$
f_{-3\mathrm{dB}} = \frac{f_p}{\sqrt{1 - 2(f_p/f_z)^2}} = 980\ \mathrm{MHz},
$$

仅比 $f_p$ 高出不到 1%，说明单极点近似 $f_{-3\mathrm{dB}} \approx 971\ \mathrm{MHz}$ 足够精确。
