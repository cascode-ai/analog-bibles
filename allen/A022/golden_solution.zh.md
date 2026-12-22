$BV \approx 58$ V（58.2–58.3 V），采用硅突变结及教材默认参数：临界击穿电场 $E_{max} = 3\times10^5$ V/cm，$\varepsilon_{Si} = 11.7\varepsilon_0 \approx 1.035\times10^{-12}$ F/cm，$q = 1.6\times10^{-19}$ C。

结处的最大电场幅值为 $E_0 = \left[\frac{2qN_AN_D}{\varepsilon_{Si}(N_A+N_D)}\right]^{1/2}(\phi_0 + v_R)^{1/2}$；在 $v_R = BV$ 处令 $E_0 = E_{max}$ 并忽略 $\phi_0 \ll BV$：
$BV \approx \dfrac{\varepsilon_{Si}(N_A+N_D)}{2qN_AN_D}E_{max}^2 = \dfrac{(1.035\times10^{-12})(2\times10^{16})(3\times10^5)^2}{2(1.6\times10^{-19})(10^{16})^2} \approx 58.2$ V。
（若减去 $\phi_0 \approx 0.70$ V，则得 $\approx 57.5$ V。）

## 评分说明

+2：由 $BV = \varepsilon_{Si}(N_A+N_D)E_{max}^2/(2qN_AN_D)$（取 $E_{max} = 3\times10^5$ V/cm）或等价的电场计算（例如由 $|x_p| = \varepsilon_{Si}E_{max}/(qN_A)$ 求总耗尽宽度 $W$ 再算 $BV = \tfrac12 E_{max}W$）得出 57–59 V。+1：公式正确，但有较小的算术笔误（偏差在 ±10% 以内）。0：方法正确但出现 2 倍系数错误（例如折合浓度只用了一侧掺杂浓度而算得 ≈ 29 V，或漏掉分母中的因子 2、即 $\tfrac12 E_{max}W$ 中的 $\tfrac12$ 而算得 ≈ 116 V），或列式与中间量（如 $x_p$、$x_n$、$W$）均正确，仅在最终数值上出现算术或单位换算失误（无论数值偏差多大，例如把 $\tfrac12 E_{max}W$ 算成 $5.8\times10^4$ V）。−2（作为事实断言）：因公式或物理模型错误导致结果偏离一个数量级及以上，或忽略对称突变结临界电场模型而直接套用与之矛盾的经验击穿图表给出无依据结果。
