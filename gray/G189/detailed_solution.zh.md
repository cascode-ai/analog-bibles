# 详细步骤 - G189

利用差分对的对称性，并设两只 NMOS 管均偏置在饱和区。对差模信号，公共源极节点为交流地，尾电流源阻抗不起作用；对共模信号，每半边流过一半尾电流，因此每个半边电路（half circuit）的源极看到两倍的尾电流源阻抗。每个半边电路都是栅极串联 $R_S$、漏极接 $R_L$ 的共源级，且由题给条件有 $\lambda = 0$（$r_o = \infty$）、$\gamma = 0$（$g_{mb} = 0$）以及 $C_{sb} = C_{db} = 0$。

### 第 1 步 — 器件参数

每管饱和区静态电流为 $I_D = I_{SS}/2 = 0.5$ mA。由 $W/L_{\text{eff}} = 100/1.6 = 62.5$，得

$$
g_m = \sqrt{2k_n'\frac{W}{L_{\text{eff}}}I_D} = \sqrt{2(60\ \mu\mathrm{A/V^2})(62.5)(0.5\ \mathrm{mA})} = 1.936\ \mathrm{mA/V} \approx 1.94\ \mathrm{mA/V},
$$
$$
C_{gs} = \tfrac{2}{3}WL_{\text{eff}}C_{ox} = \tfrac{2}{3}(100\ \mu\mathrm{m})(1.6\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) = 74.67\ \mathrm{fF} \approx 74.7\ \mathrm{fF},\qquad C_{gd} = 14\ \mathrm{fF}.
$$

后续计算保留未舍入的中间值（$g_m = 1.936\ \mathrm{mA/V}$、$C_{gs} = 74.67\ \mathrm{fF}$）。

### 第 2 步 — 差模增益

差模半边电路是源极接地、经 $R_S$ 由 $v_{id}/2$ 驱动的共源级，低频时 $v_{o1} = -g_mR_L(v_{id}/2)$，故 $v_{od} = v_{o1} - v_{o2} = -g_mR_Lv_{id}$：

$$
A_{dm}(0) = -g_mR_L = -(1.936\ \mathrm{mA/V})(3\ \mathrm{k\Omega}) = -5.81\quad(15.3\ \mathrm{dB}).
$$

按栅极处的密勒近似，输入端等效电容为 $C_{M,\text{in}} = C_{gs} + C_{gd}(1 + g_mR_L) = 74.67\ \mathrm{fF} + (14\ \mathrm{fF})(6.81) = 170.0\ \mathrm{fF}$，由此得到主极点

$$
\omega_{p,dm} = \frac{1}{R_S[C_{gs} + C_{gd}(1 + g_mR_L)]} = \frac{1}{(5\ \mathrm{k\Omega})(170.0\ \mathrm{fF})} = 1.18\times10^9\ \mathrm{rad/s}\;(f_{p,dm} \approx 187\ \mathrm{MHz}),
$$
$$
A_{dm}(s) \approx \frac{-g_mR_L}{1 + s/\omega_{p,dm}}.
$$

（精确的双极点单零点差模半边电路具有位于 $182$ MHz 和 $8.87$ GHz 的两个极点，以及位于 $g_m/(2\pi C_{gd}) = 22.0$ GHz 的右半平面零点，精确 $-3$ dB 频率为 $182$ MHz。）由于 $f_{p,dm}$ 远高于 $20$ MHz，$|A_{dm}|$ 在 $10$ kHz–$20$ MHz 内保持 $15.3$ dB 平坦（$20$ MHz 处仅下降 $0.05$ dB 至 $15.2$ dB）。

### 第 3 步 — 共模增益

尾电流源阻抗为 $Z_T = R_T \parallel (1/sC_T) = R_T/(1 + sR_TC_T)$。将尾电流源网络对称拆分为并联的两半，每个共模半边电路的源极看到 $2Z_T = 2R_T \parallel \bigl(1/(sC_T/2)\bigr) = 2R_T/(1 + sR_TC_T)$，其时间常数仍为 $(2R_T)(C_T/2) = R_TC_T$。先忽略高频晶体管电容 $C_{gs}$ 与 $C_{gd}$，带源极负反馈的共源级增益为 $-g_mR_L/(1 + g_m\cdot2Z_T)$，故

$$
A_{cm}(s) \approx -\frac{g_mR_L}{1 + 2g_mZ_T} = -\frac{g_mR_L}{1 + \dfrac{2g_mR_T}{1 + sR_TC_T}} = -\frac{g_mR_L(1 + sR_TC_T)}{1 + 2g_mR_T + sR_TC_T} \approx -\frac{R_L}{2Z_T} = -\frac{R_L}{2R_T}(1 + sR_TC_T).
$$

最后一步利用了 $2g_m|Z_T| \gg 1$，该条件在整个 $10$ kHz–$20$ MHz 频带内均成立：直流时 $2g_mR_T = 1162$，即使在 $20$ MHz 处仍有 $2g_m|Z_T| = 15.4 \gg 1$（忽略的极点在不计 $C_{gs}, C_{gd}$ 时位于 $(1 + 2g_mR_T)/(2\pi R_TC_T) \approx 308$ MHz，完整模型中为 $|f_p| \approx 237$ MHz 的复极点对；$C_{gd}$ 馈通对零点的移动极小，仅从 $265$ kHz 移至 $269$ kHz）。

- 低频：$|A_{cm}(0)| \approx R_L/(2R_T) = 3\ \mathrm{k\Omega}/600\ \mathrm{k\Omega} = 0.0050$（$-46.0$ dB）。
- 零点：$f_z = 1/(2\pi R_TC_T) = 1/[2\pi(300\ \mathrm{k\Omega})(2\ \mathrm{pF})] = 265$ kHz。在其上方 $C_T$ 旁路 $R_T$，$|A_{cm}|$ 以 $+20$ dB/十倍频上升。

### 第 4 步 — 共模抑制比

在 $10$ kHz–$20$ MHz 内取二者幅值之比（该频带内 $A_{dm} \approx -g_mR_L$）：

$$
\mathrm{CMRR}(j\omega) = \left|\frac{A_{dm}}{A_{cm}}\right| \approx \left|1 + \frac{2g_mR_T}{1 + j\omega R_TC_T}\right| \approx \frac{2g_mR_T}{|1 + j\omega R_TC_T|},
$$

低频时等于 $2(1.936\ \mathrm{mA/V})(300\ \mathrm{k\Omega}) = 1162$（$61.3$ dB；精确值 $1 + 2g_mR_T = 1163$），在 $265$ kHz 以上以 $-20$ dB/十倍频下降。

| $f$ | 10 kHz | 265 kHz | 1 MHz | 10 MHz | 20 MHz |
|---|---|---|---|---|---|
| $\lvert A_{dm}\rvert$ (dB) | 15.3 | 15.3 | 15.3 | 15.3 | 15.2 |
| $\lvert A_{cm}\rvert$ (dB) | −46.0 | −43.1 | −34.3 | −14.6 | −8.6 |
| CMRR (dB) | 61.3 | 58.4 | 49.6 | 29.9 | 23.8 |

这些数值来自完整的半边电路模型（包括 $C_{gs}$ 和 $C_{gd}$）；上面的近似表达式在整个 $10$ kHz–$20$ MHz 频带内与之相差在 $0.15$ dB 以内。

![10 kHz 至 20 MHz 对数频率坐标下以 dB 表示的幅频曲线：15.3 dB 平坦的差模增益，在 265 kHz 零点以上从 −46.0 dB 上升的共模增益，以及从 61.3 dB 下降的 CMRR](/q/G189/solution-curves.zh.svg)

### 第 5 步 — 频带内的特性

在 $10$ kHz–$20$ MHz 内，差模增益保持平坦，因为其主极点位于 $182$–$187$ MHz 附近，远高于该频带。共模增益由尾电流源阻抗决定：$R_T$ 起主导作用时平坦地保持在 $-46.0$ dB，在 $265$ kHz 以上 $C_T$ 接管后以 $+20$ dB/十倍频上升，到 $20$ MHz 约为 $-8.6$ dB。二者之比 CMRR 因此从 $61.3$ dB 起，在 $265$ kHz 以上以 $-20$ dB/十倍频下降，到 $20$ MHz 约为 $23.8$ dB。限制高频 CMRR 的是尾电流源电容 $C_T$，而不是 $R_T$。
