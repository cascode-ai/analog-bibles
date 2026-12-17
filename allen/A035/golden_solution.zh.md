$v_{out} \approx 1.2271\ \mathrm{V}$（此时 $R_1 \approx 10.373\ \mathrm{k\Omega}$），比理想 $10\ \mathrm{k\Omega} / 10\ \mathrm{k\Omega}$ 分压器的 $1.25\ \mathrm{V}$ 输出低约 $22.9\ \mathrm{mV}$。

- 图 P2.4-5 空载分压关系（$R_1$ 接于 $v_{in}$ 与 $v_{out}$ 之间，$R_2$ 接于 $v_{out}$ 与参考地之间），且 $K = 20{,}000\ \mathrm{ppm/V} = 0.02\ \mathrm{V^{-1}}$：$v_{out}(R_1 + R_2) = v_{in}R_2$。
- 因 $R_{nom} = R_2 = 10\ \mathrm{k\Omega}$ 且 $R_1 = R_{nom}[1 + \tfrac{K}{2}(v_{in} + v_{out})]$，两边同除以 $R_{nom}$ 得 $\dfrac{K}{2}v_{out}^2 + \left(2 + \dfrac{K}{2}v_{in}\right)v_{out} - v_{in} = 0$，代入数值即 $0.01\,v_{out}^2 + 2.025\,v_{out} - 2.5 = 0 \;\Rightarrow\; v_{out} = \dfrac{-2.025 + \sqrt{2.025^2 + 0.1}}{0.02} = \dfrac{-2.025 + \sqrt{4.200625}}{0.02} \approx 1.2271\ \mathrm{V}$（取物理正根 $0 < v_{out} < v_{in}$）。
- 校核：$R_1 = 10\ \mathrm{k\Omega}[1 + 0.01(2.5 + 1.2271)] = 10.373\ \mathrm{k\Omega}$，故 $v_{out} = 2.5 \times 10 / (10.373 + 10) = 1.2271\ \mathrm{V}$（从 $v_{out} = 1.25\ \mathrm{V}$ 出发做一次不动点迭代已可得 $1.2270\ \mathrm{V}$）。

## 评分说明

+2：由自洽分压方程（解二次方程或迭代求解）得出 $v_{out} = 1.226\text{–}1.228\ \mathrm{V}$，且 $R_1 \approx 10.37\ \mathrm{k\Omega}$。+1：方法正确但有小计算疏漏（结果偏差在 $\pm 0.005\ \mathrm{V}$ 以内），或在计算 $R_1$ 平均端电压时漏计 $v_{out}$（按平均电压 $1.25\ \mathrm{V}$ 算得 $\approx 1.2346\ \mathrm{V}$）。0：列出了正确方程但未解出，或在其余步骤正确的前提下将电压系数符号取反（得 $\approx 1.274\ \mathrm{V}$）。−2（作为事实断言）：将 $K$ 的数量级读错（如把 $20{,}000\ \mathrm{ppm/V}$ 当作 $20\ \mathrm{V^{-1}}$，或当作 $200\ \mathrm{ppm/V}$ 从而声称该效应可忽略），或忽略电压系数声称 $v_{out} = 1.25\ \mathrm{V}$ 精确成立。
