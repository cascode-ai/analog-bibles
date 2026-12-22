# 详细解答 - G056

将 $I_C$ 视为可调的直流集电极电流。先用正向有源区小信号模型找出使 $|v_o/v_i|$ 最大的电流，再用该电流求直流压降和带符号的电压增益。

### 1. 将电压增益表示为 $I_C$ 的函数

图 1 中，$v_i$ 经 $R_S$ 驱动基极，发射极接地，$v_o$ 是集电极对地电压。理想电源 $V_{CC}$ 在小信号电路中视为交流地。集电极经 $R_C$ 接到电源，经 $r_o$ 接到发射极，因此小信号集电极负载为 $R_C\parallel r_o$。

在正向有源区，混合 $\pi$ 模型给出

$$
g_m=\frac{I_C}{V_T},\qquad
r_\pi=\frac{\beta_0}{g_m}=\frac{\beta_0 V_T}{I_C},\qquad
r_o\simeq\frac{V_A}{I_C}.
$$

其中 $g_m$ 为跨导，$r_\pi$ 为基极与发射极之间的小信号电阻，$r_o$ 为采用常用 Early 效应近似得到的集电极与发射极之间的输出电阻。由于 $r_b=0$，由输入回路得 $v_i=i_b(R_S+r_\pi)$、$v_\pi=i_br_\pi$，其中 $i_b$ 是小信号基极电流，$v_\pi$ 是基极相对发射极的小信号电压。受控电流 $g_mv_\pi$ 由集电极流向发射极，因此

$$
v_o=-g_mv_\pi(R_C\parallel r_o).
$$

在所用模型下，将 $g_mr_\pi=\beta_0$ 及 $R_C\parallel r_o=R_CV_A/(V_A+I_CR_C)$ 代入，得到

$$
\frac{v_o}{v_i}
=-\frac{\beta_0(R_C\parallel r_o)}{R_S+r_\pi}
=-\frac{\beta_0R_CV_AI_C}{(V_A+I_CR_C)(I_CR_S+\beta_0V_T)}.
$$

### 2. 求增益幅值的最大值

令 $D(I_C)=(V_A+I_CR_C)(I_CR_S+\beta_0V_T)$。增益幅值等于 $I_C/D(I_C)$ 乘以一个正常数。由商的求导法则得

$$
\frac{d}{d I_C}\!\left(\frac{I_C}{D(I_C)}\right)
=\frac{D(I_C)-I_C D'(I_C)}{D(I_C)^2}
=\frac{\beta_0V_TV_A-R_SR_CI_C^2}{D(I_C)^2}.
$$

当 $I_C>0$ 时，导数分子随电流增大由正变负，且只过零一次。因此在该模型下，增益幅值在过零点之前上升、之后下降。若能把直流工作点设在正向有源区，导数为零时的正根就是所求最优电流。

$$
I_{C,\mathrm{opt}}
=\sqrt{\frac{\beta_0V_TV_A}{R_SR_C}}
=\sqrt{\frac{200(0.026\,\mathrm V)(130\,\mathrm V)}
{(50\,\mathrm{k\Omega})^2}}
=\frac{26\,\mathrm V}{50\,\mathrm{k\Omega}}
=520\,\mathrm{\mu A}.
$$

### 3. 计算直流压降并核对偏置条件

从电源到集电极的唯一直流通路经过 $R_C$，所以流过它的直流电流为 $I_C$。在最优电流下，从电源到集电极的压降为

$$
V_{R_C}=I_{C,\mathrm{opt}}R_C
=(520\,\mathrm{\mu A})(50\,\mathrm{k\Omega})
=26\,\mathrm V.
$$

此时集电极直流电压为 $V_C=V_{CC}-26\,\mathrm V$。为使基极与集电极之间的结在此工作点反偏，须满足 $V_C>V_B$，其中 $V_B$ 为基极直流电压。对于图中的发射极接地电路，达到最优电流所需的电源条件为 $V_{CC}>26\,\mathrm V+V_B$。题目未指定电源电压和基极直流电压。

### 4. 计算小信号电压增益

将最优电流代入第 1 步的模型关系，得到

$$
\begin{aligned}
g_m&=\frac{520\,\mathrm{\mu A}}{26\,\mathrm{mV}}
=20\,\mathrm{mA/V},\\
r_\pi&=\frac{200}{20\,\mathrm{mA/V}}=10\,\mathrm{k\Omega},\\
r_o&\simeq\frac{130\,\mathrm V}{520\,\mathrm{\mu A}}
=250\,\mathrm{k\Omega}.
\end{aligned}
$$

在所用模型下，最优条件 $R_CR_SI_C^2=\beta_0V_TV_A$ 等价于 $R_C/r_o=r_\pi/R_S$。在求得的电流下，两边均为 $0.20$，可用来验算。由 $R_C\parallel r_o=(R_C^{-1}+r_o^{-1})^{-1}\simeq41.67\,\mathrm{k\Omega}$，代入第 1 步的增益公式得

$$
\frac{v_o}{v_i}\simeq
-\frac{200(41.67\,\mathrm{k\Omega})}{50\,\mathrm{k\Omega}+10\,\mathrm{k\Omega}}
=-138.9\approx-139.
$$

输入电压升高时，集电极电流随之增大，集电极电压下降，因此增益为负。
