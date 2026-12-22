$\Delta V_{GS} \approx 90$ mV（每十倍电流）；$g_m \approx 0.26$ mS（256 µS）。
- $I_2/I_1 = \exp(\Delta V_{GS}/\zeta V_T) = 10$，因此 $\Delta V_{GS} = \zeta V_T\ln 10 = 1.5 \times 26\ \mathrm{mV} \times 2.303 \approx 89.8$ mV（若 $V_T$ = 25 mV，则为 86 mV）。
- $g_m = \partial I_D/\partial V_{GS} = I_D/(\zeta V_T) = 10\ \mu\mathrm{A}/(1.5 \times 26\ \mathrm{mV}) \approx 256\ \mu$S（≈ 1/3.9 kΩ；若 $V_T$ = 25 mV，则为 267 µS）。

## 评分说明

两问权重相同（采用 −2 至 +2 评分档位）。接受 $V_T$ 在 25–26 mV 之间：$\Delta V_{GS}$ 的合理范围为 86–90 mV，$g_m$ 的合理范围为 256–267 µS（超出该范围可接受约 ±3% 的误差）。

- +2：两问均采用正确的亚阈值关系且数值在容差范围内（写作 $\zeta V_T$ 与 $\ln 10$，或等价形式如每十倍电流 $\zeta \times 60$ mV 均可）。
- +1：两问均采用正确的亚阈值关系，其中一问数值在容差范围内，另一问仅有轻微的计算、舍入或单位换算失误。
- 0：一问正确，另一问缺失或错误（不属于 +1 与 −2 所列情形）；或两问均采用正确的亚阈值关系，但两问均有计算或单位换算失误。
- −2（明确作为结论）：漏掉或倒置 $\zeta$（例如写成每十倍 60 mV、40 mV，或 $g_m = I_D/V_T \approx 385\ \mu\mathrm{S}$）；漏掉 $\ln 10$ 而写成 39 mV；或在亚阈值区使用平方律跨导公式。
