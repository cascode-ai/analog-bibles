# 详细步骤 - grsim-06-24

(a) 部分：以 $-V_{SS}$ 为参考写出信号通路中每个节点的电压，并要求每个晶体管保持在放大区。(b) 部分：电平移位等于两个叠接的栅源压降，其小信号电阻等于承载电池电流的那个器件的 $1/g_m$。用 ngspice 直流扫描得到 $I$–$V$ 曲线。

### 第 1 步 — (a) 第一级的节点电压

记输入管为 $M_1$（阈值 $V_{t1}$），二极管连接的电流镜器件为 $M_3$（阈值 $V_{t3}$），尾电流管为 $M_T$。所有 n 沟道器件的过驱动电压为 $V_{ovn}$，p 沟道电流源的过驱动电压幅值为 $V_{ovp} = |V_{ovp}| \ge 0$；当 $|V_{DS}|\ge|V_{ov}|$ 时器件处于放大区。

二极管连接的镜像管 $M_3$ 位于 $-V_{SS}+V_{t3}+V_{ovn}$。直流平衡时，第二级 n 沟道晶体管（源极同样接 $-V_{SS}$，故其阈值等于 $V_{t3}$，过驱动电压为 $V_{ovn}$）将右侧镜像管漏极也钳位在相同电位 $-V_{SS}+V_{t3}+V_{ovn}$（使右侧镜像管满足 $V_{DS}=V_{t3}+V_{ovn}\ge V_{ovn}$，保持在放大区）。两个电池各叠加电压 $V$，因此每个输入管漏极位于

$$
V_{D1}=-V_{SS}+V_{t3}+V_{ovn}+V ,
$$

与输入共模电平 $V_{IC}$ 无关。输入对的公共源极位于 $V_{IC}-V_{t1}-V_{ovn}$。

### 第 2 步 — (a) 输入共模范围

- **下限**：尾电流管需要 $V_{DS}\ge V_{ovn}$，即 $V_{IC}-V_{t1}-V_{ovn}\ge-V_{SS}+V_{ovn}$。
- **上限**：输入管需要 $V_{GD}\le V_{t1}$，即 $V_{IC}\le V_{D1}+V_{t1}$。

$$
-V_{SS}+V_{t1}+2V_{ovn}\;\le\;V_{IC}\;\le\;-V_{SS}+V_{t1}+V_{t3}+V_{ovn}+V .
$$

p 沟道电流源 $I_3$ 也必须保持在放大区，$V_{DD}-V_{D1}\ge|V_{ovp}|$，这限制了电平移位量：

$$
V\le V_{DD}+V_{SS}-V_{t3}-V_{ovn}-|V_{ovp}| .
$$

取该最大 $V$ 时，上限变为 $V_{DD}-|V_{ovp}|+V_{t1}$，在典型 CMOS 条件（$V_{t1} > |V_{ovp}|$）下高于 $V_{DD}$。因此电平移位使第一级漏极可以处于高电位，输入范围可包含正电源，而电流镜和第二级栅极仍只比 $-V_{SS}$ 高一个 $V_{GS}$。

### 第 3 步 — (a) 输出摆幅

输出通路中只有共源 n 沟道驱动管及其 p 沟道负载 $I_2$，因此

$$
-V_{SS}+V_{ovn}\;\le\;V_O\;\le\;V_{DD}-|V_{ovp}|,\qquad
V_{O,\text{p-p}}=V_{DD}+V_{SS}-V_{ovn}-|V_{ovp}| .
$$

摆幅与 $V$ 及任何阈值电压都无关。

### 第 4 步 — (b) 电池电压与小信号电阻

在 [图 2] 中，$M_1$（栅极接 +，漏极接 $V_{DD}$）流过固定的 $I_B$，其源极驱动 $M_2$ 的栅极，后者承载从 + 到 − 的电池电流 $I$。从 + 端向下依次经过 $V_{GS1}$ 和 $V_{GS2}$：

$$
V=V_{GS1}+V_{GS2}=2V_t+V_{ov1}+V_{ov2}.
$$

$I_B$ 固定时，对小变化 $v$ 有 $v_{gs1}=0$，故 $v_{gs2}=v$，电流变化 $g_{m2}v$：

