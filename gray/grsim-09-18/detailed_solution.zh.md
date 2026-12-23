# 详细步骤 - grsim-09-18

在单极点两级运放中，单位增益频率为 $\omega_u=G_{m1}/C$，压摆率为 $\mathrm{SR}=I_{EE}/C$，因此 $\mathrm{SR}=\omega_u\,(I_{EE}/G_{m1})$。发射极负反馈（emitter degeneration）在保持尾电流 $I_{EE}$ 不变的前提下降低输入级跨导 $G_{m1}$；若要保持 $\omega_u$ 不变，就必须按相同比例减小补偿电容 $C$，压摆率随之提高相同倍数。下面保留未舍入中间值计算负反馈后的跨导、新补偿电容与新压摆率，并用 ngspice 检验 $f_u$ 和大阶跃压摆率。

### 第 1 步 — 原设计

忽略基极电流时，每个 $pnp$ 输入管流过 $|I_{C1}|=|I_{C2}|=I_{EE}/2=10\ \mu\mathrm{A}$，因此

$$
g_{m1}=\frac{|I_{C1}|}{V_T}=\frac{10\ \mu\mathrm{A}}{26\ \mathrm{mV}}=0.3846\ \mathrm{mA/V}\approx 0.385\ \mathrm{mA/V}.
$$

在 $Q_3$–$Q_4$ 电流镜负载下，差分对两侧的交流电流在节点 $X$（$Q_5$ 基极）相加，第一级跨导为 $G_{m1}=g_{m1}$。反相第二级（$Q_5$ 射极跟随器与 $Q_6$ 共射级）跨接 $C=10\ \mathrm{pF}$ 密勒补偿电容，故

$$
\omega_u=\frac{g_{m1}}{C}=\frac{0.3846\ \mathrm{mA/V}}{10\ \mathrm{pF}}=3.846\times10^{7}\ \mathrm{rad/s}\approx 3.85\times10^{7}\ \mathrm{rad/s}\quad(f_u=6.12\ \mathrm{MHz}\approx 6.1\ \mathrm{MHz}),
$$

$$
\mathrm{SR}=\frac{I_{EE}}{C}=\frac{20\ \mu\mathrm{A}}{10\ \mathrm{pF}}=2\ \mathrm{V/\mu s}.
$$

### 第 2 步 — 加入 10 kΩ 发射极电阻后的跨导

在两个发射极中各串入匹配的 $R_E=10\ \mathrm{k\Omega}$ 电阻，只会将公共发射极节点电位抬高 $I_{EE}R_E/2=0.1\ \mathrm{V}$，不会改变静态偏置电流和电流镜平衡。对差分信号 $v_{id}$，公共发射极节点为交流地，$R_E$ 与本征发射极电阻 $1/g_{m1}$ 串联（忽略基极电流），每一半的交流集电极电流为 $i_c=(v_{id}/2)/(1/g_{m1}+R_E)$：

$$
1+g_{m1}R_E=1+\frac{10\ \mu\mathrm{A}}{26\ \mathrm{mV}}(10\ \mathrm{k\Omega})=1+\frac{50}{13}=\frac{63}{13}=4.846\approx 4.85,
$$

$$
G_{m1}'=\frac{g_{m1}}{1+g_{m1}R_E}=\frac{0.3846\ \mathrm{mA/V}}{4.846}=0.07937\ \mathrm{mA/V}\approx 0.0794\ \mathrm{mA/V}.
$$

### 第 3 步 — 新电容与压摆率

为保持相同的单位增益频率 $\omega_u$，补偿电容必须与第一级跨导按相同比例缩小：

$$
C'=\frac{G_{m1}'}{\omega_u}=\frac{C}{1+g_{m1}R_E}=\frac{10\ \mathrm{pF}}{63/13}=2.0635\ \mathrm{pF}\approx 2.06\ \mathrm{pF}.
$$

可用于对 $C'$ 充放电的最大电流仍为整个尾电流 $I_{EE}=20\ \mu\mathrm{A}$（远小于第二级 $Q_6$ 的 $300\ \mu\mathrm{A}$ 电流裕量），因为无论是否加入 $R_E$，大差分输入都会把尾电流全部切换到一侧：

$$
\mathrm{SR}'=\frac{I_{EE}}{C'}=\frac{20\ \mu\mathrm{A}}{2.0635\ \mathrm{pF}}=9.69\ \mathrm{V/\mu s}\approx 9.7\ \mathrm{V/\mu s},
$$

提高了 $1+g_{m1}R_E=4.846\approx 4.85$ 倍。输入级的线性范围也随之变宽：差分对现在需要约 $\pm(I_{EE}R_E+4V_T)\approx\pm 0.3\ \mathrm{V}$ 才能完全切换（原电路约为 $\pm 4V_T$），因为全部尾电流必须在一侧发射极电阻上产生 $I_{EE}R_E=0.2\ \mathrm{V}$ 的压降。等价地，压摆与线性建立的边界 $\mathrm{SR}'/\omega_u=I_{EE}/G_{m1}'=2V_T+I_{EE}R_E$ 从 $52\ \mathrm{mV}$ 增大到 $0.252\ \mathrm{V}$。

### 第 4 步 — SPICE 检验

