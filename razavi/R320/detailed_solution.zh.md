# R320 详细解答

### 1. 求低频增益

<!-- diagram: diagram-01.cir -->

源极 S 通过 $R_S$ 接地，漏极 D 通过 $R_D$ 接交流接地的电源。$C_{GS}$ 接在栅极和 S 之间，$C_{GD}$ 接在栅极和 D 之间。先将电容开路求低频增益。主估算忽略体效应和沟道长度调制。饱和区小信号电流为 $i_d=g_m(v_{in}-v_S)$，且 $v_S=i_dR_S$、$v_D=-i_dR_D$。代入 $v_S$ 得

$$
\frac{i_d}{v_{in}}=\frac{g_m}{1+g_mR_S},\qquad
A_S=\frac{v_S}{v_{in}}=\frac{g_mR_S}{1+g_mR_S},\qquad
A_D=\frac{v_D}{v_{in}}=-\frac{g_mR_D}{1+g_mR_S}.
$$

### 2. 求栅端电流

栅端流入的电流为

$$
i_{in}=sC_{GS}(v_{in}-v_S)+sC_{GD}(v_{in}-v_D).
$$

每项均已含 $s$，计算频率的一阶项时使用 $s=0$ 的增益。输入导纳中 $s$ 的系数为 $C_{in}=C_{GS}(1-A_S)+C_{GD}(1-A_D)$。代入得到

$$
C_{in}\simeq
\frac{C_{GS}}{1+g_mR_S}
+C_{GD}\!\left(1+\frac{g_mR_D}{1+g_mR_S}\right).
$$

正的 $A_S$ 使 $C_{GS}$ 两端电压减小。负的 $A_D$ 使 $C_{GD}$ 两端电压增大，而源极负反馈使倍增程度减弱。例如当 $g_mR_S=2$、$g_mR_D=10$ 时，$C_{in}\simeq C_{GS}/3+(1+10/3)C_{GD}$。令 $R_S=0$，结果化为 $C_{GS}+(1+g_mR_D)C_{GD}$。

### 3. 估算的适用范围

若需计入有限 $r_O$ 及衬底接地时的体效应，则用 $i_d=g_mv_{in}-(g_m+g_{mb})v_S+(v_D-v_S)/r_O$。代入相同的电阻电压关系，得到

$$
\frac{i_d}{v_{in}}=\frac{g_m}{1+(g_m+g_{mb})R_S+(R_D+R_S)/r_O},\qquad
A_S=R_S\,\frac{i_d}{v_{in}},\qquad A_D=-R_D\,\frac{i_d}{v_{in}}.
$$

再把这两个增益代入同一输入电流式。此法给出输入导纳在直流附近的一阶系数。当各节点增益随频率明显变化时，用单个与频率无关的输入电容只是一种近似。
