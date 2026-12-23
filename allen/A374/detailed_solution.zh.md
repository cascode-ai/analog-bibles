# 详细步骤 - A374

输出电平由输出级的大信号工作决定：求 $V_{OH}$ 时 p 沟道管 M6 被强烈导通（栅极处于最低值），在提供由 M7 吸收的固定偏置电流的同时处于线性区；求 $V_{OL}$ 时 M6 截止。增益、分辨率和极点由未补偿两级放大器在线性过渡区附近的小信号模型得到，其两个高阻节点各自与自身对地电容形成一个独立的实极点。

### 第 1 步 — $V_{OH}$

$V_{G6}(\min)=0$ V 时，M6 的 $V_{SG6}=V_{DD}-V_{G6}=2.5$ V，过驱动电压 $V_{SG6}-|V_{TP}|=2.5-0.7=1.8$ V，$\beta_6=K'_P(W/L)_6=(50\ \mu\mathrm{A/V^2})(38)=1900\ \mu\mathrm{A/V^2}$。先判断其工作区：若 M6 处于饱和区，其可提供的饱和电流为

$$
I_{D6,\mathrm{sat}}=\frac{1}{2}\beta_6(V_{SG6}-|V_{TP}|)^2=\frac{1}{2}(1900\ \mu\mathrm{A/V^2})(1.8\ \mathrm V)^2=3078\ \mu\mathrm A \gg I_7=234\ \mu\mathrm A,
$$

其中 $I_7=234\ \mu$A 由图 1 直接给出（与电流镜比例 $(35/4.5)\times 30\ \mu\mathrm{A}=233.3\ \mu$A 一致）。由于 M6 在 $V_{SG6}=2.5$ V 下只需提供 $I_7=234\ \mu$A，输出电压 $v_{\mathrm{out}}$ 升高到接近 $V_{DD}$，M6 必然处于线性区（$V_{SD6}<V_{SG6}-|V_{TP}|$）：

$$
I_7=\beta_6\Bigl[(V_{SG6}-|V_{TP}|)V_{SD6}-\frac{V_{SD6}^2}2\Bigr].
$$

取满足线性区条件（$0<V_{SD6}<V_{SG6}-|V_{TP}|=1.8$ V；另一根 $3.53$ V 超出线性区范围）的较小根：

$$
V_{SD6}=(V_{SG6}-|V_{TP}|)\Bigl[1-\sqrt{1-\frac{2I_7}{\beta_6(V_{SG6}-|V_{TP}|)^2}}\Bigr]
=(1.8\ \mathrm V)\bigl[1-\sqrt{1-0.0760}\bigr]=0.070\ \mathrm V,
$$
$$
V_{OH}=V_{DD}-V_{SD6}=2.5-0.070=2.43\ \mathrm V .
$$

一致性校核：$V_{SD6}=0.070\ \mathrm{V}<1.8\ \mathrm{V}$ 确认 M6 深处线性区；同时 M7 的过驱动电压 $V_{GS7}-V_{TN}=V_{GS8}-V_{TN}=\sqrt{2(30\ \mu\mathrm{A})/[110\ \mu\mathrm{A/V^2}\cdot 4.5]}=0.35\ \mathrm{V}$，而 $V_{DS7}=V_{OH}-V_{SS}=4.93\ \mathrm{V}\gg 0.35\ \mathrm{V}$，确认 M7 稳定处于饱和区。

### 第 2 步 — $V_{OL}$

第一级输出 $v_{o1}$ 上升至接近 $V_{DD}$ 时，$V_{SG6}<|V_{TP}|$，M6 截止。由于输出端仅接电容 $C_{II}$、无直流负载电流，仍处于偏置导通状态的 M7（$V_{GS7}\approx 1.05\ \mathrm{V}>V_{TN}$）将输出一直拉到 $V_{SS}$（随着 $V_{DS7}\to 0$，M7 进入线性区，电流降为零）：

$$
V_{OL}=V_{SS}=-2.5\ \mathrm V .
$$

### 第 3 步 — 直流增益

