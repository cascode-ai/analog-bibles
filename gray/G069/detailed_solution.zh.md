# 详细解答 - G069

p 沟道管 $M_1$ 的漏极与 n 沟道管 $M_2$ 的栅极相连，记为节点 2。输入接 $M_1$ 的栅极，$M_1$ 的源极与 $M_2$ 的漏极相连于输出节点，$M_2$ 的源极接地。先求直流偏置电流，再由输出短路时节点 2 的小信号电压 $v_2$ 求输出电流。

### 第 1 步 — 偏置电流

$M_2$ 的栅极不取直流电流，因此在节点 2 应用基尔霍夫电流定律（KCL），可知 $M_1$ 从源极流向漏极的电流大小为 $I_{D1}=I_2=100\ \mu\mathrm A$。在输出节点，$I_1$ 为两个晶体管供电，因此 $M_2$ 的漏极电流为

$$
I_{D2}=I_1-I_{D1}=200\ \mu\mathrm A-100\ \mu\mathrm A=100\ \mu\mathrm A.
$$

### 第 2 步 — 小信号参数

题设假定两个晶体管都工作在有源区。记正的栅极过驱动电压为 $V_{\mathrm{OV}}$，对 $M_1$ 有 $V_{\mathrm{OV}}=V_{SG}-|V_{Tp}|$，对 $M_2$ 有 $V_{\mathrm{OV}}=V_{GS}-V_{Tn}$。将题给平方律 $I_D=\tfrac12 k'(W/L_{\mathrm{eff}})V_{\mathrm{OV}}^2$ 对 $V_{\mathrm{OV}}$ 求导，再消去 $V_{\mathrm{OV}}$，得到

$$
g_m=k'\frac{W}{L_{\mathrm{eff}}}V_{\mathrm{OV}}
=\sqrt{2k'\frac{W}{L_{\mathrm{eff}}}I_D}.
$$

用 $L_{\mathrm{eff}}=0.12\ \mu\mathrm m$ 得到 $M_1$、$M_2$ 的宽长比分别为 $250$ 和约 $83.33$。对 $M_1$ 代入 $k'_p$，对 $M_2$ 代入 $k'_n$，得

$$
\begin{aligned}
g_{m1}&=\sqrt{2(65\ \mu\mathrm{A/V^2})(250)(100\ \mu\mathrm A)}
=1.803\ \mathrm{mA/V},\\
g_{m2}&=\sqrt{2(194\ \mu\mathrm{A/V^2})(83.33)(100\ \mu\mathrm A)}
=1.798\ \mathrm{mA/V}.
\end{aligned}
$$

用题给的沟道长度调制关系 $\lambda=(dX_d/dV_{DS})/L_{\mathrm{eff}}$ 和 $r_o=1/(\lambda I_D)$ 求小信号输出电阻。对 $M_1$ 得

$$
\lambda_p=\frac{0.04\ \mu\mathrm{m/V}}{0.12\ \mu\mathrm m}
\approx0.333\ \mathrm{V^{-1}},\qquad
r_{o1}=\frac{1}{(1/3\ \mathrm{V^{-1}})(100\ \mu\mathrm A)}
=30\ \mathrm{k\Omega}.
$$

### 第 3 步 — 输出短路时的节点 2

输出短路将输出的小信号电压固定为 $v_o=0$。采用忽略体效应的小信号模型，定义 $i_{d1}$ 为经 $M_1$ 从源极流向漏极、进入节点 2 的电流增量。它等于受控源电流与流过 $r_{o1}$ 的电流之和，

$$
i_{d1}=g_{m1}(v_o-v_i)+\frac{v_o-v_2}{r_{o1}}.
$$

理想电流源 $I_2$ 在小信号模型中相当于开路，且 $M_2$ 的栅极不取电流。在节点 2 列 KCL，得到 $i_{d1}=0$。令 $v_o=0$，得

$$
0=-g_{m1}v_i-\frac{v_2}{r_{o1}},\qquad
\frac{v_2}{v_i}=-g_{m1}r_{o1}\approx-54.
$$

### 第 4 步 — 短路电流与跨导

定义 $i_{d2}$ 为经 $M_2$ 从漏极流向源极的电流增量，$i_o$ 为从输出节点流入短路线的电流增量。$M_2$ 的源极接地，故其栅源小信号电压为 $v_2$，漏源小信号电压为 $v_o$。由小信号模型得

$$
i_{d2}=g_{m2}v_2+\frac{v_o}{r_{o2}}=g_{m2}v_2
\qquad (v_o=0).
$$

理想电流源 $I_1$ 的小信号电流为零。对输出节点列 KCL 得 $i_o+i_{d1}+i_{d2}=0$，而第 3 步已求得 $i_{d1}=0$，因此

$$
i_o=-g_{m2}v_2=g_{m1}g_{m2}r_{o1}v_i.
$$

按上述电流方向，短路跨导为

$$
G_m=\left.\frac{i_o}{v_i}\right|_{v_o=0}
=g_{m1}g_{m2}r_{o1}
=(1.803\ \mathrm{mA/V})(1.798\ \mathrm{mA/V})(30\ \mathrm{k\Omega})
\approx+97.2\ \mathrm{mA/V}.
$$

$v_i$ 为正时，$M_2$ 吸取的电流减小，因此流入短路线的电流增量为正。在同一模型下，简单源极跟随器的短路跨导为 $g_{m1}$，本电路的短路跨导大小约为其 $g_{m2}r_{o1}\approx54$ 倍。
