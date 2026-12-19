# 详细步骤 - G052

本计算采用有效沟道长度 $L_{\mathrm{eff}}$ 的长沟道平方律模型、饱和区通常使用的 Meyer 电容分配，以及表 2.5 给出的沟道长度调制速率。题目给出 $V_{BS}=0$，因此不需要体效应修正。栅氧电容采用教材中的标准参数 $\varepsilon_{ox}=3.9\varepsilon_0$。

### 第 1 步 — 由栅氧数据求 $C_{ox}$ 和 $k'$

先换算栅氧厚度：
$$
t_{ox}=42\ \text{\AA}=4.2\times10^{-9}\ \mathrm m.
$$
取 $\varepsilon_0=8.854\times10^{-12}\ \mathrm{F/m}$，则
$$
\varepsilon_{ox}=3.9\varepsilon_0=3.45\times10^{-11}\ \mathrm{F/m}.
$$
所以
$$
C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}
=\frac{3.45\times10^{-11}}{4.2\times10^{-9}}
=8.22\times10^{-3}\ \mathrm{F/m^2}
=8.22\ \mathrm{fF/\mu m^2}.
$$
工艺跨导参数为
$$
k'=\mu_n C_{ox}
=(0.030\ \mathrm{m^2/V\,s})(8.22\times10^{-3}\ \mathrm{F/m^2})
=2.47\times10^{-4}\ \mathrm{A/V^2}
=247\ \mathrm{\mu A/V^2}.
$$
由于 $I_D$、$V_{BS}$ 和工艺数据已经给出了本计算所需的工作点模型，衬底掺杂和阈值调整注入数据不需要另外用于这四个小信号量。

### 第 2 步 — 有效沟道长度和宽长比

源、漏区分别在栅下横向扩散 $L_d$，因此
$$
L_{\mathrm{eff}}=L-2L_d
=0.20-2(0.01)=0.18\ \mu\mathrm m,
\qquad
\frac{W}{L_{\mathrm{eff}}}=\frac{0.90}{0.18}=5.
$$

### 第 3 步 — 过驱动电压和跨导

对饱和区，先在电流方程中不保留可选的有限偏置沟道长度调制因子：
$$
I_D=\frac12 k'\frac{W}{L_{\mathrm{eff}}}V_{ov}^2,
\qquad
g_m=\frac{\partial I_D}{\partial V_{GS}}
=k'\frac{W}{L_{\mathrm{eff}}}V_{ov}.
$$
消去 $V_{ov}$ 得
$$
g_m=\sqrt{2k'(W/L_{\mathrm{eff}})I_D}.
$$
代入数值：
$$
g_m=\sqrt{2(247\ \mathrm{\mu A/V^2})(5)(100\ \mathrm{\mu A})}
=497\ \mathrm{\mu A/V}
\approx0.50\ \mathrm{mA/V}.
$$
相应的过驱动电压为
$$
V_{ov}=\frac{2I_D}{g_m}
=\frac{200\ \mathrm{\mu A}}{497\ \mathrm{\mu A/V}}
\approx0.40\ \mathrm V.
$$
饱和判据为 $V_{DS}\ge V_{ov}$。这里 $1.0\ \mathrm V>0.40\ \mathrm V$，所以原先采用的有源区模型自洽。

若在电流方程中保留 $1+\lambda V_{DS}$，使用第 4 步的 $\lambda=0.156\ \mathrm{V^{-1}}$，该因子为 $1.156$，得到约 $V_{ov}=0.375\ \mathrm V$ 和 $g_m=0.534\ \mathrm{mA/V}$。这仍在认可的建模范围内，上面的数值是本题采用的主约定。

### 第 4 步 — 沟道长度调制和 $r_o$

表中给出的是漏端耗尽区宽度对漏源电压的变化率，因此归一化的沟道长度调制参数为
$$
\lambda=\frac{|dX_d/dV_{DS}|}{L_{\mathrm{eff}}}
=\frac{0.028\ \mu\mathrm m/\mathrm V}{0.18\ \mu\mathrm m}
=0.156\ \mathrm{V^{-1}}.
$$
采用通常的小信号近似 $g_o=\lambda I_D$，有
$$
r_o=\frac{1}{g_o}=\frac{1}{\lambda I_D}
=\frac{1}{(0.156\ \mathrm{V^{-1}})(100\ \mathrm{\mu A})}
\approx64\ \mathrm{k\Omega}.
$$
若有限偏置电流写成 $I_D(1+\lambda V_{DS})$，相应的微分电阻为
$$
r_o=\frac{1+\lambda V_{DS}}{\lambda I_D}
=\frac{1.156}{(0.156)(100\ \mathrm{\mu A})}
\approx74\ \mathrm{k\Omega}.
$$

### 第 5 步 — 栅电容

在饱和区，Meyer 电荷分配把沟道电容的 $\tfrac23$ 分给源端，把沟道对漏端的电容取为零。任一侧的交叠电容为
$$
C_{\mathrm{ov}}=WC_{ol}
=(0.90\ \mu\mathrm m)(0.36\ \mathrm{fF/\mu m})
=0.324\ \mathrm{fF}.
$$
因此
$$
C_{gs}=\frac23WL_{\mathrm{eff}}C_{ox}+C_{\mathrm{ov}}
$$
以及
$$
C_{gd}=C_{\mathrm{ov}}.
$$
数值为
$$
\frac23(0.90)(0.18)(8.22)=0.888\ \mathrm{fF},
$$
所以
$$
C_{gs}=0.888+0.324=1.21\ \mathrm{fF},
\qquad
C_{gd}=0.324\ \mathrm{fF}\approx0.32\ \mathrm{fF}.
$$

### 第 6 步 — 最终结果

$$
\boxed{g_m\approx0.50\ \mathrm{mA/V}},\qquad
\boxed{r_o\approx64\ \mathrm{k\Omega}},
$$
$$
\boxed{C_{gs}\approx1.21\ \mathrm{fF}},\qquad
\boxed{C_{gd}\approx0.32\ \mathrm{fF}}.
$$
采用有限偏置沟道长度调制约定时，可得到 $g_m\approx0.534\ \mathrm{mA/V}$ 和 $r_o\approx74\ \mathrm{k\Omega}$。
