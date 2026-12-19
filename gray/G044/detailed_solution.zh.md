# 详细步骤 - G044

在 $g_m$、$g_{mb}$ 和 $r_o$ 的平方律表达式中使用有效沟道长度；栅电容取饱和区的沟道电荷贡献加上交叠电容；源、漏结电容由其面积和场氧周长，在反偏 $V_{SB}=1$ V 和 $V_{DB}=V_{DS}+V_{SB}=3$ V 下计算。

### 第 1 步 — 版图尺寸和工艺常数

由版图可读出版图栅长 1 μm、沟道宽度 10 μm，栅两侧的扩散区各长 1 μm。饱和区的有效长度为 $L_{\mathrm{drwn}}-2L_d-X_d$，$X_d$ 为漏端耗尽导致的额外横向缩短。一阶数值估算中在长度里取 $X_d\simeq0$，计算输出电导时则保留其局部导数。原表给出的是局部斜率，未指定 $X_d$ 的绝对值。若另行估算 $X_d$，可在下式代入相应的有效长度。固定漏电流时，平方律的 $g_m$ 与有效长度的平方根成反比。局部斜率不变时，$r_o$ 与有效长度成正比，$C_{gs}$ 的沟道贡献也是如此。

取 $\epsilon_{ox}=3.9\epsilon_0\approx3.45\times10^{-13}\ \mathrm{F/cm}$、$t_{ox}=80$ Å，
$$
C_{ox}=\frac{\epsilon_{ox}}{t_{ox}}=4.32\times10^{-7}\ \mathrm{F/cm^2}=4.32\ \mathrm{fF/\mu m^2},\qquad
k'=\mu_nC_{ox}\approx194\ \mu\mathrm{A/V^2}.
$$

$$
L_{\text{eff}}\simeq L_{\text{drwn}}-2L_d=1\ \mu\mathrm m-2(0.09\ \mu\mathrm m)=0.82\ \mu\mathrm m,\qquad \frac W{L_{\text{eff}}}=\frac{10}{0.82}=12.2 .
$$

### 第 2 步 — $g_m$、$g_{mb}$ 和 $r_o$