$$
r=\frac{v}{i}=\frac1{g_{m2}}=\frac{V_{ov2}}{2I}.
$$

### 第 5 步 — (b) 按 100 µA 下 1.5 V、$r<1\ \mathrm{k\Omega}$ 设计

$V_t=0.6$ V 时 $V=1.5$ V 要求 $V_{ov1}+V_{ov2}=0.3$ V；100 µA 下 $r<1\ \mathrm{k\Omega}$ 要求 $V_{ov2}<2(100\ \mu\mathrm A)(1\ \mathrm{k\Omega})=0.2$ V。取 $V_{ov1}=V_{ov2}=0.15$ V：

$$
\left(\frac WL\right)_1=\left(\frac WL\right)_2=\frac{2(100\ \mu\mathrm A)}{(194\ \mu\mathrm{A/V^2})(0.15\ \mathrm V)^2}=45.8,\qquad
r=\frac{0.15\ \mathrm V}{2(100\ \mu\mathrm A)}=750\ \Omega .
$$

（另一种有效选择是 $V_{ov2}=0.1$ V、$V_{ov1}=0.2$ V，得 $(W/L)_2=103$、$(W/L)_1=25.8$，$r=500\ \Omega$。）

### 第 6 步 — (b) 大信号 $I$–$V$ 特性

下端接 $-V_{SS} = -1.65\ \mathrm{V}$ 时，正端电位 $V_+ = -V_{SS} + V \in [-1.65,\ 0]\ \mathrm{V}$，远低于 $V_{DD} + V_t = 2.25\ \mathrm{V}$，故 $M_1$ 在整个扫描范围内均保持在放大区。$M_2$ 的栅源电压为 $V_{GS2} = V - V_{GS1} = V - 0.75\ \mathrm{V}$。当它超过 $V_t$，即 $V > 1.35\ \mathrm{V}$ 时该管导通。此时它处于饱和区，因为 $V_{DS2} = V > V_{GS2} - V_t = V - 1.35\ \mathrm{V}$，所以

$$
I=\tfrac12\mu_nC_{ox}\left(\tfrac WL\right)_2(V-1.35\ \mathrm V)^2=100\ \mu\mathrm A\left(\frac{V-1.35\ \mathrm V}{0.15\ \mathrm V}\right)^2\quad(V>1.35\ \mathrm V),
$$

低于此值时 $I=0$。由此 1.5 V 时为 100 µA，1.65 V 时为 400 µA。

```spice
* grsim-06-24 active level shift (Fig. 2), lower end at -VSS
.model nm nmos level=1 kp=194u vto=0.6 lambda=0 gamma=0
VDD vdd 0 1.65
VSS vss 0 -1.65
IB  s vss 100u
M1  vdd p s   vss nm w=45.8u l=1u
M2  p   s vss vss nm w=45.8u l=1u
VV  p vss 0
.dc VV 0 1.65 1m
.end
```

![电平移位电路的仿真 I–V 特性：1.35 V 以下为零，之后为经过 1.5 V、100 µA 的抛物线](/q/grsim-06-24/solution-iv.zh.svg)

| $V$ (V) | ≤ 1.35 | 1.40 | 1.45 | 1.50 | 1.55 | 1.60 | 1.65 |
|---|---|---|---|---|---|---|---|
| $I$，手算 (µA) | 0 | 11.1 | 44.4 | 100 | 178 | 278 | 400 |
| $I$，ngspice (µA) | 0 | 11.1 | 44.4 | 99.9 | 177.6 | 277.6 | 399.8 |

仿真给出 100 µA 时电池电压为 1.5001 V，该处斜率电阻为 750 Ω，两项指标均满足。在约 $V_{GS1}=0.75$ V 以下，理想的 $I_B$ 把 $M_1$ 的源极拉到 $-V_{SS}$ 以下（在 SPICE 中当 $V \lesssim 0.15\ \mathrm{V}$ 时由 $M_1$ 的源–衬底结二极管钳位在约 $-V_{SS}-0.6\ \mathrm{V} \approx -2.25\ \mathrm{V}$）。若用晶体管电流源，该区域电流源会失效，但这无关紧要，因为此时 $I$ 已经为零。
