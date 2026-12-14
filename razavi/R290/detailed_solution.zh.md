# 详细步骤 - R290

### 输出上限及 PMOS 尺寸

PMOS 源极、衬底接 $V_{DD}=3\ \mathrm V$，漏极接输出。NMOS 源极和衬底接地，漏极接同一输出，两器件的直流电流相等。先采用忽略沟道长度调制的长沟道饱和平方律确定尺寸。

PMOS 饱和要求 $V_{DD}-V_{out}=V_{SD}\ge V_{ov,P}$，其中 $V_{ov,P}=V_{SG}-|V_{TP}|$。在上限处，$V_{ov,P}=3.0\ \mathrm V-2.6\ \mathrm V=0.40\ \mathrm V$。相应的栅极偏置为 $V_{DD}-|V_{TP}|-V_{ov,P}=3.0-0.8-0.4=1.8\ \mathrm V$。

取 $\epsilon_{ox}\simeq3.9\epsilon_0$，由题给参数得 $C_{ox}=\epsilon_{ox}/t_{ox}\simeq3.84\ \mathrm{fF/\mu m^2}$、$\mu_pC_{ox}\simeq38.4\ \mathrm{\mu A/V^2}$、$\mu_nC_{ox}\simeq134\ \mathrm{\mu A/V^2}$。由 $I_D=\tfrac12\mu_pC_{ox}(W/L)_P V_{ov,P}^2$ 解得

$$
(W/L)_P=\frac{2(1\ \mathrm{mA})}{(38.4\ \mathrm{\mu A/V^2})(0.40\ \mathrm V)^2}\simeq326 .
$$

若选用 $L_P=0.5\ \mu\mathrm m$，则 $W_P\simeq163\ \mu\mathrm m$。

### 输出下限及峰峰值摆幅

在同一模型中，保持饱和的 PMOS 提供恒定电流，NMOS 的过驱动电压由这一电流确定。下限处 $V_{DS1}=V_{ov,1}$，且源极接地，故

$$
V_{out,\min}=V_{ov,1}
=\sqrt{\frac{2I_D}{\mu_n C_{ox}(W/L)_1}}
=\sqrt{\frac{2(1\ \mathrm{mA})}{(134\ \mathrm{\mu A/V^2})(100)}}
\simeq0.386\ \mathrm V .
$$

可用摆幅为 $V_{out,\max}-V_{out,\min}=2.6-0.386\simeq2.21\ \mathrm{V_{pp}}$。在此范围内两器件均满足饱和条件。若希望对称利用整个范围，中点约为 1.49 V。

### 计入沟道长度调制时的尺寸

固定过驱动下，PMOS 电流乘上 $1+\lambda_P V_{SD}$。因此要在指定 1 mA 的输出电平处计算这个因子，再用平方律宽长比除以它。例如，若规定上限处流过 1 mA，则 $V_{SD}=0.40\ \mathrm V$，宽长比约为 $326/1.08\simeq302$。若 1 mA 是指静态输出为 1.5 V 的偏置点，$V_{SD}=1.5\ \mathrm V$，宽长比约为 $326/1.30\simeq251$。这时电流会随摆幅变化。令 $V_Q$ 为规定 1 mA 时的输出电压。在 NMOS 饱和边界处，$V_{ov,1}=V_{out,\min}=v$，两管饱和电流应相等：

$$
\tfrac12\mu_nC_{ox}(W/L)_1v^2(1+\lambda_n v)
=I_D\,\frac{1+\lambda_P(V_{DD}-v)}{1+\lambda_P(V_{DD}-V_Q)} .
$$

令 $k_n=\tfrac12\mu_nC_{ox}(W/L)_1\simeq6.72\ \mathrm{mA/V^2}$、$D_Q=1+\lambda_P(V_{DD}-V_Q)$。代入 $I_D=1\ \mathrm{mA}$、$\lambda_n=0.1\ \mathrm{V^{-1}}$、$\lambda_P=0.2\ \mathrm{V^{-1}}$、$V_{DD}=3\ \mathrm V$ 并两边同除以 $k_n$，化为三次方程

$$
0.1v^3+v^2+\frac{0.2\,I_D}{k_n D_Q}\,v-\frac{1.6\,I_D}{k_n D_Q}=0.
$$

取 $V_Q=1.5\ \mathrm V$（$D_Q=1.30$）时方程为 $0.1v^3+v^2+0.0229v-0.1833=0$，从 $v_0=0.386\ \mathrm V$ 出发数值迭代解得 $v\simeq0.409\ \mathrm V$，摆幅为 $2.6-0.409\simeq2.19\ \mathrm{V_{pp}}$。取 $V_Q=2.6\ \mathrm V$（$D_Q=1.08$）时方程为 $0.1v^3+v^2+0.0276v-0.2206=0$，解得 $v\simeq0.447\ \mathrm V$，摆幅约 $2.15\ \mathrm{V_{pp}}$。
