# 详细步骤 - G055

假设晶体管工作在正向有源区，采用混合 $\pi$ 小信号模型，其中 $r_b=0$，$V_T=kT/q$。发射极直接接地，信号源电压 $v_i$ 经 $R_S$ 加到基极。集电极经 $R_C$ 接到直流电源 $V_{CC}$，该电源在小信号电路中为交流地。输出 $v_o$ 为集电极对地电压。

### 第 1 步 — 增益表达式

由于 $r_b=0$，$R_S$ 与 $r_\pi$ 构成输入分压器：

$$
v_\pi=v_i\frac{r_\pi}{R_S+r_\pi}.
$$

受控电流 $g_mv_\pi$ 从集电极流向发射极。$R_C$ 和 $r_o$ 都将集电极接到交流地，因此集电极小信号电压为 $-g_mv_\pi(R_C\parallel r_o)$。由此得到

$$
\frac{v_o}{v_i}
=-\frac{r_\pi}{R_S+r_\pi}\,g_m\,(R_C\parallel r_o)
=-\frac{\beta_0(R_C\parallel r_o)}{R_S+r_\pi},
$$

这里利用了 $g_mr_\pi=\beta_0$。代入

$$
g_m=\frac{I_C}{V_T},\qquad
r_\pi=\frac{\beta_0V_T}{I_C},\qquad
r_o=\frac{V_A}{I_C},
$$

并注意

$$
R_C\parallel r_o
=\frac{R_C(V_A/I_C)}{R_C+V_A/I_C}
=\frac{R_CV_A}{V_A+I_CR_C},
$$

得到

$$
\boxed{\frac{v_o}{v_i}
=-\frac{\beta_0R_CV_AI_C}
{(V_A+I_CR_C)(I_CR_S+\beta_0V_T)}}.
$$

该式同时包含输入分压损耗和有限输出电阻造成的负载效应。

### 第 2 步 — 最优集电极电流

对正的 $I_C$，最大化增益幅值。记

$$
\left|\frac{v_o}{v_i}\right|
=\beta_0R_CV_A\,\frac{I_C}{D(I_C)},
$$

其中

$$
\begin{aligned}
D(I_C)
&=(V_A+I_CR_C)(I_CR_S+\beta_0V_T)\\
&=R_CR_SI_C^2+(V_AR_S+\beta_0V_TR_C)I_C+\beta_0V_TV_A.
\end{aligned}
$$

对 $I_C/D$ 求导：

$$
\frac{d}{dI_C}\left(\frac{I_C}{D}\right)
=\frac{D-I_CD'}{D^2}.
$$

内部最优点满足 $D=I_CD'$。代入后得到

$$
R_CR_SI_C^2+(V_AR_S+\beta_0V_TR_C)I_C+\beta_0V_TV_A
=2R_CR_SI_C^2+(V_AR_S+\beta_0V_TR_C)I_C,
$$

所以

$$
R_CR_SI_C^2=\beta_0V_TV_A.
$$

因此

$$
\boxed{I_{C,\mathrm{opt}}=\sqrt{\frac{\beta_0V_TV_A}{R_SR_C}}}.
$$

由于在该正参数模型中，增益幅值在 $I_C\to0^+$ 和 $I_C\to\infty$ 时都趋于零，该驻点是全局最大值。在最优点，

$$
\frac{R_C}{r_o}
=\frac{I_CR_C}{V_A}
=\frac{\beta_0V_T}{I_CR_S}
=\frac{r_\pi}{R_S},
$$

说明输出负载效应与输入衰减达到平衡。

### 第 3 步 — 最优点的增益

把 $I_C/D(I_C)$ 的分子和分母同时除以 $I_C$，便可用 $D(I_C)/I_C$ 表示增益幅值。

$$
\frac{I_C}{D(I_C)}=\frac{1}{D(I_C)/I_C},\qquad
\frac{D(I_C)}{I_C}
=R_CR_SI_C+V_AR_S+\beta_0V_TR_C+\frac{\beta_0V_TV_A}{I_C}.
$$

在 $I_C=I_{C,\mathrm{opt}}$ 时，由条件 $R_CR_SI_C^2=\beta_0V_TV_A$ 可知，首尾两项相等，均为 $\sqrt{\beta_0V_TV_AR_SR_C}$。因此

$$
\begin{aligned}
\frac{D(I_{C,\mathrm{opt}})}{I_{C,\mathrm{opt}}}
&=V_AR_S+\beta_0V_TR_C+2\sqrt{\beta_0V_TV_AR_SR_C}\\
&=\left(\sqrt{V_AR_S}+\sqrt{\beta_0V_TR_C}\right)^2.
\end{aligned}
$$

令

$$
x=\frac{I_{C,\mathrm{opt}}R_C}{V_A}
=\sqrt{\frac{\beta_0V_TR_C}{V_AR_S}}.
$$

将化简后的分母代入增益幅值公式，得到

$$
\boxed{\left|\frac{v_o}{v_i}\right|_{\max}
=\frac{\beta_0V_AR_C}
{\left(\sqrt{\beta_0V_TR_C}+\sqrt{V_AR_S}\right)^2}
=\frac{V_A}{V_T}\frac{x^2}{(1+x)^2}}.
$$

带符号的增益为

$$
\boxed{\left.\frac{v_o}{v_i}\right|_{\mathrm{opt}}
=-\frac{\beta_0V_AR_C}
{\left(\sqrt{\beta_0V_TR_C}+\sqrt{V_AR_S}\right)^2}}.
$$

### 第 4 步 — 增益在两端下降的原因

- $I_C$ 很小时：$r_\pi=\beta_0V_T/I_C\gg R_S$，且 $r_o=V_A/I_C\gg R_C$。因此输入分压近似为 1，集电极负载近似为 $R_C$，从而
  $$
  \frac{v_o}{v_i}\approx-g_mR_C=-\frac{I_CR_C}{V_T}.
  $$
  跨导过小，所以增益幅值近似随 $I_C$ 线性增加。

- $I_C$ 很大时：$r_\pi\ll R_S$，输入分压因子
  $r_\pi/(R_S+r_\pi)\approx\beta_0V_T/(I_CR_S)$，按 $1/I_C$ 减小。同时 $r_o=V_A/I_C\ll R_C$，所以 $R_C\parallel r_o\approx V_A/I_C$。因此增益下降并趋于零，输入衰减和输出负载变小共同造成这种下降。
