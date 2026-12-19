# 详细解答 - G053

### 1. 求有效沟道长度与氧化层电容

按题设偏置采用饱和区平方律模型。源区和漏区在栅下各横向扩散 $L_d$，因此有效沟道长度为
$$
L_{\mathrm{eff}}=L-2L_d=0.100\ \mu\mathrm m-2(0.005\ \mu\mathrm m)
=0.090\ \mu\mathrm m,\qquad \frac{W}{L_{\mathrm{eff}}}=\frac{0.50}{0.090}\approx5.56.
$$

单位面积的氧化层电容为 $C_{ox}=\varepsilon_{ox}/t_{ox}$，其中二氧化硅的介电常数为 $\varepsilon_{ox}\approx3.45\times10^{-11}\ \mathrm{F/m}$。代入 $t_{ox}=25\ \text{Å}=2.5\times10^{-9}\ \mathrm m$，得到
$$
C_{ox}=\frac{3.45\times10^{-11}\ \mathrm{F/m}}{2.5\times10^{-9}\ \mathrm m}
\approx1.38\times10^{-2}\ \mathrm{F/m^2}
=13.8\ \mathrm{fF}/\mu\mathrm m^2.
$$
工艺跨导参数为 $k'=\mu_n C_{ox}$。用 $\mu_n=390\ \mathrm{cm^2/(V\,s)}=0.0390\ \mathrm{m^2/(V\,s)}$，得 $k'\approx539\ \mu\mathrm{A}/\mathrm V^2$。

### 2. 求 $g_m$ 并验证饱和条件

定义过驱动电压 $V_{ov}=V_{GS}-V_T$，其中 $V_T$ 是固定体偏置 $V_{BS}=0$ 下的阈值电压。主解用平方律描述偏置电流，在第 3 步求输出斜率时计入沟道长度调制。在固定 $V_{DS}$ 和 $V_{BS}$ 时，
$$
I_D=\frac12 k'\frac{W}{L_{\mathrm{eff}}}V_{ov}^2,\qquad
g_m=\left.\frac{\partial I_D}{\partial V_{GS}}\right|_{V_{DS},V_{BS}}
=k'\frac{W}{L_{\mathrm{eff}}}V_{ov}.
$$
消去 $V_{ov}$ 得
$$
g_m=\sqrt{2k'\frac{W}{L_{\mathrm{eff}}}I_D}
=\sqrt{2(539\ \mu\mathrm{A}/\mathrm V^2)(5.56)(100\ \mu\mathrm A)}
\approx0.774\ \mathrm{mA/V}.
$$
由同一组方程得到 $V_{ov}=2I_D/g_m\approx0.26\ \mathrm V$，大于零且小于 $V_{DS}=1\ \mathrm V$，满足平方律模型的饱和条件。已知的 $I_D$ 可直接确定过驱动电压。

### 3. 由漏极电流的局部斜率求 $r_o$

固定 $V_{GS}$ 和 $V_{BS}$ 时，增大 $V_{DS}$ 会使漏端耗尽区变宽，导电沟道随之缩短约 $dX_d$。按平方律，在过驱动电压固定时，电流与导电沟道长度成反比。用 $L_{\mathrm{eff}}$ 作为局部估算中的沟道长度，得到
$$
\left.\frac{\partial I_D}{\partial V_{DS}}\right|_{V_{GS},V_{BS}}
\approx \frac{I_D}{L_{\mathrm{eff}}}\left|\frac{dX_d}{dV_{DS}}\right|
=\lambda I_D,\qquad
\lambda=\frac{0.06\ \mu\mathrm m/\mathrm V}{0.090\ \mu\mathrm m}
\approx0.667\ \mathrm{V^{-1}}.
$$
输出电阻是这一斜率的倒数，故
$$
r_o\approx\frac{1}{\lambda I_D}
\approx\frac{1}{(0.667\ \mathrm{V^{-1}})(100\ \mu\mathrm A)}
\approx15\ \mathrm{k\Omega}.
$$

#### 另一种平方律模型约定

也可在饱和区偏置方程中纳入因子 $1+\lambda V_{DS}\approx1.67$，并对同一个电流模型分别求两项偏导数。
$$
I_D=\frac12 k'\frac{W}{L_{\mathrm{eff}}}V_{ov}^2(1+\lambda V_{DS}),\qquad
V_{ov}=\sqrt{\frac{2I_D}{k'(W/L_{\mathrm{eff}})(1+\lambda V_{DS})}}
\approx0.20\ \mathrm V.
$$
所得过驱动电压也满足 $0<V_{ov}<V_{DS}$。固定 $V_{DS}$ 时，电流与 $V_{ov}^2$ 成正比，对栅压的偏导数为 $2I_D/V_{ov}$。线性因子 $1+\lambda V_{DS}$ 的系数为 $I_D/(1+\lambda V_{DS})$，因此电流对漏压的偏导数为 $\lambda I_D/(1+\lambda V_{DS})$。由此得到 $g_m\approx1.0\ \mathrm{mA/V}$，$r_o=(1+\lambda V_{DS})/(\lambda I_D)\approx25\ \mathrm{k\Omega}$。

### 4. 求栅电容

按常用的饱和区沟道电荷模型，反型沟道对栅源电容的贡献为 $\tfrac23 WL_{\mathrm{eff}}C_{ox}$。由于沟道在漏端夹断，在此近似下，本征沟道对栅漏电容的贡献为零。栅极与源区、漏区仍有交叠，每侧的交叠电容均为 $WC_{ol}=(0.50\ \mu\mathrm m)(0.10\ \mathrm{fF}/\mu\mathrm m)=0.050\ \mathrm{fF}$。因此
$$
\begin{aligned}
C_{gs}&=\frac23 WL_{\mathrm{eff}}C_{ox}+WC_{ol}\\
&\approx\frac23(0.50\ \mu\mathrm m)(0.090\ \mu\mathrm m)(13.8\ \mathrm{fF}/\mu\mathrm m^2)+0.050\ \mathrm{fF}
\approx0.46\ \mathrm{fF},\\
C_{gd}&=WC_{ol}=0.050\ \mathrm{fF}.
\end{aligned}
$$

### 5. 求栅极漏电流

用表中的栅极漏电流密度 $J_G$ 乘以版图栅面积 $WL$，得到
$$
I_G=J_GWL=(1.2\ \mathrm{nA}/\mu\mathrm m^2)(0.50\ \mu\mathrm m)(0.10\ \mu\mathrm m)
=0.060\ \mathrm{nA}=60\ \mathrm{pA}.
$$
按同一方法用有效沟道面积 $WL_{\mathrm{eff}}$ 估算，得到 $54\ \mathrm{pA}$。

### 结果

| 待求量 | 主解结果 |
| --- | ---: |
| $g_m$ | $0.77\ \mathrm{mA/V}$ |
| $r_o$ | $15\ \mathrm{k\Omega}$ |
| $C_{gs}$ | $0.46\ \mathrm{fF}$ |
| $C_{gd}$ | $0.05\ \mathrm{fF}$ |
| $I_G$ | $60\ \mathrm{pA}$ |
