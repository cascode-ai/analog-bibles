小结：
- FF 和 SS：增益不变，电流随 $\mu C_{ox}$ 成比例变化，噪声功率按 $1/\mu C_{ox}$ 变化（FF 下较低，SS 下较高）。
- FS 和 SF：两个固定 $V_{GS}$ 的器件要求不同的电流。输出直流电平必须移动很大的幅度才能协调二者，可能把其中一个晶体管推出饱和区（saturation region），使增益崩溃。这种偏置方式在偏斜工艺角（skewed corner）下并不稳健。

FF 和 SS（两个 $\mu C_{ox}$ 的相对变化相等）：
- 两个电流按同一因子缩放，与相同的输出电压相容。
- $g_{m1} = \mu_nC_{ox}(W/L)_1V_{ov1} \propto \mu C_{ox}$，而 $r_{O1}$ 和 $r_{O2} = 1/(\lambda I) \propto 1/\mu C_{ox}$。
- 增益：$|A_v| = g_{m1}(r_{O1}\|r_{O2}) = \dfrac{\mu_nC_{ox}(W/L)_1V_{ov1}}{(\lambda_n+\lambda_p)I} = \dfrac{2}{(\lambda_n+\lambda_p)V_{ov1}}$，保持不变。
- 噪声：$\overline{v_{n,in}^2} = (4kT\gamma/g_{m1})(1 + g_{m2}/g_{m1})$，其中 $g_{m1}$ 和 $g_{m2}$ 都 ∝ $\mu C_{ox}$，因此噪声 ∝ $1/\mu C_{ox}$：FF 下较低，SS 下较高。功耗 ∝ $\mu C_{ox}$。

FS 和 SF：
- 在两个栅极电压都固定的情况下，$M_1$ 要求的电流为 $\tfrac12\mu_nC_{ox}(W/L)_1V_{ov1}^2$，$M_2$ 要求的电流为 $\tfrac12\mu_pC_{ox}(W/L)_2V_{ov2}^2$。只有 $V_{out}$ 能通过有限的输出电阻（output resistance）来协调二者。
- 以 $\mu C_{ox}$ 的相对变化 $\delta_n$、$\delta_p$ 进行线性化：$\Delta V_{out} \approx (\delta_p - \delta_n)/(\lambda_n + \lambda_p)$。对于 ±10% 的偏斜，取 $\lambda_n = 0.1$ V⁻¹、$\lambda_p = 0.2$ V⁻¹，该值 ≈ 0.67 V。
- FS 使 $V_{out}$ 降低，$M_1$ 趋向线性区（triode region）；SF 使其升高，$M_2$ 趋向线性区。在实际的电压余度（headroom）下，会有一个器件离开饱和区，增益急剧下降。该级若采用固定 $V_{GS}$ 偏置，就需要反馈（或电流型偏置）来确定输出电平。
- 如果两个器件确实都保持饱和，增益的变化只是一个较小的、与模型有关的效应。若在共同的电流下取 $g_m = 2I_D/V_{ov}$ 和 $r_O = 1/(\lambda I_D)$，则 $|A_v| = 2/[(\lambda_n+\lambda_p)V_{ov1}]$ 在每个工艺角下都不变。若采用完整的 $\lambda$ 模型（$I_D = I_{D0}(1 + \lambda V_{DS})$，因此 $g_m = 2I_D/V_{ov}$、$g_{ds} = \lambda I_{D0} = \lambda' I_D$，其中 $\lambda' = \lambda/(1+\lambda V_{DS})$，$I_{D0} \propto \mu C_{ox}$ 是各器件不计 $\lambda$ 时的饱和电流），则 $|A_v| = (2/V_{ov1})/(\lambda_n' + \lambda_p')$，一阶上 $\Delta|A_v|/|A_v| \approx [(\lambda_p' - \lambda_n')/(\lambda_p' + \lambda_n')](\delta_n - \delta_p)$。因此变化符号取决于 $\lambda_p'$ 与 $\lambda_n'$ 的相对大小：当 $\lambda_p' > \lambda_n'$ 时（例如中点输出下 $\lambda_n = 0.1$、$\lambda_p = 0.2$ V⁻¹、±10% 偏斜），增益在 FS 下略有上升（约 +5%），在 SF 下略有下降（约 −6%）；若 $\lambda_n' > \lambda_p'$ 则符号相反；若 $\lambda_n' = \lambda_p'$ 则两个偏斜工艺角下均略微下降（约 $-\delta^2$，±10% 时约 −1%）。（若采用在 $g_{m1}$ 中省去 $(1+\lambda_n V_{out})$ 的简化一阶模型，如取 $g_{m1} = \mu_n C_{ox}(W/L)_1 V_{ov1}$ 配 $g_{ds} = \lambda I_{D0}$，或取 $g_{m1} = \sqrt{2\mu_n C_{ox}(W/L)_1 I}$，则不论 $\lambda_n/\lambda_p$ 大小如何，都会得出 FS 增益略升、SF 增益略降，幅度从百分之几到 ≈ 13%。）噪声只取决于公共电流：过驱动电压固定时两管都有 $g_m = 2I/V_{ov}$，因此 $g_{m2}/g_{m1} = V_{ov1}/V_{ov2}$ 不变，$\overline{v_{n,in}^2} \propto 1/I$。$I$ 稳定在两个 $\mu C_{ox}$ 变化按 $\lambda'$ 加权的折中值上，所以噪声只略有变化：当 $\lambda_p' > \lambda_n'$ 时，FS 下略低、SF 下略高（本例中约 −2% 和 +4%）；若 $\lambda_n' > \lambda_p'$ 则符号相反；若 $\lambda_n' = \lambda_p'$ 则两个偏斜工艺角均略高于标称值；且始终介于 FF 与 SS 的值之间。（若把 $g_{m1} \propto \mu_nC_{ox}$ 和 $g_{m2} \propto \mu_pC_{ox}$ 当作彼此独立，会得出 FS 噪声最低的结论，但两个串联器件流过同一个电流，所以在 FS 下 $g_{m2}$ 随 $g_{m1}$ 同步变化。）若有器件离开饱和区，增益崩溃，且输入参考噪声上升（FS 下 $M_1$ 进入线性区导致 $g_{m1}$ 下降，噪声上升最为明显）。

