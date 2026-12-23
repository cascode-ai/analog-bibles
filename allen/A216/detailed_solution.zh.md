# 详细步骤 - A216

在给定偏置下计算 M1、M2 的小信号参数，其中包括 M1 的体跨导（body transconductance）——其源极比衬底高 5 V——然后在输出节点列 KCL，求小信号电压增益和输出电阻。

### 第 1 步 — 偏置与工作区

$v_{OUT}=0$ V，两管直流电流均为 $I_D=200\ \mu\mathrm A$：

- M1：$V_{DS1}=5-0=5$ V，$V_{SB1}=0-(-5)=5$ V。
- M2：$V_{DS2}=0-(-5)=5$ V，$V_{SB2}=0$ V；其栅极接固定偏置、源极接 −5 V（均交流接地），故小信号下 $v_{gs2}=v_{bs2}=0$，M2 等效为仅有 $g_{ds2}$ 的电流沉。

两管的漏源电压（5 V）均远大于过驱动电压（$V_{OV}\approx 0.60$ V，见第 2 步），故均工作在饱和区。（计入体效应后 $V_{T1}=V_{T0}+\gamma(\sqrt{2|\phi_F|+V_{SB1}}-\sqrt{2|\phi_F|})\approx 1.32$ V，M1 所需直流栅极偏置 $V_{G1}=V_{T1}+V_{OV1}\approx 1.92$ V，远在 $\pm 5$ V 电源轨以内。）

### 第 2 步 — 小信号参数

采用常规一阶平方律公式计算跨导、体跨导和输出电导：

$$
g_{m1}=\sqrt{2K'_N\frac{W}{L}I_D}=\sqrt{2(110\ \mu\mathrm{A/V^2})(10)(200\ \mu\mathrm A)}\approx 663.3\ \mu\mathrm S,
$$

$$
g_{mbs1}=\frac{\gamma\,g_{m1}}{2\sqrt{2|\phi_F|+V_{SB1}}}=\frac{(0.4\ \mathrm{V^{1/2}})(663.3\ \mu\mathrm S)}{2\sqrt{0.7\ \mathrm V+5\ \mathrm V}}\approx 55.6\ \mu\mathrm S,
$$

$$
g_{ds1}=g_{ds2}=\lambda I_D=(0.04\ \mathrm{V^{-1}})(200\ \mu\mathrm A)=8.0\ \mu\mathrm S .
$$

相应的过驱动电压为 $V_{OV1}=2I_D/g_{m1}\approx 0.603$ V（后续计算使用未舍入值 $g_{m1}=663.32\ \mu\mathrm S$、$g_{mbs1}=55.57\ \mu\mathrm S$）。

### 第 3 步 — 电压增益

在 M1 的小信号模型中，栅极为 $v_{in}$，源极为 $v_{out}$，漏极（+5 V）和衬底（−5 V）交流接地，故 $v_{gs1}=v_{in}-v_{out}$，$v_{bs1}=-v_{out}$，$v_{ds1}=-v_{out}$。在空载输出节点列 KCL（由 M1 流入的电流等于经 M2 流出的电流）：

$$
g_{m1}(v_{in}-v_{out})-g_{mbs1}v_{out}-g_{ds1}v_{out}-g_{ds2}v_{out}=0 ,
$$

$$
\frac{v_{out}}{v_{in}}=\frac{g_{m1}}{g_{m1}+g_{mbs1}+g_{ds1}+g_{ds2}}
=\frac{663.3}{663.3+55.6+8.0+8.0}=\frac{663.3}{734.9}\approx 0.903\ \mathrm{V/V}.
$$

体效应是主要的增益损失：若无 $g_{mbs1}$，增益将为 $663.3/(663.3+16.0)\approx 0.976$ V/V。

### 第 4 步 — 输出电阻

令 $v_{in}=0$，在输出端施加测试电压 $v_t$，则 $v_{gs1}=v_{bs1}=v_{ds1}=-v_t$，$v_{ds2}=v_t$。同样四个电导承载流入输出节点的测试电流，$i_t=(g_{m1}+g_{mbs1}+g_{ds1}+g_{ds2})v_t$：

$$
R_{out}=\frac{v_t}{i_t}=\frac{1}{g_{m1}+g_{mbs1}+g_{ds1}+g_{ds2}}=\frac{1}{734.9\ \mu\mathrm S}\approx 1.36\ \mathrm{k\Omega}.
$$

若偏置方程改为保留沟道长度调制因子 $(1+\lambda V_{DS})$，取 $V_{DS1}=V_{DS2}=5$ V（$1+\lambda V_{DS}=1.20$），则

$$
V_{OV1}=\sqrt{\frac{2I_D}{K'_N(W/L)(1+\lambda V_{DS1})}}\approx 0.550\ \mathrm V,\qquad
g_{m1}=\frac{2I_D}{V_{OV1}}\approx 726.6\ \mu\mathrm S,\qquad
g_{mbs1}\approx 60.9\ \mu\mathrm S.
$$

若仍取 $g_{ds}=\lambda I_D=8.0\ \mu\mathrm S$，得 $A_v\approx 0.904$ V/V、$R_{out}\approx 1.24$ kΩ；若采用精确的一级模型导数 $g_{ds}=\lambda I_D/(1+\lambda V_{DS})\approx 6.67\ \mu\mathrm S$，则得 $A_v\approx 0.907$ V/V、$R_{out}\approx 1.25$ kΩ。不同口径的一阶模型均自洽，结论均为 $A_v\approx 0.90$–$0.91$ V/V、$R_{out}\approx 1.24$–$1.36$ kΩ。
