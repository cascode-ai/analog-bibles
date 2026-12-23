# 详细步骤 - A259

对 [图 1] 小信号模型的两个节点列写 KCL 方程以导出精确传递函数 $V_{\mathrm{out}}(s)/V_{\mathrm{in}}(s)$。选取 $R_z$ 使分子中的 $s$ 项消失（从而将零点移至无穷远处），再分别用根相距很远时的近似与精确数值求解三次分母方程得到全部三个极点。

### 第 1 步 — 小信号节点方程与传递函数

连接在 $V_I$ 与 $V_{\mathrm{out}}$ 之间的 $C_c$–$R_z$ 串联补偿支路导纳为

$$
Y_c(s)=\frac{sC_c}{1+sR_zC_c}.
$$

在节点 $V_I$ 与 $V_{\mathrm{out}}$ 分别列 KCL（流出节点的电流之和为零）：

$$
\begin{aligned}
g_{mI}V_{\mathrm{in}}+V_I\left(\frac{1}{R_I}+sC_I\right)+(V_I-V_{\mathrm{out}})Y_c(s)&=0,\\
g_{mII}V_I+V_{\mathrm{out}}\left(\frac{1}{R_{II}}+sC_{II}\right)+(V_{\mathrm{out}}-V_I)Y_c(s)&=0.
\end{aligned}
$$

消去 $V_I$，得到精确传递函数：

$$
\frac{V_{\mathrm{out}}(s)}{V_{\mathrm{in}}(s)}=\frac{g_{mI}g_{mII}R_IR_{II}\left[1-s\,C_c\left(\dfrac{1}{g_{mII}}-R_z\right)\right]}{1+bs+cs^2+ds^3},
$$

其中直流增益为 $a=g_{mI}g_{mII}R_IR_{II}$（两级均反相，故直流增益为正），分母系数为

$$
\begin{aligned}
b&=(C_{II}+C_c)R_{II}+(C_I+C_c)R_I+g_{mII}R_IR_{II}C_c+R_zC_c,\\
c&=R_IR_{II}(C_IC_{II}+C_cC_I+C_cC_{II})+R_zC_c(R_IC_I+R_{II}C_{II}),\\
d&=R_IR_{II}R_zC_IC_{II}C_c.
\end{aligned}
$$

### 第 2 步 — 零点移至无穷远时的 $R_z$

令分子括号为零可得传输零点 $z_1=1/[C_c(1/g_{mII}-R_z)]$。使其 $s$ 项消失、零点移至无穷远（$z_1\to\infty$）的条件为

$$
R_z=\frac{1}{g_{mII}}=\frac{1}{500\ \mu\mathrm S}=2\ \mathrm{k\Omega}.
$$

### 第 3 步 — 分母系数与近似极点

代入 $R_I=150\ \mathrm{k\Omega}$、$R_{II}=100\ \mathrm{k\Omega}$、$g_{mII}=500\ \mu\mathrm S$、$C_I=1\ \mathrm{pF}$、$C_{II}=5\ \mathrm{pF}$、$C_c=30\ \mathrm{pF}$ 及 $R_z=2\ \mathrm{k\Omega}$：

$$
\begin{aligned}
b&=3.5\times10^{-6}+4.65\times10^{-6}+2.25\times10^{-4}+6.0\times10^{-8}=2.332\times10^{-4}\ \mathrm s,\\
c&=2.775\times10^{-12}+3.9\times10^{-14}=2.814\times10^{-12}\ \mathrm{s^2},\\
d&=(150\ \mathrm{k\Omega})(100\ \mathrm{k\Omega})(2\ \mathrm{k\Omega})(1\ \mathrm{pF})(5\ \mathrm{pF})(30\ \mathrm{pF})=4.5\times10^{-21}\ \mathrm{s^3}.
\end{aligned}
$$

沿用 Allen & Holberg 的记号（将 $p_3$ 保留给 [图 1] 中略去的第一级电流镜极点），三个极点记为 $p_1$、$p_2$、$p_4$。当各根相距很远（$|p_1|\ll|p_2|\ll|p_4|$）时，

