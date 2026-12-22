# G055 参考答案

## 参考答案

采用正向有源区的混合 $\pi$ 小信号模型。发射极为交流地，$r_b=0$，以下电阻和电流均取正值。

$$
\frac{v_o}{v_i}
= -\frac{r_\pi}{R_S+r_\pi}\,g_m\,(R_C\parallel r_o)
= -\frac{\beta_0(R_C\parallel r_o)}{R_S+r_\pi}
= -\frac{\beta_0R_CV_AI_C}{(V_A+I_CR_C)(I_CR_S+\beta_0V_T)},
$$

其中 $g_m=I_C/V_T$、$r_\pi=\beta_0V_T/I_C$、$r_o=V_A/I_C$。

最优电流为

$$
I_{C,\mathrm{opt}}=\sqrt{\frac{\beta_0V_TV_A}{R_SR_C}},
$$

并且满足 $R_C/r_o=r_\pi/R_S$。

在该电流下，增益幅值为

$$
\left|\frac{v_o}{v_i}\right|_{\max}
=\frac{\beta_0V_AR_C}
{\left(\sqrt{\beta_0V_TR_C}+\sqrt{V_AR_S}\right)^2}
=\frac{V_A}{V_T}\frac{x^2}{(1+x)^2},
$$

其中

$$
x=\frac{I_{C,\mathrm{opt}}R_C}{V_A}
=\sqrt{\frac{\beta_0V_TR_C}{V_AR_S}}.
$$

有符号的电压增益是上述幅值的负值，因为共射级反相。

优化时写成

$$
\left|\frac{v_o}{v_i}\right|
=\beta_0R_CV_A\frac{I_C}{D(I_C)},
$$

其中

$$
D(I_C)=R_CR_SI_C^2+(V_AR_S+\beta_0V_TR_C)I_C+\beta_0V_TV_A.
$$

令导数为零，得到 $D=I_CD'$，因此

$$
R_CR_SI_C^2=\beta_0V_TV_A,
$$

从而得到上述 $I_{C,\mathrm{opt}}$。

当 $I_C$ 很小时，$r_\pi\gg R_S$ 且 $r_o\gg R_C$，因此 $v_o/v_i\approx-g_mR_C=-I_CR_C/V_T$。此时跨导过小，增益幅值与 $I_C$ 成正比。当 $I_C$ 很大时，$r_\pi\ll R_S$，输入分压只提供与 $1/I_C$ 成正比的因子。同时 $r_o=V_A/I_C$ 变得小于 $R_C$，所以 $R_C\parallel r_o$ 也近似按 $1/I_C$ 减小。这些效应使增益幅值下降。

## 评分说明

四部分等权计分：①增益表达式；② $I_{C,\mathrm{opt}}$；③低电流和高电流下的定性解释；④最优点的增益。四部分全部正确得 +2。允许任何代数等价形式，只要说明 $r_\pi$、$g_m$ 和 $r_o$ 对 $I_C$ 的依赖，也允许保留这些量的形式。小错误例如漏写增益符号，或只给出在 $I_{C,\mathrm{opt}}$ 处取值的 $-\beta_0(R_C\parallel r_o)/(R_S+r_\pi)$ 而未化简，得 +1。约有一半小问正确得 0。若把最优电流写成缺少 $\beta_0$ 的 $\sqrt{V_AV_T/(R_SR_C)}$，声称增益随 $I_C$ 单调增加，在本题要求有限最优值时忽略 $r_o$ 进行优化，或把高电流下降仅归因于晶体管饱和，并将其作为确定事实，则得 −2 分。
