$f_{-3\text{dB}} \approx 71.0$ MHz（$\omega_{-3\text{dB}} \approx 4.46\times10^8$ rad/s）；低频电压增益为 $A_{v0} = -g_mR_L \approx -9.68$。

- $L_{\text{eff}} = L_{\text{drwn}} - 2L_d - X_d = 1.6\ \mu$m，$W/L_{\text{eff}} = 62.5$；$g_m = \sqrt{2k_n'(W/L_{\text{eff}})I_D} = \sqrt{2(60\ \mu\mathrm{A/V^2})(62.5)(0.5\ \mathrm{mA})} \approx 1.936$ mA/V（$\approx 1.94$ mA/V），因此 $A_{v0} = -g_mR_L \approx -9.682$（$\approx -9.68$）。
- $C_{gs} = \tfrac{2}{3}WL_{\text{eff}}C_{ox} = \tfrac{2}{3}(100\ \mu\mathrm{m})(1.6\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2}) \approx 74.67$ fF（$\approx 74.7$ fF）。
- 输入端密勒电容（Miller capacitance）$C_M = C_{gd}(1 + g_mR_L) = (14\ \mathrm{fF})(1 + 9.682) \approx 149.55$ fF（$\approx 150$ fF）；总输入电容 $C_t = C_{gs} + C_M \approx 74.67\ \mathrm{fF} + 149.55\ \mathrm{fF} = 224.22$ fF（$\approx 224$ fF）。
- 栅极节点看到的电阻只有 $R_S$（没有 $r_\pi$，也没有栅极电阻）：$\omega_{-3\text{dB}} = 1/(R_SC_t) = 1/(10\ \mathrm{k\Omega}\times224.22\ \mathrm{fF}) \approx 4.460\times10^8$ rad/s → $f_{-3\text{dB}} \approx 70.98$ MHz（$\approx 71.0$ MHz）。输出侧密勒电容 $C_{M,\text{out}} = C_{gd}[1 + 1/(g_mR_L)] \approx 15.45$ fF 与 $R_L$ 形成的输出极点位于 $f_{p,\text{out}} \approx 2.06$ GHz，远高于输入极点，因此输入极点起主导作用。
- （作为比较，计入 $R_L/R_S$ 项的开路时间常数 / 主极点估计 $1/\{R_S[C_{gs} + C_{gd}(1 + g_mR_L + R_L/R_S)]\}$ 给出 $68.8$ MHz；精确的双极点单零点传递函数（$f_{p1} \approx 69.5$ MHz、$f_{p2} \approx 6.97$ GHz，右半平面零点 $f_z = g_m/(2\pi C_{gd}) \approx 22.0$ GHz）的 −3-dB 点位于 $69.5$ MHz。）

## 评分说明

+2：$f_{-3\text{dB}}$ 在 66 至 75 MHz 之间，且正确采用 $L_{\text{eff}} = 1.6\ \mu$m（$g_m \approx 1.94$ mA/V、$C_{gs} \approx 74.7$ fF），将密勒电容 $C_M = C_{gd}(1 + g_mR_L)$ 与 $C_{gs}$ 相加，并以栅极电阻 $R_S$ 求极点；采用开路时间常数 / 主极点公式（$\approx 68.8$ MHz）或精确传递函数（$\approx 69.5$ MHz）的结果同样满分。+1：密勒近似方法正确但存在轻微疏漏，例如误用 $L_{\text{drwn}} = 2\ \mu$m 而非 $L_{\text{eff}}$（仅因误差部分抵消才得到 $69.6$ MHz）、在 $1 + g_mR_L$ 中漏写 $+1$（得 $75.7$ MHz）、仅给出正确的角频率 $\omega_{-3\text{dB}} \approx 4.46\times10^8$ rad/s 而未换算为 Hz，或因轻微算术/参数笔误使频率落在 66–75 MHz 之外但在 $\pm 15\%$ 以内（$\approx 60$–82 MHz）。0：方法正确但计算错误较大导致数值明显偏离（超出 $\pm 15\%$），或仅给出角频率且 rad/s 与 Hz 换算有误。−2（作为事实断言）：遗漏密勒倍增（仅计入 $C_{gd}$ 本身，得 $\approx 180$ MHz）、将乘以 $g_mR_L$（或 $1 + g_mR_L$）后的 $C_{gd}$ 仅置于输出端、用 $R_L$ 而非 $R_S$ 计算极点，或因公式错误导致增益或频率出错（例如取 $g_m = k_n'(W/L_{\text{eff}})I_D$）。
