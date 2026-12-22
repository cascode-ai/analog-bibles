# 详细解答 - G068

### 1. 电路连接与小信号模型

图 1 中，节点 $X$ 连接 $M_1$ 的漏极和 $M_2$ 的源极。输入电压 $v_i$ 加在 $M_1$ 的栅极上，$M_1$ 的源极接地。输出电压 $v_o$ 是 $M_2$ 漏极相对交流地的电压。理想直流电压源 $V_{\mathrm{BIAS}}$ 和 $V_{DD}$ 均为交流地，因此 $M_2$ 的栅极为交流地，$R$ 是输出到交流地的负载。

采用两管均偏置在饱和区的低频小信号模型。用饱和区平方律求 $g_m$，用 $r_o$ 计入沟道长度调制。对任一晶体管，设其偏置点的过驱动电压为 $V_{\mathrm{OV}}=V_{GS}-V_T$，则
$$
I_D\simeq \frac12\mu_n C_{ox}\frac WL V_{\mathrm{OV}}^2,\qquad
g_m=\frac{\partial I_D}{\partial V_{GS}}\simeq\sqrt{2\mu_n C_{ox}\frac WL I_D},
\qquad
r_o\simeq\frac{1}{\lambda I_D}.
$$
两管的 $W/L$、$\lambda$ 和偏置电流相同，因此
$$
\begin{aligned}
g_{m1}=g_{m2}
  &=\sqrt{2(90\ \mu\mathrm{A/V^2})(100)(250\ \mu\mathrm A)}
    \approx 2.1213\ \mathrm{mA/V},\\
r_{o1}=r_{o2}
  &=\frac{1}{(0.1\ \mathrm{V^{-1}})(250\ \mu\mathrm A)}
    =40\ \mathrm{k\Omega},\\
g_{mb2}
  &=\chi g_{m2}\approx(0.1)(2.1213\ \mathrm{mA/V})
    \approx 0.2121\ \mathrm{mA/V}.
\end{aligned}
$$

以流入漏极为正，漏极小信号电流为 $i_d=g_mv_{gs}+g_{mb}v_{bs}+v_{ds}/r_o$。$M_1$ 的源极和衬底均接地，所以 $v_{bs1}=0$。$M_2$ 的栅极和衬底均为交流地。设 $X$ 点的小信号电压为 $v_x$，则 $v_{gs2}=v_{bs2}=-v_x$，且 $v_{ds2}=v_o-v_x$。两管漏极的小信号电流分别为
$$
i_{d1}=g_{m1}v_i+\frac{v_x}{r_{o1}},\qquad
i_{d2}=-(g_{m2}+g_{mb2})v_x+\frac{v_o-v_x}{r_{o2}}.
$$
在节点 $X$，$i_{d2}$ 流入，$i_{d1}$ 流出，因此 $i_{d2}=i_{d1}$。

### 2. 输入电阻

输入端接 $M_1$ 的绝缘栅极。在此模型中忽略栅极漏电和电容电流，故输入电流为零，$R_i=\infty$。

### 3. 短路跨导

将输出在交流小信号下短路，令 $v_o=0$，保持直流偏置。此时定义 $G_m=i_{d2}/v_i$。负载电流为零，因此短路测得的是流入 $M_2$ 漏极的电流。由第 1 步的节点方程得
$$
-(g_{m2}+g_{mb2}+1/r_{o2})v_x=g_{m1}v_i+\frac{v_x}{r_{o1}},
\qquad
v_x=-\frac{g_{m1}v_i}{g_{m2}+g_{mb2}+1/r_{o1}+1/r_{o2}}.
$$
将 $v_x$ 代入 $i_{d2}$ 并除以 $v_i$，得到
$$
G_m=g_{m1}\frac{g_{m2}+g_{mb2}+1/r_{o2}}
                     {g_{m2}+g_{mb2}+1/r_{o1}+1/r_{o2}}
    =g_{m1}\left[1-\frac{1}{1+(g_{m2}+g_{mb2})r_{o1}+r_{o1}/r_{o2}}\right].
$$
其中 $(g_{m2}+g_{mb2})r_{o1}\approx(2.33345\ \mathrm{mA/V})(40\ \mathrm{k\Omega})\approx93.338$，且 $r_{o1}/r_{o2}=1$，因此
$$
G_m\approx (2.12132\ \mathrm{mA/V})\left(1-\frac{1}{95.338}\right)
    \approx 2.09907\ \mathrm{mA/V}\approx 2.10\ \mathrm{mA/V}.
$$

### 4. 从 $M_2$ 漏极看入的输出电阻

将 $R$ 排除在测量之外，令 $v_i=0$，并在 $M_2$ 的漏极施加测试电压 $v_t$。设 $i_t$ 为流入该漏极的测试电流。由于 $v_i=0$，$M_1$ 的小信号电流只流过 $r_{o1}$。由节点方程得到 $i_t=i_{d1}=v_x/r_{o1}$。将 $v_x=i_tr_{o1}$ 代入 $i_{d2}$ 的表达式，得到
$$
i_t=-(g_{m2}+g_{mb2})i_tr_{o1}+\frac{v_t-i_tr_{o1}}{r_{o2}},
\qquad
R_o=\frac{v_t}{i_t}=r_{o1}+r_{o2}+(g_{m2}+g_{mb2})r_{o1}r_{o2}.
$$
沿用第 3 步得到的无量纲因子，
$$
R_o\approx (40+40+93.338\times40)\ \mathrm{k\Omega}
    \approx 3.81352\ \mathrm{M\Omega}
    \approx 3.81\ \mathrm{M\Omega}.
$$
$v_x$ 升高会使 $v_{gs2}$ 和 $v_{bs2}$ 同时降低。两者都抑制测试电压引起的漏极电流增加，因此 $g_{mb2}$ 项提高了输出电阻。

### 5. 最大开路电压增益

根据小信号线性叠加，流入漏极的电流为 $i_{d2}=G_mv_i+v_o/R_o$。第一项是输出短路时的电流，第二项是在输入交流接地时由 $v_o$ 单独驱动的电流。由输出节点经负载流出的电流为 $v_o/R$，因此接入负载时的节点方程为
$$
G_mv_i+\frac{v_o}{R_o}+\frac{v_o}{R}=0,
\qquad
A_v=\frac{v_o}{v_i}=-G_m(R_o\parallel R).
$$
在题设偏置点取负载电阻趋于无穷大的极限，并代入第 3、4 步的结果，得到
$$
A_{v,\mathrm{oc}}=-G_mR_o
    \approx -(2.09907\ \mathrm{mA/V})(3.81352\ \mathrm{M\Omega})
    \approx -8.00\times10^3\ \mathrm{V/V}.
$$
负号表明输入电压升高会增大共源共栅支路吸取的电流，使输出电压降低。
