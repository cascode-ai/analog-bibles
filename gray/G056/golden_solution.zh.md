# 参考答案 - G056

### 最优集电极电流

图 1 中发射极接地，采用正向有源区小信号模型，令 $r_b=0$、$r_\pi=\beta_0V_T/I_C$、$r_o\simeq V_A/I_C$。输入电流为 $v_i/(R_S+r_\pi)$，集电极的小信号负载为 $R_C\parallel r_o$。因此

$$
\frac{v_o}{v_i}
=-\frac{\beta_0(R_C\parallel r_o)}{R_S+r_\pi}
=-\frac{\beta_0 R_C V_A I_C}
{(V_A+I_CR_C)(I_CR_S+\beta_0V_T)}.
$$

当 $I_C>0$ 时，增益幅值对 $I_C$ 的导数与 $\beta_0V_TV_A-R_SR_CI_C^2$ 同号，在下列电流处由正变负。

$$
I_{C,\mathrm{opt}}=\sqrt{\frac{\beta_0V_TV_A}{R_SR_C}}
=\frac{26\,\mathrm V}{50\,\mathrm{k\Omega}}
=520\,\mathrm{\mu A}.
$$

### $R_C$ 上的直流压降

$$
V_{R_C}=I_{C,\mathrm{opt}}R_C
=(520\,\mathrm{\mu A})(50\,\mathrm{k\Omega})=26\,\mathrm V.
$$

在此偏置下，集电极电压为 $V_{CC}-26\,\mathrm V$。该电压须高于基极直流电压，使基极与集电极之间的结保持反偏。

### 电压增益

在最优电流下，由模型关系得 $r_\pi=10\,\mathrm{k\Omega}$、$r_o\simeq250\,\mathrm{k\Omega}$。于是 $R_C\parallel r_o=(R_C^{-1}+r_o^{-1})^{-1}\simeq41.67\,\mathrm{k\Omega}$。代入前述增益公式得

$$
\frac{v_o}{v_i}\simeq
-\frac{200(41.67\,\mathrm{k\Omega})}{50\,\mathrm{k\Omega}+10\,\mathrm{k\Omega}}
=-138.9\approx-139.
$$

## 评分说明

- +2 分。$I_C\approx520\,\mathrm{\mu A}$、压降约为 $26\,\mathrm V$、增益约为 $-139$。增益幅值在 135 至 143 之间均可接受。只有说明了反相或反相显而易见时，才可省略负号。
- +1 分。电流和压降正确，增益有算术失误。用 $\beta_0+1$ 代替 $\beta_0$ 且计算结果一致，也给 +1 分。
- 0 分。方法正确，但三项结果中有两项因失误而出错。
- −2 分。将下列任一错误结果作为确定结论给出。用错误公式求出最优电流，例如忽略 $r_o$ 后增益幅值单调上升且无有限最优点，却仍给出最优电流。因公式错误使增益偏差超过约 10%。用错误电流计算压降。
