# 详细步骤 - grsim-06-15

对所有器件采用 $L_{\text{eff}}=0.72$ µm 的平方律，因此版图上的 150/1、100/1 和 50/1 对应的有效宽长比为 208.3、138.9 和 69.4。记正负电源轨电位为 $V_{DD}=+1.5$ V 与 $V_{SS}=-1.5$ V（图 1 中负轨标注为 $-V_{DD}=-1.5$ V）。由镜像比得到偏置电流，由这些电流下的 $g_m$ 与 $r_o$ 得到两级增益，由饱和条件得到共模范围，由各电源轨的小信号通路得到电源增益。每项结果都用 level-1 ngspice 模型核对。

### 第 1 步 — 偏置电流与过驱动电压

$M_8$ 流过 200 µA 基准电流。$M_5$ 与 $M_7$ 的 $V_{SG}$ 和 $W/L$ 相同，因此（忽略沟道长度调制）也各流过 200 µA。平衡的差分对中尾电流平分，$M_6$ 流过 $M_7$ 的电流：

$$
|I_{D5}|=|I_{D7}|=200\ \mu\mathrm A,\qquad |I_{D1}|=|I_{D2}|=I_{D3}=I_{D4}=100\ \mu\mathrm A,\qquad I_{D6}=200\ \mu\mathrm A .
$$

