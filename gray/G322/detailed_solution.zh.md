# 详细步骤 - G322

列出三级模型的节点方程，在 $g_mR\gg1$ 下只保留主导项。此时外层电容 $C_{m2}$ 决定主极点，从而决定单位增益频率 $g_{m0}/C_{m2}$；内层电容 $C_{m1}$ 决定两个次极点。先按 $p_3$ 与 $p_2$ 的间隔要求选 $C_{m1}$，再按 45° 选 $C_{m2}$，最后用完整的环路增益校核裕度。

### 第 1 步 — 节点方程与分母

记节点电压为 $v_1$、$v_2$、$v_o$，$G_i=1/R_i$，对 [图 1] 列 KCL：
$$
\begin{aligned}
g_{m0}v_{in}&=(G_0+sC_0)v_1+sC_{m2}(v_1-v_o),\\
g_{m1}v_1&=(G_1+sC_1)v_2+sC_{m1}(v_2-v_o),\\
-g_{m2}v_2&=(G_2+sC_2)v_o+sC_{m1}(v_o-v_2)+sC_{m2}(v_o-v_1).
\end{aligned}
$$
求解得增益 $a(s)=-a_0N(s)/D(s)$，其中 $a_0=g_{m0}R_0\,g_{m1}R_1\,g_{m2}R_2$，$N(s)$ 含前馈零点，按题意已消除。各系数只保留 $R$ 的最高次项，$D(s)=1+a_1s+a_2s^2+a_3s^3$，其中
$$
\begin{aligned}
a_1&=R_0R_1R_2\,g_{m1}g_{m2}C_{m2},\\
a_2&=R_0R_1R_2\,C_{m1}\left[C_0g_{m2}+C_{m2}(g_{m2}-g_{m1})\right],\\
a_3&=R_0R_1R_2\left[C_{m2}\left(C_1C_2+C_{m1}(C_1+C_2)\right)+C_0\left(C_1C_2+C_1C_{m1}+C_1C_{m2}+C_2C_{m1}+C_{m1}C_{m2}\right)\right].
\end{aligned}
$$
这些结果来自对三个方程的符号求解。

### 第 2 步 — 主极点与单位增益频率

$a_1$ 是远大于其余的系数，因此
$$
p_1\approx-\frac1{a_1}=-\frac{1}{g_{m1}R_1\,g_{m2}R_2\,R_0\,C_{m2}},
$$
即跨接在后两级上的 $C_{m2}$ 的密勒效应。在 $|p_1|$ 以上，$f=1$ 时的环路增益为
$$
T(s)\approx\frac{a_0}{a_1s}\cdot\frac{1}{D'(s)},\qquad \frac{a_0}{a_1}=\frac{g_{m0}}{C_{m2}},\qquad D'(s)=1+\frac{a_2}{a_1}s+\frac{a_3}{a_1}s^2 .
$$
忽略 $D'$ 时单位增益频率为 $\omega_u=g_{m0}/C_{m2}$。这些表达式只含 $g_m$ 之比和电容，因此设计结果与未给定的 $g_{m1}$ 值无关。

### 第 3 步 — 次极点

忽略 $C_0$ 项（与 $C_{m2}$ 项相比很小），代入 $g_{m2}=6g_{m1}$，电容以 pF 为单位：
$$
\frac{a_2}{a_1}=\frac{(g_{m2}-g_{m1})C_{m1}}{g_{m1}g_{m2}}=\frac{5C_{m1}}{6g_{m1}},\qquad
\frac{a_3}{a_1}=\frac{C_1C_2+C_{m1}(C_1+C_2)}{g_{m1}g_{m2}}=\frac{3+6.5C_{m1}}{6g_{m1}^2}.
$$
当 $D'$ 的两根为相距很远的实根时，
$$
|p_2|\approx\frac{a_1}{a_2}=\frac{1.2\,g_{m1}}{C_{m1}},\qquad
|p_3|\approx\frac{a_2}{a_3}=\frac{5g_{m1}C_{m1}}{3+6.5C_{m1}} .
$$

### 第 4 步 — 按 $|p_3|=10|p_2|$ 选 $C_{m1}$

$$
\frac{5C_{m1}}{3+6.5C_{m1}}=\frac{12}{C_{m1}}\quad\Rightarrow\quad 5C_{m1}^2-78C_{m1}-36=0
\quad\Rightarrow\quad C_{m1}=\frac{78+\sqrt{78^2+720}}{10}\approx 16.05\ \mathrm{pF}\ (\approx 16.0\ \mathrm{pF}).
$$
此时 $|p_2|\approx 0.0748\,g_{m1}/\mathrm{pF}$（$\approx 0.075\,g_{m1}/\mathrm{pF}$），$|p_3|\approx 0.748\,g_{m1}/\mathrm{pF}$（$\approx 0.75\,g_{m1}/\mathrm{pF}$）；例如取 $g_{m1}=10$ mA/V（此时 $g_{m1}R_1=50\gg1$）时分别约为 0.75 和 7.5 Grad/s。

### 第 5 步 — 按 45° 选 $C_{m2}$

$p_3$ 很远时，$|p_1|$ 以上的相位约为 $-90^\circ-\tan^{-1}(\omega/|p_2|)$。常用的 45° 准则把 $|p_2|$ 置于 $\omega_u$：
$$
\frac{g_{m0}}{C_{m2}}=\frac{1.2\,g_{m1}}{C_{m1}}\quad\Rightarrow\quad C_{m2}=\frac{C_{m1}}{1.2}\approx 13.37\ \mathrm{pF}\approx 13.4\ \mathrm{pF}\qquad(g_{m0}=g_{m1}),
$$
其中使用了未舍入的 $C_{m1}\approx 16.05$ pF（若代入舍入后的 $16.0$ pF 则得 $13.3$ pF）。

### 第 6 步 — 用完整环路增益校核

取未舍入的设计值 $C_{m1}=16.05$ pF、$C_{m2}=13.37$ pF，计算 $T(j\omega)=g_{m0}/(j\omega C_{m2}\,D'(j\omega))$：

| 模型 | 穿越频率（$g_{m1}/\mathrm{pF}$） | 实际 $\lvert p_3\rvert/\lvert p_2\rvert$ | 相位裕度 |
|---|---|---|---|
| 忽略 $C_0$ | 0.060 | 7.9 | 49° |
| 计入 $C_0$ | 0.060 | 7.7 | 48° |

（若代入舍入值 $C_{m1}=16.0$ pF、$C_{m2}=13.4$ pF，实际极点比分别为 $7.8$ 与 $7.6$，相位裕度仍为 $49^\circ$ 与 $48^\circ$。）真实穿越频率低于 $|p_2|$，这足以抵消 $p_3$ 造成的约 5° 相位损失，因此裕度不低于 45°。设计结果为 $C_{m1}\approx16$ pF、$C_{m2}\approx13.4$ pF。

若改为严格满足指标，即 $D'$ 两根的实际比值等于 10、并在真实穿越频率处恰好 45° 裕度，则在计入 $C_0$ 的同一模型中得 $C_{m1}=19.8$ pF、$C_{m2}=14.1$ pF（忽略 $C_0$ 时为 $C_{m1}=19.3$ pF、$C_{m2}=13.2$ pF）。这组值同样与 $g_{m1}$ 无关。
