$C_{BD} = C_{BS} = 176.02\ \mathrm{fF} \approx 176\ \mathrm{fF}$。

- 漏区和源区各为 $9\ \mu\mathrm{m} \times 22\ \mu\mathrm{m}$ 的 n⁺ 扩散区（$20\ \mu\mathrm{m} \times 22\ \mu\mathrm{m}$ 的有源区减去 $2\ \mu\mathrm{m}$ 的多晶硅栅后对称平分）：面积 $A = 198\ \mu\mathrm{m}^2$，周长（计入全部四条边）$P = 2(9 + 22) = 62\ \mu\mathrm{m}$。
- 晶体管截止且漏极、源极与 p 型衬底均接地（零偏 $V_{BD} = V_{BS} = 0$）：$C_{BD} = C_{BS} = \mathrm{CJ}\cdot A + \mathrm{CJSW}\cdot P = (770\times10^{-6}\ \mathrm{F/m^2})(198\times10^{-12}\ \mathrm{m^2}) + (380\times10^{-12}\ \mathrm{F/m})(62\times10^{-6}\ \mathrm{m}) = 152.46\ \mathrm{fF} + 23.56\ \mathrm{fF} = 176.02\ \mathrm{fF} \approx 176\ \mathrm{fF}$。
- 对这么大的扩散区，底面（面积）项（$152.46\ \mathrm{fF}$，占 $86.6\%$）占主导。

## 评分说明

+2：由 $9 \times 22\ \mu\mathrm{m}$ 扩散区、零偏且周长计入全部四条边求得 $C_{BD}$ 与 $C_{BS}$ 各自为 $176\ \mathrm{fF}$（$\pm 3\%$，即 $171$–$181\ \mathrm{fF}$）。+1：未按题意要求而在周长中漏掉栅侧边（$P = 40\ \mu\mathrm{m}$，$C \approx 168\ \mathrm{fF}$），或尺寸与方法正确但有轻微算术/舍入笔误。0：面积正确但漏掉侧壁项（$152.5\ \mathrm{fF}$ 或 $152\ \mathrm{fF}$），或零偏结电容方法正确但扩散区的线性尺寸（宽或高）按网格数错 1–2 格（例如 $9 \times 21\ \mu\mathrm{m} \to 168\ \mathrm{fF}$ 或 $8 \times 22\ \mu\mathrm{m} \to 158\ \mathrm{fF}$）。−2（作为事实断言）：将整个有源区（$20 \times 22\ \mu\mathrm{m}$）当作单个扩散区、自行假设并代入非零反偏电压，或把栅氧电容加到结电容上。
