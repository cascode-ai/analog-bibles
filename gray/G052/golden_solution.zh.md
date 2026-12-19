# G052 参考答案

## 参考答案

采用标准二氧化硅参数 $\varepsilon_{ox}=3.9\varepsilon_0$。由 $t_{ox}=42\ \text{\AA}=4.2\times10^{-9}\ \mathrm m$ 得
$$
C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}=8.22\ \mathrm{fF/\mu m^2},
\qquad
k'=\mu_n C_{ox}=247\ \mathrm{\mu A/V^2}.
$$
由于 $V_{BS}=0$，本计算不需要体效应修正。有效沟道长度为
$$
L_{\mathrm{eff}}=L-2L_d=0.20-2(0.01)=0.18\ \mu\mathrm m,
\qquad \frac{W}{L_{\mathrm{eff}}}=5.
$$

在求 $g_m$ 时采用不保留小信号沟道长度调制因子的平方律饱和模型，
$$
g_m=\sqrt{2k'(W/L_{\mathrm{eff}})I_D}
=\sqrt{2(247\ \mathrm{\mu A/V^2})(5)(100\ \mathrm{\mu A})}
=497\ \mathrm{\mu A/V}\approx0.50\ \mathrm{mA/V}.
$$
因此 $V_{ov}=2I_D/g_m\approx0.40\ \mathrm V$，且 $V_{DS}=1\ \mathrm V>V_{ov}$，器件确实处于饱和区。

沟道长度调制参数和输出电阻为
$$
\lambda=\frac{|dX_d/dV_{DS}|}{L_{\mathrm{eff}}}
=\frac{0.028}{0.18}=0.156\ \mathrm{V^{-1}},
\qquad
r_o=\frac{1}{\lambda I_D}\approx64\ \mathrm{k\Omega}.
$$
若保留有限偏置下的分子 $1+\lambda V_{DS}$，则 $r_o\approx74\ \mathrm{k\Omega}$。

在饱和区，按通常的 Meyer 分配，沟道电荷对 $C_{gs}$ 的贡献为 $\tfrac23WL_{\mathrm{eff}}C_{ox}$，对 $C_{gd}$ 的贡献为零。两侧交叠电容均为 $WC_{ol}$：
$$
WC_{ol}=(0.9)(0.36)=0.324\ \mathrm{fF},
$$
$$
C_{gs}=\frac23(0.9)(0.18)(8.22)+0.324
=1.21\ \mathrm{fF},
\qquad
C_{gd}=0.324\ \mathrm{fF}\approx0.32\ \mathrm{fF}.
$$

## 评分说明

- 四项全对合计得 +2 分。常规范围为 $g_m=470$–$560\ \mathrm{\mu A/V}$、$r_o=58$–$78\ \mathrm{k\Omega}$、包含交叠项的 $C_{gs}=1.10$–$1.35\ \mathrm{fF}$，以及 $C_{gd}=0.30$–$0.35\ \mathrm{fF}$。
- 恰有三项正确得 +1 分。例如，其余三项均正确时，漏掉 $C_{gs}$ 的交叠项而得到约 $0.89\ \mathrm{fF}$，或用 $WL_dC_{ox}$ 代替题给交叠电容而得到 $C_{gd}\approx0.07\ \mathrm{fF}$，均属此档。
- 恰有两项正确得 0 分。
- 若将下列任一错误当作正确结论，记 −2 分。
    - 在 $V_{DS}>V_{ov}$ 时使用三极管区方程。
    - 令 $C_{gs}=WLC_{ox}$，同时令 $C_{gd}$ 也包含半个沟道电容。
    - 未将表给变化率除以沟道长度，直接取 $\lambda=0.028\ \mathrm{V^{-1}}$，得到 $r_o=1/(\lambda I_D)\approx357\ \mathrm{k\Omega}$。
    - 单位错误导致结果偏离数个数量级。
- 允许用版图沟道长度 $L=0.20\ \mathrm{\mu m}$ 作为 $L_{\mathrm{eff}}$。用此长度且省略 $1+\lambda V_{DS}$ 因子时，$g_m\approx471\ \mathrm{\mu A/V}$、$r_o\approx71\ \mathrm{k\Omega}$、$C_{gs}\approx1.31\ \mathrm{fF}$。保留或省略 $1+\lambda V_{DS}$ 因子的两种约定均可接受。
- $r_o\approx81.4\ \mathrm{k\Omega}$ 作为可接受的特例，条件是解答明确取版图长度为 $L_{\mathrm{eff}}=0.20\ \mathrm{\mu m}$，算得 $\lambda=(0.028\ \mathrm{\mu m/V})/(0.20\ \mathrm{\mu m})=0.14\ \mathrm{V^{-1}}$，并在 $r_o=(1+\lambda V_{DS})/(\lambda I_D)$ 中保留该因子。
