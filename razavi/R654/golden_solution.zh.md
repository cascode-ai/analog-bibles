$K_{VCO}$ 最多只能变化 $(1.5/1)^2 = 2.25$ 倍：$K_{VCO,max}/K_{VCO,min} \le 2.25$，即介于 $\omega_{LPF}/(9K_{PD})$（$\zeta = 1.5$）与 $\omega_{LPF}/(4K_{PD})$（$\zeta = 1$）之间。
- 相对于该范围的中点，这相当于 $\pm 5/13 \approx \pm 38.5\%$（约 $\pm 38\%$，即 $1.625K_{min} \pm 0.625K_{min}$）。
- 相对于 $\zeta = 1$ 时的值，$K_{VCO}$ 可下降 $5/9 \approx 55.6\%$（约 $56\%$，降至 $4/9 \approx 0.444\times$）；相对于 $\zeta = 1.5$ 时的值，它可上升 $125\%$（升至 $2.25\times$）。

推导：
- 在线性化相位域模型下，闭环传递函数为 $H(s) = \dfrac{K_{PD}K_{VCO}}{s^2/\omega_{LPF} + s + K_{PD}K_{VCO}} = \dfrac{\omega_{LPF}K_{PD}K_{VCO}}{s^2 + \omega_{LPF}s + \omega_{LPF}K_{PD}K_{VCO}}$。
- 因此 $\omega_n = \sqrt{\omega_{LPF}K_{PD}K_{VCO}}$，$\zeta = \tfrac{1}{2}\sqrt{\omega_{LPF}/(K_{PD}K_{VCO})} \propto K_{VCO}^{-1/2}$。
- $\zeta = 1$ 时 $K_{PD}K_{VCO} = \omega_{LPF}/4$；$\zeta = 1.5$ 时 $K_{PD}K_{VCO} = \omega_{LPF}/9$。二者之比为 $9/4 = 2.25$。

## 评分说明

+2：给出 $\zeta \propto 1/\sqrt{K_{VCO}}$（由 $\zeta = \tfrac{1}{2}\sqrt{\omega_{LPF}/(K_{PD}K_{VCO})}$ 推出）以及容许比值 $K_{VCO,max}/K_{VCO,min} = 2.25$（即 $9/4$），或等价范围 $\omega_{LPF}/(9K_{PD}) \le K_{VCO} \le \omega_{LPF}/(4K_{PD})$，或相对于中点的 $\pm 38.5\%$（约 $\pm 38\%$，精确值 $\pm 5/13$）；任何明确说明参考点的等价百分比表述（如相对 $\zeta = 1$ 下降 $55.6\%$ / $56\%$，或相对 $\zeta = 1.5$ 上升 $125\%$）均可。+1：依赖关系与比值/范围正确，但换算为百分比时出错，或给出百分比但未说明参考点。0：$\zeta$ 公式正确，但未推出 $K_{VCO}$ 的范围/比值（或反解时发生代数疏漏，例如忘记对 $1.5$ 平方）。−2（作为事实断言）：采用错误的标度关系，例如 $\zeta \propto K_{VCO}$、$\zeta \propto \sqrt{K_{VCO}}$ 或 $\zeta \propto 1/K_{VCO}$（导致比值为 $1.5$ 或变化方向相反），或声称 $\zeta$ 与 $K_{VCO}$ 无关。
