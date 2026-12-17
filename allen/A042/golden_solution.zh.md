# 标准答案 - A042

## 参考答案

将 $0.05\ \mu\mathrm{m}$ 的边缘偏差建为每个正方形上极板边长 $d$ 的误差 $|\delta| \le 0.05\ \mu\mathrm{m}$ 时，边长须满足 $d \ge 200.1\ \mu\mathrm{m} \approx 200\ \mu\mathrm{m}$，即每个电容尺寸约为 $200\ \mu\mathrm{m} \times 200\ \mu\mathrm{m} = 4\times 10^4\ \mu\mathrm{m}^2$（按典型 $1\ \mathrm{fF/\mu m^2}$ 计约为 $40\ \mathrm{pF}$）。

- 正方形极板电容（氧化层厚度均匀，忽略边缘场）：$C = C_{\mathrm{area}}(d \pm 0.05\ \mu\mathrm{m})^2$；两电容最坏失配出现在 $C_1$ 取 $d + 0.05\ \mu\mathrm{m}$、$C_2$ 取 $d - 0.05\ \mu\mathrm{m}$ 时。
- 精确 $0.1\%$ 约束：$\left(\dfrac{d + 0.05}{d - 0.05}\right)^2 \le 1.001 \implies \dfrac{d + 0.05}{d - 0.05} \le \sqrt{1.001} \approx 1.0005 \implies d \ge \dfrac{0.05(1 + 1.0005)}{0.0005} = 200.1\ \mu\mathrm{m}$。
- 小误差近似：$\dfrac{\Delta C}{C} \approx \dfrac{4\delta}{d} = \dfrac{0.20\ \mu\mathrm{m}}{d} \le 0.001 \implies d \ge 200\ \mu\mathrm{m}$。（若 $0.1\%$ 指单个电容相对标称值的偏差，则由 $2\delta/d \le 0.001$ 得 $d \ge 100\ \mu\mathrm{m}$；若把 $\pm 0.05\ \mu\mathrm{m}$ 定义为每侧单条边缘各自偏移、即总边长变化 $\pm 0.10\ \mu\mathrm{m}$，则所需边长加倍。）

## 评分说明

+2：由两个电容向相反方向偏离的最坏情况求得边长 ≈ 200 µm（195–205 µm，面积 ≈ 4×10⁴ µm²；若明确声明每条对边各偏移 ±0.05 µm、即边长变化 ±0.10 µm 并推得 400 µm 亦给满分）。+1：在明确说明“按单个电容自身保持在 0.1% 以内（或仅一个电容变化）”假设下求得 100 µm，或得出 200 µm 但推导过程含混。0：写出正确的电容表达式但未解出尺寸，或因计算疏忽算错最终尺寸。−2（作为事实断言）：给出几微米至几十微米的尺寸（如由 $\delta/d = 0.001$ 算得 50 µm），或声称匹配精度与电容尺寸无关。
