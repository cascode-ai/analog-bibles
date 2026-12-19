# 参考答案 - G053

## 参考答案

采用饱和区平方律模型，求 $r_o$ 时用沟道长度调制对工作点处的电流斜率作局部修正。

### 沟道尺寸与氧化层电容

源区和漏区各向栅下扩散 $L_d$。取氧化层介电常数 $\varepsilon_{ox}\approx3.45\times10^{-11}\ \mathrm{F/m}$，且 $t_{ox}=25\ \text{Å}=2.5\ \mathrm{nm}$，得到
$$
L_{\mathrm{eff}}=L-2L_d=0.090\ \mu\mathrm m,\qquad
\frac{W}{L_{\mathrm{eff}}}=5.56,\qquad
C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}\approx13.8\ \mathrm{fF}/\mu\mathrm m^2.
$$
其中 $C_{ox}$ 为单位面积的氧化层电容，$k'=\mu_nC_{ox}\approx539\ \mu\mathrm{A}/\mathrm V^2$。

### 跨导与输出电阻

给定体偏置下的过驱动电压为 $V_{ov}=V_{GS}-V_T$。求 $g_m$ 时取饱和电流 $I_D=\tfrac12 k'(W/L_{\mathrm{eff}})V_{ov}^2$，得到
$$
g_m=\sqrt{2k'\frac{W}{L_{\mathrm{eff}}}I_D}
\approx0.77\ \mathrm{mA/V},\qquad
V_{ov}=\frac{2I_D}{g_m}\approx0.26\ \mathrm V< V_{DS}=1\ \mathrm V.
$$
漏端耗尽区变宽会缩短沟道并增大 $I_D$。按局部近似，
$$
\lambda=\frac{\left|dX_d/dV_{DS}\right|}{L_{\mathrm{eff}}}
=\frac{0.06\ \mu\mathrm m/\mathrm V}{0.090\ \mu\mathrm m}
\approx0.67\ \mathrm{V^{-1}},\qquad
r_o\approx\frac{1}{\lambda I_D}\approx15\ \mathrm{k\Omega}.
$$

另一种可接受的解法是始终采用 $I_D=\tfrac12 k'(W/L_{\mathrm{eff}})V_{ov}^2(1+\lambda V_{DS})$，得到 $V_{ov}\approx0.20\ \mathrm V$、$g_m=2I_D/V_{ov}\approx1.0\ \mathrm{mA/V}$、$r_o=(1+\lambda V_{DS})/(\lambda I_D)\approx25\ \mathrm{k\Omega}$。

### 栅电容与栅极漏电流

饱和区中，本征沟道对 $C_{gs}$ 的贡献为 $\tfrac23 WL_{\mathrm{eff}}C_{ox}$，对 $C_{gd}$ 的贡献为零。源、漏两侧的交叠电容各为 $WC_{ol}=0.05\ \mathrm{fF}$，因此
$$
C_{gs}=\frac23 WL_{\mathrm{eff}}C_{ox}+WC_{ol}\approx0.46\ \mathrm{fF},
\qquad C_{gd}=WC_{ol}=0.05\ \mathrm{fF}.
$$
用栅面积 $WL$ 计算，
$$
I_G=J_GWL=(1.2\ \mathrm{nA}/\mu\mathrm m^2)(0.050\ \mu\mathrm m^2)
=60\ \mathrm{pA}.
$$
用有效沟道面积 $WL_{\mathrm{eff}}$ 则得 $54\ \mathrm{pA}$。

## 评分说明

- +2 分须五项都在可接受范围内。接受 $g_m=0.73$–$0.82\ \mathrm{mA/V}$ 与 $r_o=14$–$17\ \mathrm{k\Omega}$ 的组合，或在注明并一致采用 $(1+\lambda V_{DS})$ 模型时，接受 $g_m=0.95$–$1.05\ \mathrm{mA/V}$ 与 $r_o=24$–$26\ \mathrm{k\Omega}$ 的组合。接受 $C_{gs}=0.42$–$0.53\ \mathrm{fF}$（也可用版图长度 $L$）、$C_{gd}=0.05\ \mathrm{fF}$ 和 $I_G=50$–$65\ \mathrm{pA}$。
- +1 分适用于四项正确，第五项有简单漏项或计算失误的情况，例如 $C_{gs}$ 漏加交叠电容，或用沟道面积计算 $I_G$ 时出现算术失误。
- 约半数结果正确，或第五项采用错误模型给出时，得 0 分。例如，将三分之一的沟道电容计入 $C_{gd}$，得到 $C_{gd}\approx0.26\ \mathrm{fF}$，即使另列 $0.05\ \mathrm{fF}$ 作为备选值，仍得 0 分。
- 若将下列任一错误作为确定结论，扣 2 分。$I_G$ 因单位错误相差 $10^3$ 倍或更多（例如写成 $60\ \mathrm{nA}$ 或 $0.06\ \mathrm A$），使用三极区方程，把 $\lambda$ 取成 $0.06\ \mathrm{V^{-1}}$（得到 $r_o\approx167\ \mathrm{k\Omega}$），或把全部 $WLC_{ox}$ 计入 $C_{gs}$ 后又把其中一部分计入 $C_{gd}$。
