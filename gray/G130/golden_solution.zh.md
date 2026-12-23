忽略交越失真、设 $\beta_F$ 很大（$I_{c1}\approx I_{e1}$）且 $V_o = \hat V\sin\theta$（$\theta = \omega t$，三种幅度均远低于饱和极限 $V_{CC}-V_{CE(\text{sat})} = 14.8$ V）：$0 < \theta < \pi$ 时 $I_{c1} = (\hat V/R_L)\sin\theta$，后半周期（$\pi < \theta < 2\pi$）为 $0$；在整个周期内 $V_{ce1} = V_{CC} - V_o = 15 - \hat V\sin\theta$（$Q_2$ 导通时升到 15 V 以上）；$0 < \theta < \pi$ 时 $P_{c1} = (\hat V/R_L)\sin\theta\,(15 - \hat V\sin\theta)$，$\pi < \theta < 2\pi$ 时为 $0$。
- $\hat V = 11.5$ V：$I_{c1}$ 为峰值 5.75 mA 的半正弦波；$V_{ce1}$ 在 3.5 V（$\theta = 90^\circ$）到 26.5 V（$\theta = 270^\circ$）之间变化。由于 $\hat V > V_{CC}/2 = 7.5$ V，$P_{c1}$ 在每个导通半周期内有两个峰：最大值 $V_{CC}^2/(4R_L) = 28.125\ \mathrm{mW} \approx 28.1$ mW 出现在 $\sin\theta = 7.5/11.5$ 处（$\theta \approx 40.7^\circ$ 和 $139.3^\circ$），$\theta = 90^\circ$ 处凹陷至 $5.75\ \mathrm{mA} \times 3.5\ \mathrm{V} = 20.125\ \mathrm{mW} \approx 20.1$ mW。平均功耗 $\bar P_{c1} \approx 10.9$ mW。
- $\hat V = 6$ V：$I_{c1}$ 峰值 3 mA；$V_{ce1}$ 在 9 V 到 21 V 之间；$P_{c1}$ 为单峰，在 $\theta = 90^\circ$ 处达到峰值 $3\ \mathrm{mA} \times 9\ \mathrm{V} = 27$ mW。平均功耗 $\bar P_{c1} \approx 9.8$ mW。
- $\hat V = 3$ V：$I_{c1}$ 峰值 1.5 mA；$V_{ce1}$ 在 12 V 到 18 V 之间；$P_{c1}$ 为单峰，在 $\theta = 90^\circ$ 处达到峰值 $1.5\ \mathrm{mA} \times 12\ \mathrm{V} = 18$ mW。平均功耗 $\bar P_{c1} \approx 6.0$ mW。
- （整周期平均功耗：$\bar P_{c1} = \hat V V_{CC}/(\pi R_L) - \hat V^2/(4R_L)$。）

![Q1 集电极电流：0 至 180 度内为峰值 5.75、3、1.5 mA 的半正弦，180 至 360 度为零](/q/G130/solution-current.zh.svg)

![Q1 集电极-发射极电压：以 15 V 为中心、与输出反相的正弦波，90 度处最小值 3.5、9、12 V，270 度处最大值 26.5、21、18 V](/q/G130/solution-vce.zh.svg)

![Q1 瞬时功耗：11.5 V 时为 28.1 mW 双峰、中间谷值 20.1 mW，6 V 与 3 V 时为 27 mW 与 18 mW 单峰，后半周为零](/q/G130/solution-power.zh.svg)

## 评分说明

+2：波形形状正确（电流为半正弦、$V_{ce1}$ 以 15 V 为中心且与输出反相的正弦波、截止半周功耗为零），且三种幅度的关键数值均在 ±3% 以内：电流峰值 5.75 / 3 / 1.5 mA，$V_{ce1}$ 范围（3.5–26.5 V / 9–21 V / 12–18 V），以及功耗峰值 28.1 mW（$\theta \approx 40.7^\circ$ 与 $139.3^\circ$ 处双峰、$\theta = 90^\circ$ 处谷值 20.1 mW）/ 27 mW / 18 mW。平均功耗为可选项。+1：其余均正确，仅遗漏 11.5 V 时的双峰形状（将其按单峰画在 $\theta = 90^\circ$ 处且正确算得 $P_{c1}(90^\circ) = 20.1$ mW），或单个幅度的数值出现轻微失误。0：波形形状基本正确，但关键数值大都缺失或算错，且未断言下述 −2 档概念错误。−2（作为事实断言）：将 $V_{ce1}$ 画为恒定值或认为 $I_{c1}$ 在两个半周都导通，认为 $Q_1$ 截止期间仍有非零功耗，或使用错误的功耗公式（例如用 $I_{c1}V_o$ 或 $I_{c1}V_{CC}$ 代替 $I_{c1}(V_{CC}-V_o)$，导致 $\hat V = 11.5$ V 处给出 66.1 mW 或 86.3 mW 等错误峰值）。
