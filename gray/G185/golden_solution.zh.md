$|p_2| \approx 4.4\times10^{10}$ rad/s，即约 7.0 GHz（由二次方程求得的精确值：$4.38\times10^{10}$ rad/s，6.97 GHz）。

- $L_{\text{eff}} = L_{\text{drwn}} - 2L_d - X_d = 1.6\ \mu\mathrm{m}$，$W/L_{\text{eff}} = 62.5$；$g_m = \sqrt{2k_n'(W/L_{\text{eff}})I_D} \approx 1.936$ mA/V（$\approx 1.94$ mA/V），$C_{gs} = \tfrac{2}{3}WL_{\text{eff}}C_{ox} \approx 74.67$ fF（$\approx 74.7$ fF），$C_{gd} = 14$ fF。
- 电路有两个左半平面极点；分母为 $1 + a_1s + a_2s^2$，其中 $a_1 = C_{gd}R_L + C_{gd}R_S + C_{gs}R_S + g_mR_LR_SC_{gd}$，$a_2 = R_LR_SC_{gd}C_{gs}$。精确关系为 $p_1p_2 = 1/a_2$、$|p_1| + |p_2| = a_1/a_2$。在极点相距很远（$|p_1| \ll |p_2|$）时，$|p_1| \approx 1/a_1$，且
  $|p_2| \approx \dfrac{a_1}{a_2} = \dfrac{1}{R_LC_{gd}} + \dfrac{1}{R_SC_{gs}} + \dfrac{1}{R_LC_{gs}} + \dfrac{g_m}{C_{gs}} \approx (1.43\times10^{10}) + (1.34\times10^{9}) + (2.68\times10^{9}) + (2.59\times10^{10}) = 4.42\times10^{10}$ rad/s。
- 按该近似，$f_2 = |p_2|/(2\pi) \approx 7.04$ GHz（精确值：$6.97$ GHz）。主极点（dominant pole）位于 $|p_1| \approx 1/a_1 = 4.32\times10^8$ rad/s（68.8 MHz；精确值：$4.37\times10^8$ rad/s，69.5 MHz），比 $|p_2|$ 低约 100 倍，因此两个极点确实相距很远，与假设一致。$|p_2|$ 超过了 $\omega_T = g_m/(C_{gs}+C_{gd}) = 2.18\times10^{10}$ rad/s（3.48 GHz）。

## 评分说明

+2：$|p_2|$ 在 $4.2\times10^{10}$ 至 $4.6\times10^{10}$ rad/s（6.7–7.3 GHz）之间，且采用 $L_{\text{eff}} = 1.6\ \mu\mathrm{m}$ 与 $C_{gs} = \tfrac{2}{3}WL_{\text{eff}}C_{ox}$，通过极点远离 / 系数比公式 $a_1/a_2$、二次方程精确求根或短路时间常数倒数之和（结果同样为 $a_1/a_2$）求得。+1：求 $|p_2|$ 的方法正确但存在轻微疏漏，例如略去较小的 $1/(R_SC_{gs})$ 与 $1/(R_LC_{gs})$ 两项（得 $\approx 4.02\times10^{10}$ rad/s，6.40 GHz）、误用 $L_{\text{drwn}} = 2\ \mu\mathrm{m}$ 而非 $L_{\text{eff}}$（得 $\approx 3.61\times10^{10}$ rad/s，5.74 GHz）、轻微算术笔误使结果仍在精确值的 $\pm 20\%$ 以内，或极点频率本身正确但存在 rad/s 与 Hz 的单位/换算疏漏。0：极点公式或二阶分母建立正确，但算术错误较大导致数值偏离超过 $20\%$；或仅给出正确的符号公式而无数值结果。−2（作为事实断言）：将 $|p_2|$ 仅取为 $1/(R_LC_{gd})$（$\approx 1.43\times10^{10}$ rad/s）、由输出侧密勒近似 $1/(R_LC_{M,\text{out}})$ 求得（$\approx 1.29\times10^{10}$ rad/s，密勒近似在次极点处失效），或取为 $\omega_T$（$\approx 2.18\times10^{10}$ rad/s）；将主极点当作次极点给出；或给出的次极点幅值低于主极点。
