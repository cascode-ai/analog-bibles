$V_{ov} = 0.2$ V，$L_{\text{eff}} = 2.0$ µm（$L_{\text{drwn}} = 2.18$ µm），$W/L_{\text{eff}} \approx 12.9$，$W \approx 25.8$ µm。每个器件栅面积 ≈ 56.2 µm²（$W \times L_{\text{drwn}}$），总计 ≈ 112 µm²（若用 $W \times L_{\text{eff}}$，则每管 ≈ 51.5 µm²，总计 ≈ 103 µm²）。

- (i) $M_2$ 在 $V_{DS2} \ge V_{ov}$ 时保持饱和，故 $V_{ov} \le 0.2$ V。
- (iii) $\Delta I_{OUT}/I_{OUT} = \lambda\,\Delta V_{OUT}/(1+\lambda V_{OUT}) < \lambda\,(1\ \mathrm{V})$；令 $\lambda\,(1\ \mathrm{V}) \le 0.01$（等价于 $r_o \approx 1/(\lambda I_D) \ge 2$ MΩ），得 $\lambda \le 0.01\ \mathrm{V^{-1}}$，$L_{\text{eff}} \ge 0.02/0.01 = 2.0$ µm。
- (ii) 确定尺寸时忽略 $1+\lambda V_{DS}$，有 $W/L_{\text{eff}} = 2I_D/(k'V_{ov}^2)$，故单管绘制栅面积为 $W L_{\text{drwn}} = \frac{2I_D}{k'V_{ov}^2}\,L_{\text{eff}}(L_{\text{eff}} + 2L_d)$（有效栅面积为 $W L_{\text{eff}} = \frac{2I_D}{k'V_{ov}^2}\,L_{\text{eff}}^2$）。两者均随 $L_{\text{eff}}$ 增大而增大、按 $1/V_{ov}^2$ 减小，因此取允许的最大过驱动电压（overdrive voltage）和允许的最短沟道长度时总面积最小：$V_{ov} = 0.2$ V，$L_{\text{eff}} = 2.0$ µm。
- $W/L_{\text{eff}} = 2(50\ \mu\mathrm{A})/(194\ \mu\mathrm{A/V^2}\times 0.04\ \mathrm{V^2}) = 12.89 \approx 12.9$，$W = 25.77 \approx 25.8$ µm（若在 $V_{DS} = V_{GS} = 0.8$ V 处保留 $1+\lambda V_{DS}$，则 $W \approx 25.6$ µm，总绘制栅面积 ≈ 111.5 µm²），$L_{\text{drwn}} = 2.0 + 2(0.09) = 2.18$ µm。用未舍入的 $W$ 计算，得 $W L_{\text{drwn}} \approx 56.2$ µm²（$2 W L_{\text{drwn}} \approx 112$ µm²），$W L_{\text{eff}} \approx 51.5$ µm²（$2 W L_{\text{eff}} \approx 103$ µm²）。
- 验证：$r_o \approx 1/(0.01 \times 50\ \mu\mathrm{A}) = 2.0$ MΩ；计入 $1+\lambda V_{DS}$ 后，即使在饱和区边缘的最坏情况（$V_{OUT}$ 从 0.2 V 增至 1.2 V），精确相对变化也仅为 $0.01/1.002 = 0.998\% < 1\%$，且 $V_{GS} = V_t + V_{ov} = 0.8$ V。

## 评分说明

本题为设计题：凡满足全部三项约束、面积最小且计算依据正确的设计均予接受。+2：$V_{ov} = 0.2$ V，$L_{\text{eff}} \approx 2$ µm（绘制长度 ≈ 2.18 µm），$W \approx 25$–26.5 µm，论证了面积在最大 $V_{ov}$ 和最短 $L$ 处取最小，并给出总面积（绘制面积 ≈ 112 µm² 或有效面积 ≈ 103 µm² 均可）。+1：设计正确但忽略了横向扩散（将绘制长度 $L = 2$ µm 直接当作有效长度，导致略微违反约束 (iii)），或 $W$ 有轻微计算疏漏。0：满足约束但非最小面积的设计（如取更小的过驱动电压或更长的 $L$），或仅求出部分尺寸。-2（将错误结论当作确定结果）：约束 (iii) 转换错误（如得出 $L = 0.2$ µm 或 $\lambda = 0.1\ \mathrm{V^{-1}}$）、平方律公式漏掉因子 2、将过驱动电压与 $V_{GS}$ 混淆（写为 $V_{GS} \le 0.2$ V），或声称面积随 $L$ 增大而减小。
