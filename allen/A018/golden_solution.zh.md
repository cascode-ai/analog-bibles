$\phi_0 \approx 0.917$ V，$x_p \approx -0.869\ \mu$m，$x_n \approx 4.3\times10^{-5}\ \mu$m（≈ 0.04 nm，即基本为零），$x_d \approx 0.869\ \mu$m，$C_{j0} \approx 21.3$ fF，$C_j(-2\ \mathrm{V}) \approx 11.9$ fF。

- $\phi_0 = \frac{kT}{q}\ln\frac{N_AN_D}{n_i^2} = (0.0259\ \mathrm{V})\ln\frac{5\times10^{35}}{2.10\times10^{20}} = 0.917$ V，故 $\phi_0 - v_D = 0.917 - (-2) = 2.917$ V。
- 取 $\varepsilon_{Si} = 11.7\varepsilon_0 = 1.035\times10^{-12}$ F/cm 且 $N_D/(N_A+N_D) \approx 1$，有 $x_p = -\left[\frac{2\varepsilon_{Si}(\phi_0 - v_D)N_D}{qN_A(N_A+N_D)}\right]^{1/2} \approx -\left[\frac{2(1.035\times10^{-12})(2.917)}{(1.6\times10^{-19})(5\times10^{15})}\right]^{1/2} = -8.69\times10^{-5}\ \mathrm{cm} = -0.869\ \mu$m。
- $x_n = |x_p|N_A/N_D = (0.869\ \mu\mathrm{m})(5\times10^{-5}) = 4.3\times10^{-5}\ \mu$m（电荷中性条件 $N_Dx_n = -N_Ax_p$）；耗尽区几乎完全位于轻掺杂的 p 侧，因此 $x_d = x_n - x_p \approx 0.869\ \mu$m。
- 取 $A = (10\ \mu\mathrm{m})^2 = 10^{-6}\ \mathrm{cm^2}$，有 $C_{j0} = A\left[\frac{\varepsilon_{Si}qN_AN_D}{2(N_A+N_D)}\right]^{1/2}\frac{1}{\sqrt{\phi_0}} \approx (10^{-6}\ \mathrm{cm^2})\sqrt{\frac{(1.035\times10^{-12})(1.6\times10^{-19})(5\times10^{15})}{2(0.917)}} = 21.3$ fF。
- $C_j = C_{j0}/\sqrt{1 - v_D/\phi_0} = 21.3\ \mathrm{fF}/\sqrt{1 + 2/0.917} = 21.3/1.784 = 11.9$ fF。

## 评分说明

+2：$\phi_0$ = 0.91–0.92 V，$|x_p| \approx x_d \approx 0.87\ \mu$m（±3%），$x_n$ 在 $4\times10^{-5}\ \mu$m 量级（或说明 ≈ 0、可忽略），$C_{j0} \approx 21$ fF 且 $C_j \approx 11.9$ fF（±5%）。$x_p$ 的符号可仅给出幅值。+1：除一个数值因算术笔误算错外其余均正确，或 $C_j$ 计算正确但漏写 $C_{j0}$。0：宽度与 $\phi_0$ 的方法正确，但电容计算错误或缺失。−2（作为事实断言）：将耗尽区主要放在重掺杂的 n 侧、反向电压符号代反（算作 $\phi_0 - 2$ V），或断言反向偏置下电容增大。公式正确但出现单位换算笔误——例如先按国际单位制（或厘米制）算对数值，仅在最终词头换算时写错（如将 $2.1\times10^{-14}$ F 写成 21 pF，或将 $4.3\times10^{-9}$ cm 写成 0.043 µm）——按计算笔误处理，不判 −2：每个受影响的数值计为错误，错一处给 +1，错两处及以上给 0。
