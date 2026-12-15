# 详细步骤 - R304

### 建立两管电流模型

NMOS 的源极接地，PMOS 的源极接电源，二者均为交流地。两管栅极都接 A，漏极同接输出。$V_A$ 升高时，NMOS 抽取更多电流，PMOS 提供更少电流，二者都表现为输出流出电流增大。因此总增量电流为 $g_mV_A$，其中 $g_m=g_{m1}+g_{m2}$。题设 $\lambda=\gamma=0$，无输出电导和体跨导，只保留 $C_1$ 与 $C_2$。

<!-- diagram: diagram-01.cir -->

### 联立两个节点的电流方程

栅极支路不取小信号电流。因此经 $C_1$ 流入 A 的电流全部经 $C_2$ 流入输出，等于两管抽取的电流：

$$
sC_1(V_{in}-V_A)=sC_2(V_A-V_{out})=g_mV_A .
$$

首尾两项给出 $V_A/V_{in}=sC_1/(sC_1+g_m)$。由中间项得 $V_{out}=V_A[1-g_m/(sC_2)]$，相乘得

$$
H(s)=\frac{V_{out}}{V_{in}}=
\frac{C_1}{C_2}\,\frac{sC_2-g_m}{sC_1+g_m},\qquad g_m=g_{m1}+g_{m2}.
$$

极点为 $-g_m/C_1$，零点为 $+g_m/C_2$，位于右半平面。

### 求两个频率极限

令 $s=j\omega$。非零频率趋低时，$V_A/V_{in}\to0$，两电容的等电流关系化为 $sC_1V_{in}\simeq-sC_2V_{out}$。严格直流时两电容均开路，孤立的小信号输出没有确定值。题目要求的是 $\omega\to0$ 的极限。

频率升高时 $V_A/V_{in}\to1$。输入幅度固定时，支路电流趋于 $g_mV_{in}$，因此压降 $I/(sC_1)$ 与 $I/(sC_2)$ 均趋于零。

$$
\lim_{\omega\to0}\frac{V_{out}}{V_{in}}=-\frac{C_1}{C_2},\qquad
\lim_{\omega\to\infty}\frac{V_{out}}{V_{in}}=+1.
$$
