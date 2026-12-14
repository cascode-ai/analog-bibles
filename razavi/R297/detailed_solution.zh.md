# 详细步骤 - R297

### 归并各节点的电容

$M_1$ 的栅极接固定偏置、源极 S 接输入、衬底接地。由于 $v_{gs1}=v_{bs1}=-V_S$，它从漏极 X 到 S 的小信号电流为 $-GV_S$。$M_2$ 的源极与衬底接地，因此 $C_{SB2}$ 两端的小信号电压为零。两个理想电流源在小信号下开路。其余电容可写为

$$
G=g_{m1}+g_{mb1},\quad C_S=C_{GS1}+C_{SB1},\quad
C_X=C_{GD1}+C_{DB1}+C_{GS2},\quad F=C_{GD2},\quad C_Y=C_{DB2}.
$$

<!-- diagram: diagram-01.cir -->

### 列各节点的电流方程

依次对 S、X 与输出节点列 KCL：

$$
\begin{aligned}
(V_{in}-V_S)/R_S&=(G+sC_S)V_S,\\
s(C_X+F)V_X-sFV_{out}&=GV_S,\\
(g_{m2}-sF)V_X+s(C_Y+F)V_{out}&=0.
\end{aligned}
$$

因 $r_{O1}$ 无穷大，第一式直接给出 $V_S/V_{in}=1/(1+GR_S+sR_SC_S)$。用后两式消去 $V_X$ 时，行列式为

$$
s^2(C_X+F)(C_Y+F)+sF(g_{m2}-sF)
=s[g_{m2}F+s\Xi],
\qquad
\Xi=C_XC_Y+(C_X+C_Y)F.
$$

合并两级得到

$$
\frac{V_{out}}{V_{in}}
=\frac{G(sF-g_{m2})}
{[1+GR_S+sR_SC_S]\,s(g_{m2}F+s\Xi)} .
$$

### 由分母确定极点

电容为正且 $F>0$ 时，由分母因式得到

$$
s_{\rm in}=-\frac{1/R_S+G}{C_S},\qquad
s_0=0,\qquad
s_2=-\frac{g_{m2}F}{\Xi},\quad \Xi=C_XC_Y+(C_X+C_Y)F .
$$

输入激励置零时，源极电容 $C_S$ 看到 $R_S\parallel 1/G$，由此也可求得 $s_{\rm in}$。传递函数分子给出右半平面零点 $s=g_{m2}/F$。$M_2$ 的跨导驱动栅漏跨接支路，因此这对节点只积分一次。若另在 X 和输出各加一个有限的对地电导，两节点行列式的常数项为这两个电导之积。因此只在其中一处加对地电导时，修改后的模型仍有原点极点。
