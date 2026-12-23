# 详细步骤 - A260

对 [图 1] 小信号模型的两个节点列写 KCL 方程以导出精确传递函数 $V_{\mathrm{out}}(s)/V_{\mathrm{in}}(s)$。选取 $R_z$ 使传输零点 $z_1$ 与输出极点 $p_2$ 对消，再分别用近似公式与精确数值求解三次分母方程得到全部根，并与精确代数零极点对消结果进行对比。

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

令分子括号为零可得传输零点：

$$
z_1=\frac{1}{C_c\left(1/g_{mII}-R_z\right)}.
$$

### 第 2 步 — 实现零极点对消的 $R_z$

采用教材常用的输出极点近似 $p_2\approx -g_{mII}/C_{II}$（在第 3 步中于 $g_{mII}R_{II}\gg 1$、$R_z\ll R_I,R_{II}$、$C_I\ll C_c,C_{II}$ 条件下导出），令 $z_1=p_2$：

$$
\frac{1}{C_c(1/g_{mII}-R_z)}=-\frac{g_{mII}}{C_{II}}
\quad\Rightarrow\quad
R_z=\frac{1}{g_{mII}}+\frac{C_{II}}{g_{mII}C_c}=\frac{C_c+C_{II}}{g_{mII}C_c}.
$$

代入 $C_c=30\ \mathrm{pF}$、$C_{II}=5\ \mathrm{pF}$ 及 $g_{mII}=500\ \mu\mathrm S$：

$$
R_z=\frac{30\ \mathrm{pF}+5\ \mathrm{pF}}{(500\ \mu\mathrm S)(30\ \mathrm{pF})}=\frac{7}{3}\ \mathrm{k\Omega}\approx 2.33\ \mathrm{k\Omega}.
$$

由于 $R_z>1/g_{mII}=2\ \mathrm{k\Omega}$，零点移入左半平面（用未舍入的 $R_z=\frac{7}{3}\ \mathrm{k\Omega}$ 计算）：

$$
z_1=\frac{1}{(30\ \mathrm{pF})\left(2\ \mathrm{k\Omega}-\dfrac{7}{3}\ \mathrm{k\Omega}\right)}=-100\times10^{6}\ \mathrm{rad/s}.
$$

*（精确代数对消校核）* 在 $s=z_1$ 处有 $Y_c(z_1)=g_{mII}$，输出节点 KCL 方程中的耦合项 $(g_{mII}-Y_c)V_I$ 恒为零，只剩 $(1/R_{II}+g_{mII}+sC_{II})V_{\mathrm{out}}=0$。因此精确对消 $p_2$ 发生在

$$
z_1=p_2=-\frac{g_{mII}+1/R_{II}}{C_{II}}=-\frac{500\ \mu\mathrm S+10\ \mu\mathrm S}{5\ \mathrm{pF}}=-102\times10^6\ \mathrm{rad/s},
$$

对应的精确阻值为 $R_{z,\mathrm{exact}}=\dfrac{1}{g_{mII}}+\dfrac{C_{II}}{C_c(g_{mII}+1/R_{II})}=2.327\ \mathrm{k\Omega}$，仅比 $7/3\ \mathrm{k\Omega}$ 低 $0.28\%$，保留三位有效数字同为 $2.33\ \mathrm{k\Omega}$。

### 第 3 步 — 分母系数与近似极点

代入 $R_I=150\ \mathrm{k\Omega}$、$R_{II}=100\ \mathrm{k\Omega}$、$g_{mII}=500\ \mu\mathrm S$、$C_I=1\ \mathrm{pF}$、$C_{II}=5\ \mathrm{pF}$、$C_c=30\ \mathrm{pF}$ 及未舍入的 $R_z=\frac{7}{3}\ \mathrm{k\Omega}$：

$$
\begin{aligned}
b&=3.5\times10^{-6}+4.65\times10^{-6}+2.25\times10^{-4}+7.0\times10^{-8}=2.3322\times10^{-4}\ \mathrm s\approx 2.332\times10^{-4}\ \mathrm s,\\
c&=2.775\times10^{-12}+4.55\times10^{-14}=2.8205\times10^{-12}\ \mathrm{s^2}\approx 2.821\times10^{-12}\ \mathrm{s^2},\\
d&=(150\ \mathrm{k\Omega})(100\ \mathrm{k\Omega})\left(\frac{7}{3}\ \mathrm{k\Omega}\right)(1\ \mathrm{pF})(5\ \mathrm{pF})(30\ \mathrm{pF})=5.25\times10^{-21}\ \mathrm{s^3}.
\end{aligned}
$$

