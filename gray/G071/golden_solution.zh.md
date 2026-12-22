# 参考答案 - G071

## 参考答案

按图 1 的拓扑，两个基极的直流电位均为地，两个发射极相连并接到 $10 \mathrm{k\Omega}$ 尾电阻，$Q_2$ 的集电极通过 $R_C=10 \mathrm{k\Omega}$ 接到 $+15$ V。采用正向放大区 hybrid-$\pi$ 模型，并忽略 $r_o,r_\mu,r_b$，有

$$
I_E=\frac{15-0.7}{2(10 \mathrm{k\Omega})}=0.715 \mathrm{mA},\quad
I_C=\frac{200}{201}I_E=0.711 \mathrm{mA},
$$

$$
g_m=\frac{I_C}{V_T}=27.4 \mathrm{mS},\quad
r_\pi=\frac{\beta_0}{g_m}=7.31 \mathrm{k\Omega},\quad
r_e=\frac{r_\pi}{\beta_0+1}=36.4 \Omega.
$$

输入电阻、电压增益和输出电阻分别为

$$
R_i=r_\pi+(\beta_0+1)(R_{\mathrm{TAIL}}\parallel r_e)
=7.31 \mathrm{k\Omega}+201(10 \mathrm{k\Omega}\parallel 36.4 \Omega)
\approx 14.6 \mathrm{k\Omega},
$$

$$
\frac{v_e}{v_i}
=\frac{(\beta_0+1)/r_\pi}{2(\beta_0+1)/r_\pi+1/R_{\mathrm{TAIL}}}
=0.499,
\qquad
\frac{v_o}{v_i}=g_mR_C\frac{v_e}{v_i}\approx+137,
$$

$$
R_o=R_C=10 \mathrm{k\Omega}.
$$

增益为同相。$Q_2$ 的直流集电极电压约为 $7.89$ V，因此 $V_{CE2}\approx 8.59$ V，正向放大区假设自洽。

## 评分说明

+2 分：三个结果均在以下范围内，$R_i=14\text{--}15.2 \mathrm{k\Omega}$，$v_o/v_i=+132\text{--}+140$，以及 $R_o=10 \mathrm{k\Omega}$。

+1 分：增益幅值正确，但正号错误或未写出，另外两个结果正确。

允许用 $I_C\approx  I_E$ 的近似并得出 $g_m\approx 27.5 \mathrm{mS}$、$R_i\approx 2r_\pi\approx 14.5 \mathrm{k\Omega}$、$v_o/v_i\approx +137.5$，仍可得满分。

若明确断言 $v_o/v_i\approx  g_mR_C\approx 274$、把电路当作共射级而得到负增益、取 $R_i=r_\pi$、取 $R_i\approx (\beta_0+1)R_{\mathrm{TAIL}}\approx 2 \mathrm{M\Omega}$，或给出非 $10 \mathrm{k\Omega}$ 的输出电阻，扣 2 分。