第二级是平衡的：$(W/L)_6=2(W/L)_4$，流过 $M_4$ 电流的两倍，因此 $M_3$、$M_4$、$M_6$ 的电流密度相同，零失调时 $V_{GS6}=V_{GS4}$。此外，$\mu_n C_{ox}(W/L)_{3,4} = (194)(69.44) \approx 1.347\times10^4\ \mu\mathrm{A/V^2}$ 与 $\mu_p C_{ox}(W/L)_{1,2} = (64.7)(208.33) \approx 1.348\times10^4\ \mu\mathrm{A/V^2}$ 几乎相等（因为 $\mu_n/\mu_p \approx 3$ 且 $W_1/W_3 = 3$）。由 $V_{ov}=\sqrt{2I_D/(k'W/L_{\text{eff}})}$：

$$
|V_{ov1,2}|=\sqrt{\frac{2(100\ \mu\mathrm A)}{(64.7\ \mu\mathrm{A/V^2})(208.3)}}=0.122\ \mathrm V=V_{ov3,4}=V_{ov6},\qquad |V_{ov5,7,8}|=0.172\ \mathrm V .
$$

### 第 2 步 — 低频差模增益

由 $g_m=2I_D/V_{ov}$、$r_o=1/(\lambda I_D)$，取 $\lambda=(dX_d/dV_{DS})/L_{\text{eff}}=0.04/0.72=0.0556\ \mathrm{V^{-1}}$（$|V_A|=18$ V）：

$$
g_{m1}=g_{m3}=\frac{2(100\ \mu\mathrm A)}{0.122\ \mathrm V}=1.64\ \mathrm{mS},\quad g_{m6}=3.28\ \mathrm{mS},\quad r_{o2}=r_{o4}=180\ \mathrm{k\Omega},\quad r_{o6}=r_{o7}=90\ \mathrm{k\Omega}.
$$

电流镜负载的第一级增益为 $g_{m1}(r_{o2}\parallel r_{o4})$，共源第二级为 $-g_{m6}(r_{o6}\parallel r_{o7})$：

$$
A_{v1}=(1.64\ \mathrm{mS})(90\ \mathrm{k\Omega})=+148,\qquad A_{v2}=-(3.28\ \mathrm{mS})(45\ \mathrm{k\Omega})=-148,\qquad A_v\approx -2.2\times10^4\ (87\ \mathrm{dB}),
$$

（未舍入为 $-2.18\times10^4$、$86.8$ dB），其中 $v_i$ 定义为 $v_{g1}-v_{g2}$：当 $v_{g1}$ 升高时，$|I_{D1}|$ 及 $I_{D3}=I_{D4}$ 减小、$|I_{D2}|$ 增大，使第一级输出（$M_6$ 栅极）上升而 $v_o$ 下降，因此从 $v_o$ 看，$M_1$ 的栅极是反相输入端。

### 第 3 步 — 输入共模范围

$M_1$、$M_2$ 的衬底接其公共源极，无体效应，因此始终有 $|V_{t1}|=0.8$ V。

- **上限**：$M_5$ 必须保持饱和（$V_{SD5}\ge |V_{ov5}|$），故公共源极最高只能到 $V_{DD}-|V_{ov5}|$，而输入比它低 $|V_{t1}|+|V_{ov1}|$：
$$
V_{IC}<V_{DD}-|V_{ov5}|-|V_{t1}|-|V_{ov1}|=1.5-0.172-0.8-0.122=+0.41\ \mathrm V.
$$
- **下限**：$M_1$ 的漏极被固定在 $V_{D1}=V_{SS}+V_{GS3}=-1.5+0.722=-0.778$ V（平衡时 $M_2$ 漏极也处于同一电位 $V_{SS}+V_{GS6}$）；只要 $V_{SD1}\ge |V_{ov1}|$，即栅极高于该漏极电位减去 $|V_{t1}|$，$M_1$ 与 $M_2$ 就保持饱和：
$$
V_{IC}>V_{SS}+V_{t3}+V_{ov3}-|V_{t1}|=-1.5+0.6+0.122-0.8=-1.58\ \mathrm V .
$$
由于该下限低于负电源轨，实际输入共模范围（input common-mode range）约为 $-1.5$ V 至 $+0.41$ V。

### 第 4 步 — 各电源到输出的增益

两种情形下差分输入均接交流地（$v_{g1}=v_{g2}=0$）；由于基准电流源 $I_B$ 为理想电流源，故 $v_{sg8}=0$，栅极节点 $v_{g8}$ 一比一跟随正电源（$v_{g8}=v_{dd}$）且不受 $v_{ss}$ 影响。因此两种电源微扰下均有 $v_{sg5}=v_{sg7}=0$，$M_5$ 与 $M_7$ 只作为连接到 $v_{dd}$ 的输出电阻 $r_{o5}$、$r_{o7}$ 起作用。此外，由于第一级完全对称（$M_1=M_2$、$M_3=M_4$ 且两输入电位相同），令 $v_y=v_x$ 可使 $(M_1,M_2)$ 与 $(M_3,M_4)$ 的端电压与电流完全一致，因此第一级输出节点 $v_y$（即 $M_6$ 栅极）恒等于节点 $x$ 的电位（$v_y=v_x$）。

**负电源（$v_{dd}=0$，负轨微扰 $v_{ss}$）。** 因为 $v_{g8}=0$，$M_7$ 仅作为接至交流地（$V_{DD}$）的电阻 $r_{o7}$。在第一级中，NMOS 电流镜（$M_3$、$M_4$）以 $v_{ss}$ 为参考，而从 $M_1$ 漏极向上看（共模半电路中源极受 $2r_{o5}$ 退化）对交流地呈现极高阻抗 $R_{\text{up}}\approx 2g_{m1}r_{o1}r_{o5}\approx 53\ \mathrm{M\Omega}$。于是 $v_{ss}$ 使 $M_3$ 电流仅变化 $\Delta i_{d3}\approx -v_{ss}/(2g_{m1}r_{o1}r_{o5})$，对应 $v_x-v_{ss}\approx -v_{ss}/(2g_{m1}r_{o1}g_{m3}r_{o5})\approx -1.1\times10^{-5}\,v_{ss}$，即节点 $x$ 几乎一比一跟随 $v_{ss}$。由对称性有 $v_y=v_x\approx v_{ss}$，因此**保持近零的是 $M_6$ 的栅源电压**（$v_{gs6}=v_y-v_{ss}\approx -1.1\times10^{-5}\,v_{ss}\approx 0$）。（注意 $v_{g6}=v_y$ 是*跟随* $v_{ss}$ 移动而非保持不动；若 $v_{g6}$ 固定在交流地，则 $M_6$ 会成为共栅级，给出 $v_o/v_{ss}\approx +g_{m6}(r_{o6}\parallel r_{o7})\approx +148$。）由于同时满足 $v_{gs6}\approx 0$ 与 $v_{sg7}=0$，$r_{o6}$ 与 $r_{o7}$ 构成从 $v_{ss}$ 到交流地（$V_{DD}$）的简单分压器：

$$
A^-=\frac{v_o}{v_{ss}}\approx\frac{r_{o7}}{r_{o6}+r_{o7}}=0.5,\qquad PSRR^-=\frac{|A_v|}{A^-}\approx4.4\times10^4\ (93\ \mathrm{dB}).
$$

计入微小的 $v_{gs6}$ 项会叠加 $+g_{m6}(r_{o6}\parallel r_{o7})/(2g_{m1}r_{o1}g_{m3}r_{o5})\approx +0.0017$，精确匹配小信号节点分析给出 $A^-=0.5017$。

**正电源（$v_{ss}=0$，正轨微扰 $v_{dd}$）。** 两条通路在一阶近似下相互抵消。仅经 $M_7$（$v_{sg7}=0$）时，输出以 $+r_{o6}/(r_{o6}+r_{o7})=+0.5$ 跟随 $v_{dd}$。经 $M_5$（$v_{sg5}=0$）时，尾电流增加 $\Delta i_{\text{tail}}\approx v_{dd}/r_{o5}$ 并在 $M_1$、$M_2$ 间平分，使 $v_x\approx v_{dd}/(2g_{m3}r_{o5})$。由第一级对称性，节点 $y$ 升高同样幅度（$v_{gs6}=v_y=v_x\approx v_{dd}/(2g_{m3}r_{o5})$），再被 $M_6$ 以 $-g_{m6}(r_{o6}\parallel r_{o7})$ 放大：

$$
A^+\approx\frac{r_{o6}}{r_{o6}+r_{o7}}-\frac{g_{m6}(r_{o6}\parallel r_{o7})}{2g_{m3}r_{o5}}=(r_{o6}\parallel r_{o7})I_{D6}\left(\frac{1}{|V_{A7}|}-\frac{1}{|V_{A5}|}\frac{V_{ov3}}{V_{ov6}}\right)=0.5-\frac{148}{2(1.64\ \mathrm{mS})(90\ \mathrm{k\Omega})}=0.5-0.5\approx0 .
$$

由于 $|V_{A5}|=|V_{A7}|$ 且 $V_{ov3}=V_{ov6}$，一阶项精确抵消。在精确匹配节点分析中保留高阶电导项后，仅剩微小残差 $\approx \frac{r_{o6}}{r_{o6}+r_{o7}}\bigl(\frac{1}{g_{m3}r_{o3}}+\frac{1}{2g_{m1}r_{o5}}\bigr)\approx +3.4\times10^{-3}$，因此 $PSRR^+$ 非常大。

### 第 5 步 — SPICE 核对

采用 $L=L_{\text{eff}}=0.72$ µm、$\lambda=0.0556\ \mathrm{V^{-1}}$ 的 level-1 模型（体效应不起作用：$M_1$、$M_2$ 衬底接其源极，其余器件的源极均接在各自衬底所在的电源轨上）。从 $v_o$ 到反相输入端（`inp`，即 $M_1$ 栅极）接 1 GΩ 电阻，并从该栅极接 1 F 电容到地，只在直流下闭合负反馈以消除失调，而在 1 Hz 的交流分析中环路断开（$\omega R_f C_f \approx 6.3\times10^9 \gg |A_v|$）。随后依次把小信号源加在 `inm`（$M_2$ 栅极，即同相输入端，测得 $+|A_v|$，对应 $A_v=v_o/(v_{g1}-v_{g2})=-|A_v|$）、$V_{DD}$ 或 $V_{SS}$ 上。$M_9$ 与 5 pF 电容略去。

```spice
* grsim-06-15 two-stage CMOS op amp
.model nm nmos level=1 kp=194u  vto=0.6  lambda=0.0556
.model pm pmos level=1 kp=64.7u vto=-0.8 lambda=0.0556
VDD vdd 0 dc 1.5  ac 0
VSS vss 0 dc -1.5 ac 0
IB  g8 vss 200u
M8 g8  g8  vdd vdd pm w=150u l=0.72u
M5 s   g8  vdd vdd pm w=150u l=0.72u
M7 out g8  vdd vdd pm w=150u l=0.72u
M1 x   inp s   s   pm w=150u l=0.72u
M2 y   inm s   s   pm w=150u l=0.72u
M3 x   x   vss vss nm w=50u  l=0.72u
M4 y   x   vss vss nm w=50u  l=0.72u
M6 out y   vss vss nm w=100u l=0.72u
Rf out inp 1G
Cf inp 0 1
Vin inm 0 dc 0 ac 1
.ac lin 1 1 1
.end
```

| 量 | 手算 | ngspice |
|---|---|---|
| $\lvert I_{D5}\rvert$, $\lvert I_{D7}\rvert$ | 200 µA，200 µA | 196 µA，206 µA |
| $\lvert I_{D1}\rvert=I_{D3}$, $I_{D6}$ | 100 µA，200 µA | 98.0 µA，206 µA |
| $\lvert A_v\rvert$ | $2.2\times10^4$ | $2.73\times10^4$ |
| 共模范围 | $-1.58$ V（低于电源轨）至 $+0.41$ V | $-1.5$ V 至约 $+0.42$ V |
| $A^+$ | $\approx 0$ | $-0.018$ |
| $A^-$ | $0.5$ | $+0.505$ |

工作点上所有晶体管都处于饱和区。由于 $M_5$（$|V_{DS5}|=0.58$ V）与 $M_7$（$|V_{DS7}|=1.50$ V）的 $|V_{DS}|$ 不同于 $M_8$（$|V_{DS8}|=0.97$ V），沟道长度调制使电流相差几个百分点。仿真增益比未舍入手算值（$2.18\times10^4$）约高 25 %，因为 level-1 方程 $I_D=\tfrac12 k'(W/L)V_{ov}^2(1+\lambda V_{DS})$ 使 $r_o=(1+\lambda V_{DS})/(\lambda I_D)$ 增大 $(1+\lambda V_{DS})$ 倍，而在给定电流 $I_D$ 下使 $g_m=\sqrt{2k'(W/L)I_D(1+\lambda V_{DS})}$ 增大 $\sqrt{1+\lambda V_{DS}}$ 倍；两级各自增幅约 $1.12$ 倍（含微小镜像电流变化），总乘积增大约 $1.25$ 倍。对于共模范围，在单位增益跟随器（$v_o$ 接 $M_1$ 栅极、在 $M_2$ 栅极扫描 $V_{IC}$）中，$M_5$ 的 $|V_{SD}|$ 在 $+0.42$ V 附近降到其 $0.17$ V 的过驱动电压（$0$ 至 $+0.45$ V 内跟随误差小于 $5\ \mu$V，下探至 $-1.35$ V 时小于 $35\ \mu$V）；低于约 $-1.38$ V 后跟随器仅受 $M_6$ 在负电源轨附近的输出摆幅限制，而 $-1.3$ V 时 $M_1$ 仍有 $|V_{SD1}|=0.40$ V（在保持 $v_o=0$ 的开环扫描中，$M_1$、$M_2$ 直到 $-1.5$ V 仍处于饱和区，$|V_{SD1}|=0.20\ \mathrm V > 0.125$ V）。电源增益方面，$A^+$ 几乎被完全抵消——微小负残差（$-0.018$）源于 $V_{DS6}=1.50$ V 大于 $V_{DS3}=0.72$ V 且 $I_{D6}=206\ \mu$A 大于 $2I_{D3}=196\ \mu$A，使 $g_{m6}=3.46$ mS 比 $2g_{m3}=3.31$ mS 大约 $4.5\%$，间接通路略微过抵消了 $+0.5$；$A^-=+0.505$ 与 $r_o$ 分压值 $0.5$ 吻合（ngspice 中节点 $y$ 以 $v_y/v_{ss}=0.99997$ 跟随 $v_{ss}$）。
