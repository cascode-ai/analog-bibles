# 详细步骤 - G071

图 1 中，$Q_1$ 的集电极接 $+15$ V，$Q_2$ 的集电极通过 $R_C=10 \mathrm{k\Omega}$ 接到 $+15$ V，两个发射极相连，$Q_2$ 的基极接地。由于 $v_i$ 的直流值为零，$Q_1$ 的基极直流电位也为地。采用正向放大区 hybrid-$\pi$ 模型，并忽略 $r_o$、$r_\mu$ 和 $r_b$。

### 1. 直流偏置和小信号参数

公共发射极节点的电位近似为

$$
V_E=-V_{BE(\mathrm{on})}=-0.7 \mathrm V.
$$

因此尾电流以及每个晶体管的电流为

$$
I_{\mathrm{TAIL}}=\frac{(-0.7)-(-15)}{10 \mathrm{k\Omega}}
=1.43 \mathrm{mA},
\qquad
I_E=\frac{I_{\mathrm{TAIL}}}{2}=0.715 \mathrm{mA}.
$$

使用题给 $\beta_F=\beta_0=200$，有

$$
I_C=\frac{\beta_0}{\beta_0+1}I_E
=\frac{200}{201}(0.715 \mathrm{mA})
=0.711 \mathrm{mA},
$$

$$
g_m=\frac{I_C}{V_T}
=\frac{0.711 \mathrm{mA}}{26 \mathrm{mV}}
=27.4 \mathrm{mS},
\qquad
r_\pi=\frac{\beta_0}{g_m}=7.31 \mathrm{k\Omega}.
$$

后面要用到 $Q_2$ 基极接交流地时的发射极输入电阻

$$
r_e=\frac{r_\pi}{\beta_0+1}=36.4 \Omega.
$$

偏置验算为

$$
V_{C2}=15-(0.711 \mathrm{mA})(10 \mathrm{k\Omega})
=7.89 \mathrm V,
\qquad
V_{CE2}=V_{C2}-V_E=8.59 \mathrm V.
$$

所以 $Q_2$ 确实处于正向放大区。

### 2. 总输入电阻

在公共发射极节点，$Q_1$ 所见的并联负载为

$$
R_L=R_{\mathrm{TAIL}}\parallel r_{e2}
=10 \mathrm{k\Omega}\parallel 36.4 \Omega.
$$

发射极负载反映到 $Q_1$ 基极时乘以 $\beta_0+1$，因此

$$
R_i=r_{\pi1}+(\beta_0+1)R_L.
$$

代入数值，

$$
R_i=7.31 \mathrm{k\Omega}
+201(10 \mathrm{k\Omega}\parallel 36.4 \Omega)
\approx 7.31 \mathrm{k\Omega}+7.28 \mathrm{k\Omega}
=\boxed{14.6 \mathrm{k\Omega}}.
$$

由于接地基极的 $Q_2$ 具有很低的发射极电阻，它主导了并联负载，所以结果接近 $2r_\pi$，而不是接近 $(\beta_0+1)R_{\mathrm{TAIL}}$。

### 3. 电压增益

设公共发射极节点的小信号电压为 $v_e$。流入该节点的 $Q_1$ 发射极电流为

$$
i_{e1}=\frac{\beta_0+1}{r_\pi}(v_i-v_e).
$$

经 $Q_2$ 和尾电阻流出的电流分别为

$$
i_{e2}=\frac{\beta_0+1}{r_\pi}v_e,
\qquad
i_{\mathrm{TAIL,ac}}=\frac{v_e}{R_{\mathrm{TAIL}}}.
$$

对该节点列 KCL：

$$
\frac{\beta_0+1}{r_\pi}(v_i-v_e)
=
\frac{\beta_0+1}{r_\pi}v_e+\frac{v_e}{R_{\mathrm{TAIL}}},
$$

因此

$$
\frac{v_e}{v_i}
=
\frac{(\beta_0+1)/r_\pi}
{2(\beta_0+1)/r_\pi+1/R_{\mathrm{TAIL}}}
=
\frac{27.50 \mathrm{mS}}
{55.00 \mathrm{mS}+0.100 \mathrm{mS}}
=0.4991.
$$

对于 $Q_2$，其基极为交流地，所以 $v_{be2}=-v_e$。集电极信号电流为

$$
i_{c2}=g_mv_{be2}=-g_mv_e.
$$

电源是交流地，因此输出端的电压为

$$
v_o=-i_{c2}R_C=g_mR_Cv_e.
$$

从而

$$
\frac{v_o}{v_i}
=g_mR_C\frac{v_e}{v_i}
=(27.4 \mathrm{mS})(10 \mathrm{k\Omega})(0.4991)
\approx\boxed{+137}.
$$

增益为正，因为 $v_i$ 上升会使 $v_e$ 上升，$Q_2$ 的集电极电流减小，其集电极电压 $v_o$ 随之升高。

### 4. 输出电阻

令 $v_i=0$，于是信号源和 $Q_1$ 基极均为交流地。忽略 $r_o$ 时，$Q_2$ 的集电极电流源不随集电极电压变化。由输出端看进去只剩连接到交流地的 $R_C$：

$$
\boxed{R_o=R_C=10 \mathrm{k\Omega}}.
$$
