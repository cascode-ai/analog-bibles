# 详细步骤 - grsim-07-10

用 $g_m$、$C_{gs}$（栅极到源极）和 $C_{gd}$（栅极到交流地）建立源极跟随器的小信号模型，其中 $r_o \to \infty$（$\lambda = 0$）、$g_{mb} = 0$（$\gamma = 0$）且 $C_{sb} = C_{db} = 0$。在栅极和源极列节点方程，求得精确的双极点单零点传递函数，对每种负载求值，再与 ngspice 仿真比较幅值、相位和阶跃响应。

### 第 1 步 — 小信号参数

$$
g_m=\sqrt{2k_n'\frac{W}{L_{\text{eff}}}I_D}=\sqrt{2(60\ \mu\mathrm{A/V^2})(62.5)(0.5\ \mathrm{mA})}=1.936\ \mathrm{mA/V}\approx 1.94\ \mathrm{mA/V},
$$

$$
C_{gs}=\tfrac23WL_{\text{eff}}C_{ox}=\tfrac23(100\ \mu\mathrm m)(1.6\ \mu\mathrm m)(0.7\ \mathrm{fF/\mu m^2})=74.67\ \mathrm{fF}\approx 74.7\ \mathrm{fF},\qquad C_{gd}=14\ \mathrm{fF}.
$$

### 第 2 步 — 一般传递函数

源极接负载导纳 $Y_L$ 时，对栅极（$v_g$）和源极（$v_o$）列 KCL：

$$
\frac{v_g - v_i}{R_S} + sC_{gd}v_g + sC_{gs}(v_g - v_o) = 0,
\qquad
v_o Y_L + sC_{gs}(v_o - v_g) - g_m(v_g - v_o) = 0.
$$

由源极方程得 $v_g = v_o(Y_L + g_m + sC_{gs})/(g_m + sC_{gs})$，代入栅极方程后 $sR_SC_{gs}g_m$ 与 $s^2R_SC_{gs}^2$ 项相消，得到

$$
\frac{v_o}{v_i}=\frac{g_m + sC_{gs}}{(g_m + Y_L) + s\!\left[C_{gs} + R_S(C_{gs}+C_{gd})Y_L + R_Sg_mC_{gd}\right] + s^2R_SC_{gs}C_{gd}}.
$$

无论是电阻负载（$Y_L = 1/R_L$）还是电容负载（$Y_L = sC_L$），均可写成双极点、单零点形式：

$$
\frac{v_o}{v_i}=A_0\,\frac{1+sC_{gs}/g_m}{1+as+bs^2}.
$$

分子产生一个位于 $s_z = -g_m/C_{gs} = -2.59\times10^{10}$ rad/s、即 $f_z = g_m/(2\pi C_{gs}) = 4.13$ GHz 的左半平面（LHP）零点，对应栅-源前馈通路满足 $(g_m + sC_{gs})v_{gs} = 0$ 的复频率。由于是左半平面零点，它在数 GHz 以上减缓幅值滚降并提供超前相移。

### 第 3 步 — 电阻负载 $R_L=1\ \mathrm{k\Omega}$

令 $Y_L = 1/R_L$ 并以 $1 + g_mR_L$ 归一化（使用未舍入中间值）：

$$
A_0=\frac{g_mR_L}{1+g_mR_L}=\frac{1.936}{2.936}=0.659\ (-3.6\ \mathrm{dB}),
$$

$$
a=\frac{R_LC_{gs}+R_S(C_{gs}+C_{gd})+R_Sg_mR_LC_{gd}}{1+g_mR_L}=0.420\ \mathrm{ns},\qquad
b=\frac{R_SR_LC_{gs}C_{gd}}{1+g_mR_L}=3.56\times10^{-21}\ \mathrm{s^2}.
$$

因为 $a^2 - 4b > 0$，两个极点均为实数且相距很远：$f_{p1} = 387$ MHz 和 $f_{p2} = 18.4$ GHz。幅值在约 30 MHz 以内平坦于 −3.6 dB，−3 dB 点位于 390 MHz（精确半功率点 390.5 MHz），1 GHz 时约为 −12.2 dB。此后 4.13 GHz 的左半平面零点使斜率变缓，20 GHz 时增益约为 −27.4 dB；由于 $C_{gd}$ 将栅极旁路到交流地，增益继续趋向零。相位在 1 GHz 时约 −58°（1.5 GHz 附近低至 −60°），受零点影响在 8–10 GHz 附近回升至 −48°–−49°，越过 18.4 GHz 极点后再次下降（20 GHz 时 −58°）。

### 第 4 步 — 电容负载 $C_L=400$ pF

只有 $C_L$（由理想 0.5 mA 电流源偏置，故 $R_L\to\infty$、$Y_L = sC_L$）时，$A_0=1$（0 dB），且

$$
a=\frac{C_{gs}+C_L+R_Sg_mC_{gd}}{g_m}=207\ \mathrm{ns},\qquad
b=\frac{R_S\left[C_L(C_{gs}+C_{gd})+C_{gs}C_{gd}\right]}{g_m}=1.83\times10^{-16}\ \mathrm{s^2}.
$$

同样满足 $a^2 - 4b > 0$，两个实极点位于 $f_{p1} = 0.773$ MHz（基本就是 $g_m/(2\pi C_L) = 0.771$ MHz，即 $1/g_m$ 的输出电阻驱动 $C_L$）和 $f_{p2} = 179$ MHz。−3 dB 点为 0.773 MHz（≈ 0.77 MHz）。幅值以 −20 dB/十倍频下降到约 180 MHz（10 MHz 时 −22.3 dB），之后以 −40 dB/十倍频下降（1 GHz 时 −77.1 dB），在 4.13 GHz 零点以上斜率重新缓和趋向 −20 dB/十倍频。相位在 1 MHz 时为 −53°，10 MHz 时为 −89°，1 GHz 附近约 −156°，到 20 GHz 时回到接近 −90°（−101°）。

### 第 5 步 — SPICE 频率响应

```spice
* grsim-07-10 source follower, linear small-signal model
.subckt sf g s
Cgs g s 74.667f
Cgd g 0 14f
G   0 s g s 1.93649m
.ends
Vs  i 0 dc 0 ac 1 pwl(0 0 1p 1m)
RS1 i g1 10k
X1  g1 s1 sf
RL  s1 0 1k
RS2 i g2 10k
X2  g2 s2 sf
CL  s2 0 400p
.control
ac dec 100 10k 20G
pz i 0 s1 0 vol pz
pz i 0 s2 0 vol pz
tran 0.01n 5n
tran 1n 3u
.endc
.end
```

![1 kΩ 与 400 pF 负载下源极跟随器增益幅值的仿真结果](/q/grsim-07-10/solution-magnitude.zh.svg)

![1 kΩ 与 400 pF 负载下源极跟随器增益相位的仿真结果](/q/grsim-07-10/solution-phase.zh.svg)

| $f$ | 1 MHz | 10 MHz | 100 MHz | 390 MHz | 1 GHz | 10 GHz | 20 GHz |
|---|---|---|---|---|---|---|---|
| 1 kΩ：dB / ° | −3.6 / −0.1 | −3.6 / −1.4 | −3.9 / −13 | −6.6 / −41 | −12.2 / −58 | −24.6 / −49 | −27.4 / −58 |
| 400 pF：dB / ° | −4.3 / −53 | −22.3 / −89 | −43.4 / −117 | −61.6 / −150 | −77.1 / −156 | −108.8 / −111 | −115.3 / −101 |

极零点分析给出：1 kΩ 负载极点为 $2.43\times10^9$ 与 $1.15\times10^{11}$ rad/s（387 MHz 与 18.4 GHz），400 pF 负载极点为 $4.86\times10^6$ 与 $1.12\times10^9$ rad/s（0.773 MHz 与 179 MHz），两者共用 $2.59\times10^{10}$ rad/s（4.13 GHz）的左半平面零点。仿真 −3 dB 点分别为 390.5 MHz（≈ 390 MHz，1 kΩ）和 0.773 MHz（≈ 0.77 MHz，400 pF），与手算一致。采用 `kp=60u`、`w=100u`、`l=1.6u`、`lambda=0`、`gamma=0`、`tox=49.33n`（$C_{ox}=0.7\ \mathrm{fF/\mu m^2}$）、`cgso=0`、`cgdo=140p`（$C_{gd}=14$ fF）并在 400 pF 支路接理想 0.5 mA 电流源的 level-1 NMOS 仿真，其交流与 1 mV 瞬态曲线与线性模型在 0.1% 以内一致。

### 第 6 步 — 阶跃响应（1 mV 输入阶跃）

| 负载 | 终值 | 10–90 % 上升时间 | 过冲 |
|---|---|---|---|
| 1 kΩ | 0.659 mV | 0.90 ns | 无 |
| 400 pF | 1.000 mV | 0.45 µs（$\tau = 0.21\ \mu$s） | 无 |

由于两种负载下极点均为实数，且 4.13 GHz 的左半平面零点远高于各自的主极点，两种响应均严格单调、无过冲。1 kΩ 负载时响应由 387 MHz 极点主导（$\tau_1 = 0.41$ ns，$t_r = 0.90$ ns）；由于 $C_{gd}$ 旁路栅极，$t = 0^+$ 处不存在瞬间阶跃跳变，仅在 18.4 GHz 极点对应的约 9 ps 时间尺度上出现约 7% 的快速起始上升。400 pF 负载时基本为单时间常数指数响应，$\tau \approx C_L/g_m = 0.21\ \mu$s（$t_r = 0.45\ \mu$s），最终稳定在 1.000 mV。

与驱动 400 pF 电容的双极型射极跟随器不同，这里没有振铃。令 $v_i = 0$，源极跟随器的空载输出阻抗为

$$
Z_{\text{out}}(s) = \frac{1 + sR_S(C_{gs}+C_{gd})}{(g_m + sC_{gs})(1 + sR_SC_{gd})}.
$$

低频时 $Z_{\text{out}}(0) = 1/g_m = 516\ \Omega$，只有在零点 $1/[2\pi R_S(C_{gs}+C_{gd})] = 180$ MHz 以上才呈现感性上升；并且由于 $C_{gd}$ 在 $1/(2\pi R_SC_{gd}) = 1.14$ GHz 以上旁路栅极，$|Z_{\text{out}}|$ 仅在 2.1 GHz 附近升至约 2.6 kΩ 的有限峰值（并不会升到 $R_S = 10\ \mathrm{k\Omega}$），随后便呈容性滚降。远在 180 MHz 之前，400 pF 负载已在 0.773 MHz 处使增益滚降，此时 $Z_{\text{out}}$ 基本仍是纯阻性（$516\ \Omega$，相位 $+0.2^\circ$）。等价地，低频等效电感 $L_{\text{eq}} = (C_{gs}/g_m)(R_S - 1/g_m) \approx 366$ nH 与 $C_L = 400$ pF 组合时的阻尼比高达 $\zeta = a/(2\sqrt{b}) = 7.64 \gg 1$，处于强过阻尼状态（只有当负载电容小得多，约 $C_L \approx 6.3\ \mathrm{fF}\text{–}6.2\ \mathrm{pF}$ 时才会出现共轭复极点）。
