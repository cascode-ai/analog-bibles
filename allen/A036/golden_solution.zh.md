$v_{out} \approx 1.2498\ \mathrm{V}$（精确到五位小数为 $1.24977\ \mathrm{V}$），此时 $R_1 \approx 10.0037\ \mathrm{k\Omega} \approx 10.004\ \mathrm{k\Omega}$：仅比理想分压值 $1.25\ \mathrm{V}$ 低 $0.234\ \mathrm{mV}$（误差约为习题 2.4-5 中 $20{,}000\ \mathrm{ppm/V}$ n 阱电阻 $22.9\ \mathrm{mV}$ 偏差的百分之一）。

- 图 P2.4-5 空载分压器（$R_1$ 接于 $v_{in}$ 与 $v_{out}$ 之间，$R_2$ 接于 $v_{out}$ 与参考地之间），取 $K = 200\ \mathrm{ppm/V} = 2\times10^{-4}\ \mathrm{V^{-1}}$ 及 $R_{nom} = R_2 = 10\ \mathrm{k\Omega}$，得自洽方程 $\dfrac{K}{2}v_{out}^2 + \left(2 + \dfrac{K}{2}v_{in}\right)v_{out} - v_{in} = 0$。
- 代入 $v_{in} = 2.5\ \mathrm{V}$ 与 $K/2 = 10^{-4}\ \mathrm{V^{-1}}$ 得 $10^{-4}v_{out}^2 + 2.00025\,v_{out} - 2.5 = 0 \;\Rightarrow\; v_{out} = \dfrac{5}{2.00025 + \sqrt{2.00025^2 + 10^{-3}}} = 1.24977\ \mathrm{V} \approx 1.2498\ \mathrm{V}$。
- 校核：$R_1 = 10\ \mathrm{k\Omega}[1 + 10^{-4}(2.5 + 1.24977)] = 10.00375\ \mathrm{k\Omega}$，$v_{out} = 2.5 \times 10 / 20.00375 = 1.24977\ \mathrm{V}$。

## 评分说明

+2：求得 $v_{out} = 1.2497\text{–}1.2499\ \mathrm{V}$（或 $1.2498\ \mathrm{V}$），且 $R_1 \approx 10.004\ \mathrm{k\Omega}$，即与 $1.25\ \mathrm{V}$ 的偏差约为 $0.2\ \mathrm{mV}$。+1：方法正确并给出“$\approx 1.25\ \mathrm{V}$，误差 $\approx 0.02\%$”的结论但未写出精确多位数值，或有轻微误差但结果仍在 $1.2495\text{–}1.2500\ \mathrm{V}$ 范围内。0：列出正确方程但未求解，或在其余步骤正确的前提下把电压系数符号弄反（得 $1.25023\ \mathrm{V}$）。−2（作为事实断言）：算出的偏差与 $20{,}000\ \mathrm{ppm/V}$ 电阻相当（$\approx 1.227\ \mathrm{V}$）、结果低于 $1.249\ \mathrm{V}$，或将 $200\ \mathrm{ppm/V}$ 当作 $2\%/\mathrm{V}$ 计算。
