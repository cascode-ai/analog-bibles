$R_{out} = \dfrac{1}{g_{m1}+g_{ds1}} \approx 475\ \Omega$（$\approx 1/g_{m1} \approx 477\ \Omega$；若将 10-kΩ 负载电阻并联计入，则 $\approx 453\ \Omega$）。

- 在 $v_{OUT} = 0$ V 时，10-kΩ 电阻中直流电流为零，50-pF 电容在直流（以及低频小信号分析）下视为开路，因此 M1 流过电流沉的 200 µA 电流，且 $V_{DS1} = +2.5$ V（处于饱和区，$V_{OV1} \approx 0.19$ V，$v_{IN} = V_{GS1} \approx 0.89$ V $\in [-2.5, +2.5]$ V）。
- 采用常规一阶平方律公式（在 $I_{D1}$ 和 $g_{m1}$ 中略去 $\lambda V_{DS1} \ll 1$）：$g_{m1} = \sqrt{2K'_N(W/L)I_{D1}} = \sqrt{2\cdot 110\ \mu\mathrm{A/V^2}\cdot 100\cdot 200\ \mu\mathrm A} \approx 2.098$ mS（$1/g_{m1} \approx 477\ \Omega$），$g_{ds1} = \lambda I_{D1} = 8.0\ \mu$S，得 $R_{out} = 1/(g_{m1}+g_{ds1}) \approx 475\ \Omega$；若再并联 $R_L = 10$ kΩ，得 $R_{out} = 1/(g_{m1}+g_{ds1}+1/R_L) \approx 453\ \Omega$（若略去 $g_{ds1}$ 则 $\approx 455\ \Omega$）。
- 若在偏置方程中保留沟道长度调制因子 $(1+\lambda V_{DS1}) = 1.10$（$V_{OV1} = 2/11\ \mathrm V \approx 0.182$ V），则 $g_{m1} = \sqrt{2K'_N(W/L)I_{D1}(1+\lambda V_{DS1})} = 2.200$ mS，$g_{ds1} = \lambda I_{D1}/(1+\lambda V_{DS1}) \approx 7.27\ \mu$S，不计 $R_L$ 时得 $R_{out} \approx 453\ \Omega$（$1/g_{m1} \approx 455\ \Omega$），计入 $R_L$ 时得 $\approx 433\ \Omega$（不计 $g_{ds1}$ 时 $\approx 435\ \Omega$）；该解法同样正确。

## 评分说明

+2：按常规一阶公式 $g_{m1} = \sqrt{2K'_N(W/L)I_{D1}}$ 计算，从放大器输出端看进去得 470–480 Ω（若明确计入 $R_L = 10$ kΩ 则为 450–460 Ω）；或在偏置中保留 $(1+\lambda V_{DS1}) = 1.10$ 因子（$g_{m1} = 2.20$ mS）而不计 $R_L$ 得 450–458 Ω（明确计入 $R_L$ 得 430–438 Ω）；两种模型下略去 $g_{ds1}$ 均可接受。+1：源极跟随器分析方法正确（$I_{D1} = 200\ \mu$A 且 $R_{out} \approx 1/g_{m1}$），但存在轻微算术或舍入笔误。0：给出正确的小信号表达式（$1/(g_{m1}+g_{ds1})$ 或 $1/g_{m1}$，计入或不计 $R_L$ 均可）但未算出数值，或表达式正确但出现明显的非概念性计算疏漏（例如 $g_{m1}$ 漏掉系数 2）。−2（作为事实断言）：给出 kΩ 量级的数值（例如 4.3 kΩ 或 $r_{ds1} \parallel R_L \approx 9.3$ kΩ），按共源级处理而取 $R_{out} = r_{ds1}$，或误用 p 沟道参数（$K'_P = 50\ \mu\mathrm{A/V^2}$，得到 $\approx 707\ \Omega$）。