由 $I_D=\tfrac12k'(W/L)V_{ov}^2$，$g_m=k'(W/L)V_{ov}=\sqrt{2k'(W/L)I_D}$：

$$
g_m=\sqrt{2(194\ \mu\mathrm{A/V^2})(12.2)(20\ \mu\mathrm A)}=308\ \mu\mathrm{A/V},\qquad V_{ov}=\frac{2I_D}{g_m}=0.13\ \mathrm V
$$

因为 $V_{ov}=0.13$ V 低于 $V_{DS}=2$ V，饱和区假设成立。若平方律电流保留常数 $\lambda$ 模型的乘因子 $1+\lambda V_{DS}$，对应的 $g_m$ 约为 315 μA/V。

按背景掺杂估算体效应，取 $\epsilon_{Si}\approx1.03\times10^{-12}\ \mathrm{F/cm}$、$q=1.6\times10^{-19}\ \mathrm C$、$V_T=26$ mV 和 $n_i=1.5\times10^{10}\ \mathrm{cm^{-3}}$。可得 $\gamma=\sqrt{2q\epsilon_{Si}N_A}/C_{ox}=0.094\ \mathrm{V^{1/2}}$ 和 $2\phi_f=2V_T\ln(N_A/n_i)=0.66$ V。体跨导幅值为 $g_{mb}=\chi g_m$，其中 $\chi=\partial V_t/\partial V_{SB}$。

$$
\chi=\frac{\gamma}{2\sqrt{2\phi_f+V_{SB}}}=\frac{0.094\ \mathrm{V^{1/2}}}{2\sqrt{1.66\ \mathrm V}}=0.036,\qquad g_{mb}=(0.036)(308\ \mu\mathrm{A/V})=11.2\ \mu\mathrm{A/V}.
$$

若计入纵向箱形注入，令 $X_i$ 深度以内的净受主浓度为 $N_1=N_A+N_{si}$，下方为 $N_2=N_A$。耗尽区到达注入层底部所需的电势为 $qN_1X_i^2/(2\epsilon_{Si})\approx0.90$ V。工作点的耗尽电势 $2\phi_f+V_{SB}=1.66$ V 高于此值，故耗尽边界已进入衬底。设纵向耗尽深度为 $w_b$，用耗尽电荷的一阶矩求电势，
$$
2\phi_f+V_{SB}=\frac{q}{2\epsilon_{Si}}\left[N_1X_i^2+N_2(w_b^2-X_i^2)\right],\qquad w_b\approx0.47\ \mu\mathrm m .
$$
将该电势和单位面积耗尽电荷 $q[N_1X_i+N_2(w_b-X_i)]$ 分别对 $w_b$ 求导，得 $\chi=\epsilon_{Si}/(C_{ox}w_b)\approx0.050$。在相同沟道长度近似下，$g_{mb}\approx15.5\ \mu\mathrm{A/V}$。

输出电阻按下式计算。

$$
\lambda=\frac{dX_d/dV_{DS}}{L_{\text{eff}}}=\frac{0.02\ \mu\mathrm m/\mathrm V}{0.82\ \mu\mathrm m}=0.0244\ \mathrm{V^{-1}},\qquad r_o=\frac1{\lambda I_D}=\frac1{(0.0244\ \mathrm{V^{-1}})(20\ \mu\mathrm A)}=2.05\ \mathrm{M\Omega}
$$

（用 $(1+\lambda V_{DS})/(\lambda I_D)$ 时为 2.15 MΩ）。

### 第 3 步 — 栅电容

饱和区中沟道电荷给 $C_{gs}$ 贡献 $\tfrac23WL_{\text{eff}}C_{ox}$，对 $C_{gd}$ 没有贡献；两侧各加交叠电容 $WC_{ol}=(10\ \mu\mathrm m)(0.35\ \mathrm{fF/\mu m})=3.5$ fF：

$$
C_{gs}=\frac23(10\ \mu\mathrm m)(0.82\ \mu\mathrm m)(4.32\ \mathrm{fF/\mu m^2})+3.5\ \mathrm{fF}=23.6+3.5=27.1\ \mathrm{fF},\qquad C_{gd}=3.5\ \mathrm{fF}.
$$

### 第 4 步 — 结电容

每个扩散区的底面积为 $1\times10=10\ \mu$m²，得 $C_{j0}A=2.0$ fF；与场氧相邻的周长为 $10+1+1=12\ \mu$m（栅下的边不计），得 $C_{jsw0}P=14.4$ fF。取梯度系数 0.5 和 0.4，

$$
C=\frac{C_{j0}A}{(1+V_R/\psi_0)^{0.5}}+\frac{C_{jsw0}P}{(1+V_R/\psi_0)^{0.4}} .
$$

源极 $V_{SB}=1$ V，$1+1/0.7=2.43$：

$$
C_{sb}=\frac{2.0\ \mathrm{fF}}{2.43^{0.5}}+\frac{14.4\ \mathrm{fF}}{2.43^{0.4}}=1.28+10.1=11.4\ \mathrm{fF}.
$$

漏极 $V_{DB}=3$ V，$1+3/0.7=5.29$：$C_{db}=0.87+7.4=8.3$ fF。若计入全部 22 µm 周长，则分别为 19.8 fF 和 14.4 fF。上述估算只计入源、漏扩散区的结电容，忽略沟道与衬底之间的耗尽层电容。

### 第 5 步 — 小结

| 参数 | 数值 |
|---|---|
| $g_m$ | 308 µA/V |
| $g_{mb}$ | 11.2 µA/V（背景掺杂）或 15.5 µA/V（箱形注入） |
| $r_o$ | 2.05 MΩ |
| $C_{gs}$ | 27.1 fF |
| $C_{gd}$ | 3.5 fF |
| $C_{sb}$ | 11.4 fF |
| $C_{db}$ | 8.3 fF |
