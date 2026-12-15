# 详细步骤 - R315

### 输出短路后求戴维南支路电流

电源为交流地。E 点通过 $1/g_{mP}$ 和 $C_E$ 接交流地，PMOS 栅极无小信号电流。取 $I_X$ 从输出端经 $V_X$、$R_X$ 流向 E 为正。按图中电源极性，$R_X$ 右端电压为 $V_{out}-V_X$，因此 $I_X=(V_{out}-V_X-V_E)/R_X$。输入给出 $V_X=g_{mN}r_{ON}V_{in}$。令 $V_{out}=0$，由 E 点 KCL 得
$$
I_X=(g_{mP}+sC_E)V_E,\qquad
V_E=-\frac{V_X}{1+R_X(g_{mP}+sC_E)}.
$$

<!-- diagram: diagram-01.cir -->

### 求使短路线电流为零的频率

$M_4$ 的栅压升高会使它从电源提供的电流减小，所以向输出注入的增量电流为 $-g_{mP}V_E$。戴维南支路从输出抽取 $I_X$。两个负载元件的端电压都是零。由 KCL 得

$$
I_X=(g_{mP}+sC_E)V_E=\frac{-V_X-V_E}{R_X},\qquad
I_{\rm short}=-g_{mP}V_E-I_X=-(2g_{mP}+sC_E)V_E .
$$

输入非零且短路模型非奇异时，令 $2g_{mP}+sC_E=0$，得到

$$
s_z=-\frac{2g_{mP}}{C_E}.
$$

### 校核重合相消的条件

恢复输出端，记 $k(s)=g_{mP}+sC_E$、$Y_L=1/r_{OP}+sC_L$。E 点方程为 $(1+R_Xk)V_E=V_{out}-V_X$，输出端方程为 $Y_LV_{out}+(k+g_{mP})V_E=0$。因此
$$
\frac{V_{out}}{V_X}
=\frac{k+g_{mP}}{Y_L(1+R_Xk)+k+g_{mP}}.
$$

分母在 $s_z$ 处非零时，该分子零点就是约简后传递函数的零点。若参数恰好满足 $R_Xg_{mP}=1$ 或 $Y_L(s_z)=0$，则须先约去公共因子再判断传递零点。题面未指定这种特殊参数关系。
