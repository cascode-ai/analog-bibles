# 详细步骤 - R247

### 1. 由基准支路求 X

二极管连接的 $M_2$ 源极和衬底均接地。当 $0\le V_{DD}\le V_{TH0}=0.7\ \mathrm V$ 时，两管截止，$V_X=V_Y=V_{DD}$。当 $V_{DD}>V_{TH0}$ 时，$M_2$ 饱和，$I_2=\beta(V_X-V_{TH0})^2/2$。代入 $V_{DD}=V_X+R_1I_2$，得到关于过驱动 $V_X-V_{TH0}$ 的二次方程。取正根得下列 $V_X$ 表达式。

### 2. 求有源极负反馈的支路电流

先按 $M_1$ 饱和求解。其栅极电压等于源极电压、阈值及过驱动电压之和。该关系的右端随 $I_1$ 严格增大。$I_1=0$ 时右端为 $V_{TH0}$，$I_1=I_2$ 时，源衬电压 $V_{SB1}$ 和体效应带来的阈值增量都会抬高所需栅压，使右端高于 $V_X$。因此唯一解满足 $0<I_1<I_2$。


$$
V_{SB1}=R_2I_1,\qquad
V_{TH1}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB1}}-\sqrt{2|\phi_F|}\right).
$$

$$
V_X=V_{TH0}+\frac{\sqrt{1+2\beta R_1(V_{DD}-V_{TH0})}-1}{\beta R_1},
\qquad V_{DD}>V_{TH0}=0.7\ \mathrm V .
$$
$$
V_X=V_{SB1}+V_{TH1}+\sqrt{2I_1/\beta},\qquad V_Y=V_{DD}-R_1I_1.
$$

右侧 $R_1$ 的压降较小，故 $V_Y>V_X$。由于 $V_{TH1}\ge V_{TH0}>0$，
$$
V_Y>V_X>V_X-V_{TH1}
\quad\Longrightarrow\quad
V_{DS1}=V_Y-V_{SB1}>V_X-V_{SB1}-V_{TH1}=V_{OV1}.
$$
消去共同的 $V_{SB1}$ 后，饱和判据就是 $V_Y\ge V_X-V_{TH1}$。因此 $M_1$ 在整个导通扫程内保持饱和。

### 3. 斜率与算例

体效应给出 $\frac{dV_{TH1}}{dV_{SB1}}=
\frac{\gamma}{2\sqrt{2|\phi_F|+V_{SB1}}}>0$。用 $I_1<I_2$ 比较两个支路的微分关系，再由 $V_{DD}=V_X+R_1I_2$ 求基准斜率，由 $V_Y=V_{DD}-R_1I_1$ 对 $I_1(V_X(V_{DD}))$ 应用链式法则。
$$
\frac{dV_X}{dI_1}=\frac{1}{\sqrt{2\beta I_1}}+
R_2\left(1+\frac{dV_{TH1}}{dV_{SB1}}\right)
>\frac{1}{\sqrt{2\beta I_2}}=\frac{1}{g_{m2}} .
$$
$$
\frac{dV_X}{dV_{DD}}=\frac{1}{1+R_1g_{m2}},\qquad
\frac{dV_Y}{dV_{DD}}=1-R_1\frac{dI_1}{dV_X}\frac{dV_X}{dV_{DD}}.
$$
$$
1>\frac{dV_Y}{dV_{DD}}>1-R_1g_{m2}\frac{dV_X}{dV_{DD}}
=\frac{1}{1+R_1g_{m2}}=\frac{dV_X}{dV_{DD}}.
$$
上界来自 $dI_1/dV_X>0$；下界来自 $dI_1/dV_X<g_{m2}$。两管趋于导通边界时，$g_{m2}\to0$，两条曲线的斜率均趋于 1。

取 $\beta=2.68\ \mathrm{mA/V^2}$、$R_1=5\ \mathrm{k}\Omega$、$R_2=1\ \mathrm{k}\Omega$，电源为 2 V 时两节点约为 1.072 V 和 1.546 V，为 3 V 时分别达到 1.216 V 和 2.256 V。

![两节点电压的电源扫描](/q/R247/solution-voltage-sweep.zh.svg)