在线性过渡区，信号通路中各晶体管均工作在饱和区。由图 1，尾电流 $I_5=30\ \mu$A 在平衡点均分为 $I_{D1}=I_{D2}=I_{D3}=I_{D4}=15\ \mu$A，输出级偏置电流为 $I_{D6}=I_{D7}=I_7=234\ \mu$A。采用标准手算小信号公式 $g_m=\sqrt{2K'(W/L)I_D}$ 和 $g_{ds}=\lambda I_D$：

$$
g_{m1}=\sqrt{2(110\ \mu\mathrm{A/V^2})(3)(15\ \mu\mathrm A)}=99.5\ \mu\mathrm S,\qquad
g_{ds2}+g_{ds4}=(15\ \mu\mathrm A)(0.04+0.05)\ \mathrm{V^{-1}}=1.35\ \mu\mathrm S,
$$
$$
g_{m6}=\sqrt{2(50\ \mu\mathrm{A/V^2})(38)(234\ \mu\mathrm A)}=943\ \mu\mathrm S,\qquad
g_{ds6}+g_{ds7}=(234\ \mu\mathrm A)(0.05+0.04)\ \mathrm{V^{-1}}=21.06\ \mu\mathrm S .
$$

当 $v_{G1}$ 接地、输入为 $v_{in}=v_{G2}$ 时，差动转单端第一级为反相放大，增益 $A_{v1}=v_{o1}/v_{in}=-g_{m1}/(g_{ds2}+g_{ds4})=-73.70$ V/V；共源第二级同样反相，增益 $A_{v2}=v_{\mathrm{out}}/v_{o1}=-g_{m6}/(g_{ds6}+g_{ds7})=-44.78$ V/V。因此总直流增益为正：

$$
A_v(0)=A_{v1}A_{v2}=\left(-\frac{g_{m1}}{g_{ds2}+g_{ds4}}\right)\left(-\frac{g_{m6}}{g_{ds6}+g_{ds7}}\right)=(-73.70)(-44.78)\approx 3300\ \mathrm{V/V}.
$$

### 第 4 步 — 输入分辨率

采用未舍入中间值（$V_{OH}=2.430\ \mathrm{V}$，$A_v(0)=3300.1\ \mathrm{V/V}$）：

$$
V_{in}(\min)=\frac{V_{OH}-V_{OL}}{A_v(0)}=\frac{2.43\ \mathrm V-(-2.5\ \mathrm V)}{3300}=1.49\ \mathrm{mV}\approx 1.5\ \mathrm{mV}.
$$

### 第 5 步 — 极点

没有跨接在 $v_{o1}$ 与 $v_{\mathrm{out}}$ 之间的补偿电容（且题给模型未计入本征交叠电容）时，每个高阻节点各自形成一个独立的左半平面实极点，由该节点的总输出电导与对地电容决定：

$$
p_1=-\frac{g_{ds2}+g_{ds4}}{C_I}=-\frac{1.35\ \mu\mathrm S}{0.2\ \mathrm{pF}}=-6.75\times10^6\ \mathrm{rad/s}\quad(f_{p1}=1.07\ \mathrm{MHz}),
$$
$$
p_2=-\frac{g_{ds6}+g_{ds7}}{C_{II}}=-\frac{21.06\ \mu\mathrm S}{5\ \mathrm{pF}}=-4.21\times10^6\ \mathrm{rad/s}\quad(f_{p2}=0.67\ \mathrm{MHz}).
$$

注意此处 $|p_2|<|p_1|$，输出节点的极点频率略低，且两个极点相距较近（这对开环工作、不引入负反馈的比较器是可以接受的）。

| 物理量 | 数值 |
|---|---|
| $V_{OH}$ | 2.43 V |
| $V_{OL}$ | −2.5 V |
| $A_v(0)$ | ≈ 3300 V/V |
| $V_{in}(\min)$ | ≈ 1.49 mV（≈ 1.5 mV） |
| $p_1$ | $-6.75\times10^6$ rad/s（1.07 MHz） |
| $p_2$ | $-4.21\times10^6$ rad/s（0.67 MHz） |