$$
p_1\approx-\frac{1}{b}=-4.29\times10^3\ \mathrm{rad/s},\qquad
p_2\approx-\frac{b}{c}=-82.9\times10^6\ \mathrm{rad/s},\qquad
p_4\approx-\frac{c}{d}=-625\times10^6\ \mathrm{rad/s}.
$$

在常用设计近似 $g_{mII}R_I,g_{mII}R_{II}\gg1$（本题中 $g_{mII}R_I=75$，$g_{mII}R_{II}=50$）、$R_z\ll R_I,R_{II}$ 以及 $C_I\ll C_c,C_{II}$ 条件下，这三个极点可化简为闭式表达式：

- 主极点（取 $b$ 中的密勒项）：

$$
p_1\approx\frac{-1}{g_{mII}R_{II}R_IC_c}=\frac{-1}{(500\ \mu\mathrm S)(100\ \mathrm{k\Omega})(150\ \mathrm{k\Omega})(30\ \mathrm{pF})}=-4.44\times10^{3}\ \mathrm{rad/s}.
$$

- 输出极点（在 $c$ 中保留 $R_IR_{II}$ 项，再应用 $C_I\ll C_c,C_{II}$）：

$$
p_2\approx\frac{-g_{mII}C_c}{C_IC_{II}+C_cC_I+C_cC_{II}}=-81.1\times10^{6}\ \mathrm{rad/s}
\quad\longrightarrow\quad
p_2\approx\frac{-g_{mII}}{C_{II}}=\frac{-500\ \mu\mathrm S}{5\ \mathrm{pF}}=-100\times10^{6}\ \mathrm{rad/s}.
$$

- 由 $R_z$ 引入的高频极点（在 $c$ 中保留 $R_IR_{II}$ 项，再应用 $C_I\ll C_c,C_{II}$）：

$$
p_4\approx-\frac{C_IC_{II}+C_cC_I+C_cC_{II}}{R_zC_IC_{II}C_c}=-\frac{1}{R_z}\left(\frac{1}{C_I}+\frac{1}{C_{II}}+\frac{1}{C_c}\right)=-617\times10^{6}\ \mathrm{rad/s}
\quad\longrightarrow\quad
p_4\approx\frac{-1}{R_zC_I}=\frac{-1}{(2\ \mathrm{k\Omega})(1\ \mathrm{pF})}=-500\times10^{6}\ \mathrm{rad/s}.
$$

### 第 4 步 — 精确根与讨论

用未舍入的系数（$b=2.3321\times10^{-4}\ \mathrm s$）对三次方程 $1+bs+cs^2+ds^3=0$ 数值求解：

| 根 | 简化公式 (rad/s) | 宽间隔／较完整形式 (rad/s) | 精确根 (rad/s) |
|---|---|---|---|
| $p_1$ | $-4.44\times10^3$ | $-4.29\times10^3$（$-1/b$） | $-4.29\times10^3$ |
| $p_2$ | $-100\times10^6$ | $-82.9\times10^6$（$-b/c$）；$-81.1\times10^6$（较完整形式） | $-98.3\times10^6$ |
| $p_4$ | $-500\times10^6$ | $-625\times10^6$（$-c/d$）；$-617\times10^6$（较完整形式） | $-527\times10^6$ |
| $z_1$ | $\infty$ | $\infty$ | $\infty$ |

所有近似值与精确根的偏差均在约 20% 以内。精确的 $|p_1|$ 略小于 $1/(g_{mII}R_IR_{II}C_c)$，因为 $g_{mII}R_{II}=50$、$g_{mII}R_I=75$ 并非极大，$b$ 中其余项额外贡献了约 $3.6\%$。由于 $|p_4/p_2|\approx5.4$ 分离度有限，宽间隔比值 $-b/c$ 与 $-c/d$ 相对精确根各有约 $16\text{--}19\%$ 的偏差；而简化公式 $-g_{mII}/C_{II}$ 与 $-1/(R_zC_I)$ 略去 $C_I$ 项带来的变化恰好部分抵消了这一有限分离度误差，因而反而落在精确值的约 $2\text{--}5\%$ 以内。取 $R_z=2\ \mathrm{k\Omega}$ 后右半平面零点被消除，剩下约 $-1\times10^8\ \mathrm{rad/s}$ 的输出极点与约 $-5.3\times10^8\ \mathrm{rad/s}$ 的高频极点。
