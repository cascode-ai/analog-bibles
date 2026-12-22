- 强反型（饱和区，忽略沟道长度调制）：$g_m/I_D = \dfrac{2}{V_{GS}-V_{TH}} = \sqrt{\dfrac{2\mu C_{ox}(W/L)}{I_D}}$，按 $1/\sqrt{I_D}$ 下降。
- 亚阈值：$g_m/I_D = \dfrac{1}{\zeta V_T}$，为常数：300 K、$\zeta = 1.5$ 时 ≈ 26 V⁻¹，最大为 $1/V_T \approx 39\ \mathrm{V^{-1}}$。
- 当 $V_{GS}-V_{TH} = 2\zeta V_T$，即 $I_D = \tfrac12\mu C_{ox}\frac{W}{L}(2\zeta V_T)^2 = 2\mu C_{ox}\dfrac{W}{L}(\zeta V_T)^2$ 时，两者相等。
- 示例：NMOS，$\mu_nC_{ox} = 134\ \mu\mathrm{A/V^2}$，$\zeta = 1.5$，$T = 300\ \mathrm{K}$，得到过驱动电压 ≈ 78 mV，$I_D \approx 0.40\ \mu\mathrm{A} \times (W/L)$；$\zeta = 1$ 时为 $0.18\ \mu\mathrm{A} \times (W/L)$。
- 说明：低于这一电流时，平方律预测的 $g_m/I_D$ 会大于亚阈值值，这在物理上是不成立的。在弱反型（weak inversion）区，实际的 $g_m/I_D$ 趋于平稳，等于 $1/(\zeta V_T)$。因此交点大致标志着中等反型（moderate inversion）区的边界。单位电流的最高 $g_m$ 是在亚阈值区获得的，代价是很大的 $W/L$（电容）和较低的速度。

## 评分说明

- +2：强反型 $g_m/I_D = 2/(V_{GS}-V_{TH})$（或 $\sqrt{2\mu C_{ox}(W/L)/I_D}$）；亚阈值 $g_m/I_D = 1/(\zeta V_T)$；以及交点漏极电流 $I_D = 2\mu C_{ox}(W/L)(\zeta V_T)^2$（对应过驱动电压 $V_{GS}-V_{TH} = 2\zeta V_T$）。用 $n$ 代替 $\zeta$ 同样认可。
- +1：两个区域的 $g_m/I_D$ 表达式均正确，但交点仅以过驱动电压条件 $V_{GS}-V_{TH} = 2\zeta V_T$ 给出（未解出 $I_D$），或未保留符号 $\zeta$ 而直接令 $\zeta = 1$（得到 $1/V_T$ 与 $I_D = 2\mu C_{ox}(W/L)V_T^2$）。
- 0：两个区域的 $g_m/I_D$ 表达式均正确，但求解交点漏极电流时出现代数失误（例如对 $2\zeta V_T$ 平方时漏掉因子 $2$ 的平方，或漏掉平方律中的 $\frac12$）。
- −2（将错误结论当作确定结果）：强反型写成 $g_m/I_D = 1/(V_{GS}-V_{TH})$ 或正比于 $\sqrt{I_D}$；亚阈值 $g_m/I_D$ 写为依赖 $I_D$；或基于这类原理性错误推导出交点。
