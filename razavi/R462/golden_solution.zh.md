$\overline{V_{n,in}^2} \approx 8kT\cdot\tfrac23\left(\dfrac{1}{g_{m1}} + \dfrac{g_{m3}}{g_{m1}^2}\right) \approx 1.90\times10^{-17}\ \mathrm{V^2/Hz}$（约 $1.9\times10^{-17}\ \mathrm{V^2/Hz}$），即约 $4.36\ \mathrm{nV/\sqrt{Hz}}$（约 $4.4\ \mathrm{nV/\sqrt{Hz}}$）；第二级的贡献 $< 0.1\%$。

- 第一级：在平方律饱和模型（$g_m = 2I_D/V_{OV}$）下，$g_{m1} = g_{m2} = 2.81\ \mathrm{mS}$ 对应 $1/g_{m1} = 355.9\ \Omega$，$g_{m3} = g_{m4} = 2(0.5\ \mathrm{mA})/0.25\ \mathrm{V} = 4\ \mathrm{mS}$ 对应 $g_{m3}/g_{m1}^2 = 506.6\ \Omega$，未舍入之和为 $862.5\ \Omega$。取 $k = 1.38\times10^{-23}\ \mathrm{J/K}$、$T = 300\ \mathrm{K}$，得 $8kT\cdot\tfrac23 = 2.208\times10^{-20}\ \mathrm{J}$，故 $\overline{V_{n,in}^2} = 1.90\times10^{-17}\ \mathrm{V^2/Hz}$（$4.36\ \mathrm{nV/\sqrt{Hz}}$）。尾电流（tail current）管 $M_7$ 在一阶近似下只贡献共模（common-mode）噪声。
- 第二级：$g_{m5} = g_{m6} = 2(1\ \mathrm{mA})/0.25\ \mathrm{V} = 8\ \mathrm{mS}$，$M_5$ 和 $M_6$ 的噪声折合到节点 $Y$（$M_5$ 的栅极）为 $4kT\cdot\tfrac23\,(g_{m5}+g_{m6})/g_{m5}^2 = 2.76\times10^{-18}\ \mathrm{V^2/Hz}$。估算典型第一级增益（例如取题中未给出的典型值 $\lambda_p = 0.2\ \mathrm{V^{-1}}$、$\lambda_n = 0.1\ \mathrm{V^{-1}}$，得 $A_1 = g_{m1}(r_{O2}\parallel r_{O4}) = 18.73$），除以 $A_1^2 \approx 351$ 后为 $7.9\times10^{-21}\ \mathrm{V^2/Hz}$（仅占第一级的 $0.04\%$；即使 $A_1 = 10$ 也仅占 $0.14\%$），可以忽略。
- NMOS 电流镜负载管 $M_3$/$M_4$ 的贡献大于输入对管（$506.6\ \Omega$ 对比 $355.9\ \Omega$），因为 $g_{m3} > g_{m1}$；增大 $M_3$/$M_4$ 的过驱动电压可以减小这一贡献。

## 评分说明

- +2：给出第一级表达式 $8kT\gamma(1/g_{m1} + g_{m3}/g_{m1}^2)$（$\gamma = 2/3$）与 $g_{m3} = 4\ \mathrm{mS}$，最终噪声在 4.1–4.6 nV/√Hz（$1.7\times10^{-17}$–$2.1\times10^{-17}\ \mathrm{V^2/Hz}$）范围内，并合理说明第二级噪声可忽略（且尾电流管 $M_7$ 在一阶近似下抵消）。
- +1：表达式正确但有轻微算术或舍入失误，或未加说明而略去第二级分析。
- 0：漏掉或错算因子 2（如写成 $4kT$ 而非 $8kT$）、只计入输入对管项，或在输入对管项正确的前提下负载项有非原理性失误。
- −2（作为结论断言）：声称第二级噪声占主导、把负载项权重写成 $1/g_{m3}$ 而非 $g_{m3}/g_{m1}^2$，或把尾电流管 $M_7$ 计为差模噪声贡献者。
