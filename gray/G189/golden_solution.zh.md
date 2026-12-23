# 参考答案 - G189

每个晶体管（偏置在饱和区）：$I_D = I_{SS}/2 = 0.5$ mA，$W/L_{\text{eff}} = 62.5$，$g_m = \sqrt{2k_n'(W/L_{\text{eff}})I_D} = 1.94$ mA/V（未舍入值 $1.936$ mA/V），$C_{gs} = \tfrac{2}{3}WL_{\text{eff}}C_{ox} = 74.7$ fF（$74.67$ fF），$C_{gd} = 14$ fF。

- 差模增益：$A_{dm}(s) \approx \dfrac{-g_mR_L}{1 + s/\omega_{p,dm}}$，其中低频增益 $A_{dm}(0) = -g_mR_L = -5.81$（$15.3$ dB），输入端密勒极点 $\omega_{p,dm} = 1/\{R_S[C_{gs} + C_{gd}(1 + g_mR_L)]\} = 1/(5\ \mathrm{k\Omega}\times170\ \mathrm{fF}) = 1.18\times10^9$ rad/s（$f_{p,dm} \approx 187$ MHz；精确主极点 / $-3$ dB 频率 $\approx 182$ MHz）。因此 $|A_{dm}|$ 在 $10$ kHz–$20$ MHz 范围内保持平坦，为 $15.3$ dB（$20$ MHz 处为 $15.2$ dB，仅下降 $0.05$ dB）。
- 共模增益：尾电流源阻抗为 $Z_T = R_T \parallel (1/sC_T) = R_T/(1 + sR_TC_T)$，共模半边电路（half circuit）中源极到地接 $2Z_T = 2R_T \parallel \bigl(1/(sC_T/2)\bigr) = 2R_T/(1 + sR_TC_T)$：
  $$A_{cm}(s) \approx -\frac{g_mR_L}{1 + 2g_mZ_T} = -\frac{g_mR_L(1 + sR_TC_T)}{1 + 2g_mR_T + sR_TC_T} \approx -\frac{R_L}{2Z_T} = -\frac{R_L}{2R_T}(1 + sR_TC_T),$$
  由于在 $10$ kHz–$20$ MHz 内始终满足 $2g_m|Z_T| \ge 15.4 \gg 1$，该近似成立。低频值 $-R_L/(2R_T) = -0.0050$（$-46.0$ dB）；零点位于 $f_z = 1/(2\pi R_TC_T) = 265$ kHz，在此之上 $|A_{cm}|$ 以 $+20$ dB/十倍频上升：$1$ MHz 处 $\approx 0.019$（$-34.3$ dB），$10$ MHz 处 $\approx 0.19$（$-14.6$ dB），$20$ MHz 处 $\approx 0.37$（$-8.6$ dB）。（其余高频极点均在 $200$ MHz 以上；$C_{gd}$ 馈通对零点的移动可以忽略，仅移至 $\approx 269$ kHz。）
- 共模抑制比：$\mathrm{CMRR}(j\omega) = |A_{dm}/A_{cm}| \approx \left|1 + \dfrac{2g_mR_T}{1 + j\omega R_TC_T}\right| \approx \dfrac{2g_mR_T}{|1 + j\omega R_TC_T|}$：低频时为 $1162$（$61.3$ dB；精确值 $1163$），在 $265$ kHz 以上以 $-20$ dB/十倍频下降：$1$ MHz 处 $\approx 302$（$49.6$ dB），$10$ MHz 处 $\approx 31.2$（$29.9$ dB），$20$ MHz 处 $\approx 15.5$（$23.8$ dB）。

![10 kHz 至 20 MHz 对数频率坐标下以 dB 表示的幅频曲线：15.3 dB 平坦的差模增益，在 265 kHz 零点以上从 −46.0 dB 上升的共模增益，以及从 61.3 dB 下降的 CMRR](/q/G189/solution-curves.zh.svg)

## 评分说明

三个量权重相等。+2：$A_{dm} \approx -5.8$（15.3 dB）在频带内平坦（其极点在 180–190 MHz 附近），$|A_{cm}| \approx 0.005$（−46 dB）在约 265 kHz 以上以 +20 dB/十倍频上升至 20 MHz 处约 −8.5 dB，CMRR $\approx 61$ dB 在约 265 kHz 以上以 −20 dB/十倍频下降至 20 MHz 处约 24 dB；各项数值在 ±1.5 dB 以内。+1：所有曲线形状和转折频率正确，但其中一项幅度因小失误而偏离；或共模零点偏离 2 倍（$R_T$ 或 $C_T$ 的加倍/减半出错），其余全部正确。0：三个量中有两个正确。−2（作为事实断言）：共模增益随频率下降或保持平坦，CMRR 随频率上升，或因建模错误将差模极点落入频带内（例如把 $C_T$ 或 $R_T$ 计入差模半边电路、对 $C_{gs}$ 施加密勒倍增，或因公式错误导致 $g_m$ 偏差 10 倍）。若差模传递函数建立正确，仅因某个系数的算术失误使极点落入频带内（导致差模增益和 CMRR 曲线出错），应按计算失误处理而不给 −2：当建模思路和共模增益均正确时给 0 分。
