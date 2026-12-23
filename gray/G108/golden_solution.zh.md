$|V_{OS}| \approx 5.3$ mV（若 $\beta$ 项保留为 $\ln(1 + 2/\beta_F)$，则 ≈ 5.0–5.1 mV；精确非线性解为 $5.03$ mV），而不加电阻时为 ≈ 6.1 mV。

- 由 $V_{CE3} = V_{CE4}$ 与 $V_{CE1} = V_{CE2}$，四只晶体管均处于正向放大区且厄利效应抵消。对全电路列 KCL（忽略 npn 基极电流及直流输出负载电流）得 $I_{E3} + I_{E4} = I_{C1} + I_{C2} = 100\ \mu\mathrm{A}$，故标称工作点为 $I_E = 50\ \mu\mathrm{A}$、$\alpha_F = 15/16 = 0.9375$、$I_{C3} = I_{C4} = \alpha_F I_E = 46.875\ \mu\mathrm{A}$，发射极电阻压降 $I_ER = (50\ \mu\mathrm{A})(2\ \mathrm{k}\Omega) = 100$ mV，负反馈因子 $g_mR/\alpha_F = I_ER/V_T = 100\ \mathrm{mV}/26\ \mathrm{mV} = 3.85$。（若近似取 $I_C \approx 50\ \mu\mathrm{A}$，则 $g_mR/\alpha_F \approx 4.10$，负载失配为 $0.0188$，总失调仍为 $5.3$ mV。）
- 带发射极负反馈（emitter degeneration）时负载的失配：$\dfrac{\Delta I_C}{I_C} = \dfrac{1}{1 + g_mR/\alpha_F}\dfrac{\Delta I_S}{I_S} + \dfrac{g_mR/\alpha_F}{1 + g_mR/\alpha_F}\left(-\dfrac{\Delta R}{R} + \dfrac{\Delta\alpha_F}{\alpha_F}\right)$，其中 $\Delta\alpha_F/\alpha_F = (\Delta\beta_F/\beta_F)/(1+\beta_F) = 0.10/16 = 0.00625$。
- 最坏情况（用未舍入的 $I_ER/V_T = 3.846$ 计算）：$0.05/4.846 + (3.846/4.846)(0.005 + 0.00625) = 0.0103 + 0.0089 = 0.0192$。
- 基极电流项到一阶不变（$1/\beta_{F3} + 1/\beta_{F4} \approx 2/\beta_F = 0.1333$；$\ln(1 + 2/\beta_F) = 0.1252$）；输入对管项为 $0.05$。
- $V_{OS} \approx V_T(0.05 + 0.0192 + 0.1333) = (26\ \mathrm{mV})(0.2026) = 5.27\ \mathrm{mV} \approx 5.3$ mV（保留 $\ln(1 + 2/\beta_F)$ 时为 $5.05$ mV）。电阻使负载的贡献从 $0.05$ 降到 $0.019$，但失调主要由 pnp 管有限的 $\beta_F$ 决定。

## 评分说明

+2：结果在 4.9–5.5 mV 范围内，正确通过负反馈因子衰减负载失配，电阻失配（及 $\alpha$ 失配）按 $(g_mR/\alpha_F)/(1+g_mR/\alpha_F) = (I_ER/V_T)/(1+I_ER/V_T)$（或 $g_mR/(1+g_mR)$）加权，并保留 $2/\beta_F$ 基极电流项。+1：漏掉 $\alpha$ 失配（约 5.1 mV）或存在一处轻微计算失误。0：正确分析发射极负反馈但漏掉 $\beta$ 项（约 1.8 mV），或保留 $\beta$ 项但未计入发射极电阻的作用而将负载项仍取为 0.05（约 6.1 mV）。−2（作为事实断言）：声称发射极电阻消除了 $2/\beta_F$ 项、将电阻失配不加权地直接加到 $I_S$ 项导致失调增大，或把失调电压再乘以放大器增益。精确数值求解结果为 5.03 mV（最坏工艺角为 $I_{S1} < I_{S2}$、$I_{S3} > I_{S4}$、$R_3 < R_4$、$\beta_3 > \beta_4$）。若发射极电阻回路的符号写反（例如将 $V_{EB3} - V_{EB4} = R_4I_{E4} - R_3I_{E3}$ 误写为 $R_3I_{E3} - R_4I_{E4}$，使电阻表现为正反馈且 pnp 的 $I_S$ 最坏角选反），结果（约 5.36 mV）仍可能落入 +2 区间：此类解答应判为 0 分（属于局限于较小负载项的列式错误，主导的 $2/\beta_F$ 项与输入对管项正确），既不给 +2 也不给 −2。