## 评分说明

- +2：FF/SS：增益不变（$g_m \propto \mu C_{ox}$，$r_O \propto 1/\mu C_{ox}$），噪声 ∝ $1/\mu C_{ox}$，电流 ∝ $\mu C_{ox}$。FS/SF：认识到两个固定 $V_{GS}$ 的器件要求不同的电流，因此输出直流电平大幅偏移（FS 下降，SF 上升），可能把其中一个器件推出饱和区导致增益崩溃。在指出输出电平偏移的前提下，给出自洽的饱和小信号分析同样得 +2——无论是认为饱和增益近似不变，还是按完整 $\lambda$ 模型给出随 $\lambda'$ 相对大小变化的微小偏移（$\lambda_p' > \lambda_n'$ 时 FS 增益略升、噪声略降，SF 增益略降、噪声略升；$\lambda_n' > \lambda_p'$ 时符号相反；$\lambda_n' = \lambda_p'$ 时两角均略降增益、略升噪声），同时饱和噪声 ∝ $1/I$（两管 $g_m$ 跟随同一公共电流）且始终介于 FF 与 SS 之间。由不含 $\lambda$ 的饱和电流写出 $g_{o1} \propto \mu_nC_{ox}$、$g_{o2} \propto \mu_pC_{ox}$（从而给出 FS 增益略升、SF 增益略降）也是合理的一阶小信号模型，不算误读串联电流，前提是同样指出了输出电平偏移。
- +1：FF/SS 正确且偏斜工艺角趋势正确，但未注意到电流冲突或输出电平偏移。声称 FS 噪声在所有工艺角中最低（低于 FF）因为 $g_{m2}$ 下降，也至多得 +1（这相当于给两个串联器件分配了不同的电流）。
- 0：FF/SS 的增益错误而噪声正确，或反之。
- -2（作为事实断言）：把 $r_O$ 当作常数，声称 FF/SS 下增益 ∝ $\mu C_{ox}$；声称快工艺角下噪声增大；或将 FS 与 SF 的方向颠倒（例如声称 FS 使 $V_{out}$ 升高 / $M_2$ 进入线性区，SF 使 $V_{out}$ 降低 / $M_1$ 进入线性区）。
