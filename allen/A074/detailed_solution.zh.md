# 详细步骤 - A074

$\phi_1$ 为高电平时，$C_1$ 充电到源电压。在下降沿，来自消退 n 沟道以及经栅-漏交叠电容耦合的负电荷注入 $C_1$，使其电压降低。下面先求出工作点处的阈值电压（计入体效应），确认电路处于慢速区，再分别计算所给误差表达式的两项。

### 第 1 步 — 下降沿之前的电压与阈值

$\phi_1$ 保持高电平的时间足够长，$C_1$ 完全充电；在高电平阶段结束时（下降沿到来之前），开关中没有电流，两端均处于 $V_S=2.0$ V（下文将核验 M1 可无阈值损失地充至该电压）。衬底接地，$V_{SB}=2.0$ V：

$$
V_T=V_{T0}+\gamma\Big(\sqrt{2|\phi_F|+V_{SB}}-\sqrt{2|\phi_F|}\Big)=0.7\ \mathrm V+0.4\ \mathrm{V^{1/2}}\big(\sqrt{2.7\ \mathrm V}-\sqrt{0.7\ \mathrm V}\big)=1.023\ \mathrm V .
$$

由于 $V_H - V_T = 5\ \mathrm V - 1.023\ \mathrm V = 3.977\ \mathrm V > V_S = 2.0\ \mathrm V$（等价于 $V_H > V_S + V_T = 3.023\ \mathrm V$），M1 确实可一直强导通至 $v_{out} = 2.0$ V，并在下降的栅压跨过 $V_S+V_T=3.023$ V 时关断。

### 第 2 步 — 下降沿参数与慢速区校验

$$
U=\frac{5\ \mathrm V}{10\ \mathrm{ns}}=5\times10^{8}\ \mathrm{V/s},\qquad
\beta=K'\frac WL=(110\ \mu\mathrm{A/V^2})(5)=550\ \mu\mathrm{A/V^2},
$$

$$
C_{channel}=WLC_{ox}=(5\ \mu\mathrm m)(1\ \mu\mathrm m)(24.7\times10^{-4}\ \mathrm{F/m^2})=12.35\ \mathrm{fF},\qquad C_L=C_1=30\ \mathrm{fF}.
$$

慢速区要求栅压下降的速度远慢于开关把电荷导回源端的速度。取 $V_{HT}=V_H-V_S-V_T=5-2-1.023=1.977$ V，

$$
\frac{\beta V_{HT}^2}{2C_L}=\frac{(550\ \mu\mathrm{A/V^2})(1.977\ \mathrm V)^2}{2(30\ \mathrm{fF})}=3.58\times10^{10}\ \mathrm{V/s}\gg U=5\times10^{8}\ \mathrm{V/s},
$$

因此慢速区表达式适用。

### 第 3 步 — 误差的两项

第一项是开关关断过程中到达 $C_L$ 的电荷。在慢速区，大部分沟道电荷和经交叠电容耦合的电荷流回低阻抗的源端，只有关断前很短时间内注入的部分留下：

$$
\frac{W\cdot\mathrm{CGDO}+C_{channel}/2}{C_L}\sqrt{\frac{\pi UC_L}{2\beta}}
=\frac{5\ \mathrm{fF}+6.175\ \mathrm{fF}}{30\ \mathrm{fF}}\sqrt{\frac{\pi(5\times10^{8}\ \mathrm{V/s})(30\ \mathrm{fF})}{2(550\ \mu\mathrm{A/V^2})}}
=0.3725\times0.207\ \mathrm V=0.077\ \mathrm V .
$$

第二项是开关关断后的电容馈通：栅压继续从 $V_S+V_T$ 降到 $V_L=0$，经交叠电容耦合到 $C_L$：

$$
\frac{W\cdot\mathrm{CGDO}}{C_L}(V_S+V_T-V_L)=\frac{5\ \mathrm{fF}}{30\ \mathrm{fF}}(2\ \mathrm V+1.023\ \mathrm V-0)=0.504\ \mathrm V .
$$

### 第 4 步 — $t_1$ 时刻的输出电压

$$
V_{error}=0.077\ \mathrm V+0.504\ \mathrm V=0.581\ \mathrm V,\qquad
v_{out}(t_1)=V_S-V_{error}=2.0\ \mathrm V-0.581\ \mathrm V=1.419\ \mathrm V\approx 1.42\ \mathrm V .
$$

误差使 $v_{out}$ 低于 $V_S$，因为栅压下降时，消退的 n 沟道会将电子（负电荷）释放到 $C_1$ 上，同时下降的栅压经栅-漏交叠电容向 $C_1$ 耦合额外的负电荷（等效于从 $C_1$ 上极板抽走正电荷）。误差主要由交叠电容馈通主导，因为 $5\ \mathrm{fF}$ 的交叠电容达到了 $30\ \mathrm{fF}$ 保持电容的六分之一；若忽略体效应（$V_T=0.7$ V），则会低估关断栅压 $V_S + V_T$，从而低估误差并得到 $v_{out}(t_1) \approx 1.47$ V。此外，题给教材公式采用了常规的 $W\cdot\mathrm{CGDO}\ll C_L$ 近似（以 $W\cdot\mathrm{CGDO}/C_L$ 代替电容分压比 $W\cdot\mathrm{CGDO}/(C_L+W\cdot\mathrm{CGDO})$）；由于本题中 $W\cdot\mathrm{CGDO} = C_1/6$，若对关断后的馈通改用精确电容分压，第二项会从 $0.504$ V 降至 $0.432$ V（对应 $v_{out} \approx 1.49$ V）。
