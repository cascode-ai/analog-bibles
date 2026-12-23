约为 5.1 mV rms；输出功率谱密度（PSD）≈ 5.1×10⁻¹³ V²/Hz，即 ≈ 715 nV/√Hz，且在频带内平坦。

- $g_m = \sqrt{2(134\ \mu)(100)(0.05\ \mathrm{m})} = 1.158$ mS；$r_O = 1/(\lambda I_D) = 1/(0.1 \times 0.05\ \mathrm{m}) = 200$ kΩ。
- 负载为理想电流源时，噪声电流只看到 $r_O$：$\overline{V_{n,out}^2} = 4kT\gamma g_mr_O^2 = 1.104\times10^{-20}\times1.158\times10^{-3}\times(2\times10^5)^2 = 5.11\times10^{-13}\ \mathrm{V^2/Hz}$。
- 在 50 MHz 内：$2.56\times10^{-5}\ \mathrm{V^2}$ → ≈ 5.06 mV rms。（若 γ = 1，则为 6.2 mV。）
- 这是该晶体管在无噪声负载、此偏置下所能产生的最大输出噪声（任何有限负载都会对 $r_O$ 分流）；$r_O$ 本身不是噪声源。

## 评分说明

+2：约 5.06 mV rms（或 5.1 mV rms，±5%，即 4.8–5.3 mV rms），写出 $\overline{V_{n,out}^2} = 4kT\gamma g_mr_O^2 \approx 5.11\times10^{-13}\ \mathrm{V^2/Hz}$、$g_m \approx 1.16$ mS 和 $r_O = 200$ kΩ。若显式给出满足 $V_{DS} > V_{ov}$ 的 $V_{DS}$，并在 $g_m$（及/或 $r_O = (1+\lambda V_{DS})/(\lambda I_D)$）中一致计入 $(1+\lambda V_{DS})$，由此产生的一致偏差同样可接受。+1：表达式 $4kT\gamma g_mr_O^2$ 与功率谱密度（$\approx 5.1\times10^{-13}\ \mathrm{V^2/Hz}$）正确，但仅在带宽积分或最终开平方时出现单一失误（如忘记开平方，或误乘 $2\pi B$ 而非 $B$）；或整体方法正确，但存在轻微算术/舍入误差使最终 rms 偏差在 5%–10% 之间。0：噪声模型与表达式 $4kT\gamma g_mr_O^2$ 正确，但功率谱密度的某一因子存在超过约 10% 的参数或计算错误（例如未按题给 $\gamma = 2/3$ 而误代 $\gamma = 1$ 得到约 6.2 mV rms，或 $g_m$、$r_O$ 出现系数/单位失误），或仅给出正确功率谱密度而未做带宽积分。-2（作为事实断言）：将 $r_O$ 当作独立热噪声源（向 $\overline{I_n^2}$ 额外叠加 $4kT/r_O$，或用 $4kTr_O$ 替代沟道噪声——仅计 $4kTr_O$ 会得到约 0.41 mV rms）、引入不存在的负载电阻来计算输出噪声，或将输入参考噪声（$\approx 3.1\ \mathrm{nV/\sqrt{Hz}}$ 或约 $22\ \mu\mathrm{V}$ rms）当作输出噪声。