极性确认：抬高 $Q_1$ 基极会减小 $|I_{C1}|$ 与 $I_{C4}$、增大 $|I_{C2}|$，使流入节点 $X$ 的净电流为正，进而抬高 $Q_5$ 发射极电位并驱动 $Q_6$ 将 $V_o$ 拉低。因此尽管 [图 1] 标有 $+$ 与 $-$，相对 $V_o$ 而言 $Q_1$ 基极才是反相输入端，$Q_2$ 基极为同相输入端。

下面的瞬态跟随器网表在 $Q_1$ 和 $Q_2$ 发射极加入 $10\ \mathrm{k\Omega}$ 电阻、取 $C'=2.0635\ \mathrm{pF}$，通过 `Vfb` 将 $V_o$ 接回 $Q_1$ 基极，并在 $Q_2$ 基极施加 $-5\ \mathrm{V}$ 到 $+5\ \mathrm{V}$ 的阶跃（将 `pulse(-5 5 ...)` 反转为 `pulse(5 -5 ...)` 即可测得下降压摆率）。仿真温度设为 $28.57^\circ\mathrm{C}$ 以对应 $V_T=26.0\ \mathrm{mV}$。测量相同直流工作点下的开环交流响应 $v(o)$ 时，将 `Vfb` 替换为 $1\ \mathrm{GH}$ 直流反馈电感（`Lfb o b1 1G`），用 $1\ \mathrm{F}$ 电容把 `b1` 交流接地（`Cac b1 0 1`），并在 `b2` 施加 `Vin b2 0 dc 0 ac 1`，在远高于 $\sim 7\ \mathrm{mHz}$ 的 $LC$ 谐振频率处扫频即可得到开环特性。

```spice
* grsim-09-18 op amp with emitter degeneration
.options temp=28.57 tnom=28.57
.param CC=2.0635p
.model qn npn is=1e-15 bf=100 vaf=130
.model qp pnp is=1e-15 bf=100 vaf=130
VCC vcc 0 15
VEE vee 0 -15
IEE vcc e 20u
RE1 e e1 10k
RE2 e e2 10k
Q1 c1 b1 e1 qp
Q2 x b2 e2 qp
Q3 c1 c1 vee qn
Q4 x c1 vee qn
Q5 vcc x e5 qn
R5 e5 vee 50k
Q6 o e5 vee qn
I6 vcc o 300u
CC x o {CC}
Vfb b1 o 0
Vin b2 0 pulse(-5 5 0 1n 1n 100u 200u)
.tran 2n 20u 0 2n
.end
```

| 配置 | $f_u$（ngspice） | 上升 / 下降压摆率（ngspice） |
|---|---|---|
| 原电路（$R_E=0$，$C=10\ \mathrm{pF}$） | $6.02\ \mathrm{MHz}$ | $1.97\ /\ 1.97\ \mathrm{V/\mu s}$ |
| $R_E=10\ \mathrm{k\Omega}$，$C=10\ \mathrm{pF}$ | $1.24\ \mathrm{MHz}$ | $1.97\ /\ 1.97\ \mathrm{V/\mu s}$ |
| $R_E=10\ \mathrm{k\Omega}$，$C'=2.0635\ \mathrm{pF}$ | $6.02\ \mathrm{MHz}$ | $9.53\ /\ 9.53\ \mathrm{V/\mu s}$ |

![−5 V 到 +5 V 阶跃下跟随器输出随时间的变化：原设计（虚线，斜坡约 5 µs）与采用 2.06 pF 的负反馈设计（实线，斜坡约 1 µs）](/q/grsim-09-18/solution-step.zh.svg)

表中三行逐一证实了上述分析：

- 仅加入发射极负反馈（第二行）使 $f_u$ 降低 $4.85$ 倍（$6.02 \to 1.24\ \mathrm{MHz}$），压摆率保持 $1.97\ \mathrm{V/\mu s}$ 不变。
- 将补偿电容减小到 $C'=2.0635\ \mathrm{pF}$（$\approx 2.06\ \mathrm{pF}$）后，$f_u$ 恢复到 $6.02\ \mathrm{MHz}$（相位 $-90.5^\circ$，相比原电路的 $-92.2^\circ$ 滞后更小，因为右半平面零点随 $C'$ 缩小提高了 $4.85$ 倍），双向压摆率均提升至 $9.53\ \mathrm{V/\mu s}$（$9.528\ /\ 9.535\ \mathrm{V/\mu s}$），为原来 $1.97\ \mathrm{V/\mu s}$ 的 $4.85$ 倍，与手算值 $9.69\ \mathrm{V/\mu s}$ 仅相差约 $1.6\%$。两列结果略低于手算值源于有限 $\beta$（$Q_1$–$Q_2$ 基极电流、$Q_3$–$Q_4$ 电流镜误差约 $2/\beta$ 以及 $Q_5$ 基极电流），并被 $Q_4$ 的厄利效应调制部分抵消。
- 在单位增益跟随器中，输出现在于 $1.11\ \mu\mathrm{s}$ 时进入 $+5\ \mathrm{V}$ 的 $10\ \mathrm{mV}$ 以内，而原电路需要 $5.11\ \mu\mathrm{s}$。斜坡之后的线性建立过程时间常数保持不变，仍为 $\tau = 1/\omega_u \approx 26\ \mathrm{ns}$。