沿用 Allen & Holberg 的记号（将 $p_3$ 保留给 [图 1] 中略去的第一级电流镜极点），三个极点记为 $p_1$、$p_2$、$p_4$。当各根相距很远（$|p_1|\ll|p_2|\ll|p_4|$）时，

$$
p_1\approx-\frac{1}{b}=-4.29\times10^3\ \mathrm{rad/s},\qquad
p_2\approx-\frac{b}{c}=-82.7\times10^6\ \mathrm{rad/s},\qquad
p_4\approx-\frac{c}{d}=-537\times10^6\ \mathrm{rad/s}.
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
p_4\approx-\frac{C_IC_{II}+C_cC_I+C_cC_{II}}{R_zC_IC_{II}C_c}=-\frac{1}{R_z}\left(\frac{1}{C_I}+\frac{1}{C_{II}}+\frac{1}{C_c}\right)=-529\times10^{6}\ \mathrm{rad/s}
\quad\longrightarrow\quad
p_4\approx\frac{-1}{R_zC_I}=\frac{-1}{\left(\frac{7}{3}\ \mathrm{k\Omega}\right)(1\ \mathrm{pF})}=-429\times10^{6}\ \mathrm{rad/s}.
$$

### 第 4 步 — 精确根与讨论

用 $R_z=\frac{7}{3}\ \mathrm{k\Omega}$ 下的未舍入系数对三次方程 $1+bs+cs^2+ds^3=0$ 数值求解：

| 根 | 简化公式 (rad/s) | 宽间隔／较完整形式 (rad/s) | $R_z=\frac{7}{3}\ \mathrm{k\Omega}$ 下的精确根 (rad/s) |
|---|---|---|---|
| $p_1$ | $-4.44\times10^3$ | $-4.29\times10^3$（$-1/b$） | $-4.29\times10^3$ |
| $p_2$ | $-100\times10^6$ | $-82.7\times10^6$（$-b/c$）；$-81.1\times10^6$（较完整形式） | $-102\times10^6$ |
| $z_1$ | $-100\times10^6$ | $-100\times10^6$ | $-100\times10^6$ |
| $p_4$ | $-429\times10^6$ | $-537\times10^6$（$-c/d$）；$-529\times10^6$（较完整形式） | $-435\times10^6$ |

采用教材标准取值 $R_z=\frac{7}{3}\ \mathrm{k\Omega}\approx2.33\ \mathrm{k\Omega}$ 时，零点（$-100\times10^6\ \mathrm{rad/s}$）与精确输出极点（$-102.1\times10^6\ \mathrm{rad/s}$）仅相差约 $2.0\%$（$2.04\%$），对消几乎完美（取 $R_{z,\mathrm{exact}}=2.327\ \mathrm{k\Omega}$ 时严格对消，此时 $z_1=p_2=-102\times10^6\ \mathrm{rad/s}$、$p_1=-4.29\times10^3\ \mathrm{rad/s}$、$p_4=-437\times10^6\ \mathrm{rad/s}$）。由于 $|p_4/p_2|\approx4.3$ 分离度有限，宽间隔比值 $-b/c$ 与 $-c/d$ 相对精确高频根各有约 $19\text{--}23\%$ 的偏差，而简化公式 $-g_{mII}/C_{II}$ 与 $-1/(R_zC_I)$ 反而落在精确值的约 $1.5\text{--}2.0\%$ 以内（且如第 2 步所示，精确对消时的输出极点 $-(g_{mII}+1/R_{II})/C_{II}$ 与 $C_I$ 无关）。对消 $p_2$ 后，放大器剩下约 $-4.29\times10^3\ \mathrm{rad/s}$ 的主极点与约 $-4.35\times10^8\ \mathrm{rad/s}$ 的 $R_z$ 极点，后者现在限制了可用的 GB。
