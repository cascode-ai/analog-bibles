采用均匀分布式 RC 线模型且不另加终端负载时，导线自身的 Elmore 延迟为 $T_D = 0.44\ \mathrm{ps}$；驱动源的集总时间常数为 $R_SC_{wire} = 22\ \mathrm{ps}$，正好是前者的 50 倍。驱动源起主导作用。

- $R_{wire} = R_\square (L/W) = (0.04\ \Omega/\square)(1000\ \mu\mathrm{m}/2\ \mu\mathrm{m}) = 20\ \Omega$。
- $C_{wire} = (7.0\ \mathrm{aF/\mu m^2} \times 2\ \mu\mathrm{m} + 30\ \mathrm{aF/\mu m}) \times 1000\ \mu\mathrm{m} = 44\ \mathrm{fF}$（$14\ \mathrm{fF}$ 平板电容 + $30\ \mathrm{fF}$ 边缘电容）。
- 导线自身的分布式延迟：$T_D = \tfrac12 R_{wire}C_{wire} = 0.44\ \mathrm{ps}$（Elmore 延迟）。若采用另一种度量——理想零阻抗驱动源下导线自身的 50% 阶跃响应延迟——则 $T_{50} \approx 0.38 R_{wire}C_{wire} = 0.334\ \mathrm{ps} \approx 0.33\ \mathrm{ps}$。
- 集总时间常数：$\tau_{lumped} = R_SC_{wire} = (500\ \Omega)(44\ \mathrm{fF}) = 22\ \mathrm{ps}$。计入导线电阻后，从源到末端的总 Elmore 延迟为 $T_{total} = (R_S + R_{wire}/2)C_{wire} = 22.44\ \mathrm{ps} \approx 22.4\ \mathrm{ps}$（导线电阻仅贡献约 2%）。
- 与 1 μm 宽的导线（$T_D = 0.74\ \mathrm{ps}$，$R_SC_{wire} = 18.5\ \mathrm{ps}$，$T_{total} = 19.24\ \mathrm{ps}$）相比：宽度加倍使 $R_{wire}$ 减半（$40\ \Omega \to 20\ \Omega$）并使底面平板电容加倍（$7\ \mathrm{fF} \to 14\ \mathrm{fF}$），而边缘电容保持在 $30\ \mathrm{fF}$ 不变。由于边缘电容项不随宽度增大，总电容仅增大 19%（$37\ \mathrm{fF} \to 44\ \mathrm{fF}$），因此导线自身的延迟下降；但在 500 Ω 驱动源下，起主导作用的 $R_SC_{wire}$ 随附加电容增大，故总体延迟反而变长。

## 评分说明

+2：$R_{wire} = 20\ \Omega$，$C_{wire} = 44\ \mathrm{fF}$，集总时间常数 $R_SC_{wire} = 22\ \mathrm{ps}$，并正确给出对“通过导线的延迟”的任一合理解读——导线自身分布式延迟约 $0.44\ \mathrm{ps}$（$\tfrac12 R_{wire}C_{wire}$）或约 $0.33\ \mathrm{ps}$（$0.38 R_{wire}C_{wire}$），或从源到末端的总 Elmore 延迟 $(R_S + R_{wire}/2)C_{wire} = 22.44\ \mathrm{ps} \approx 22.4\ \mathrm{ps}$——以上数值均在 $\pm 5\%$ 容差内，且得出“与 $R_SC_{wire}$ 相比导线自身贡献可忽略”的结论。50 倍比值（约 2% 占比）适用于 $\tfrac12 RC$；采用允许的 $0.38 RC$ 度量时，相对 $R_SC_{wire}$ 的比值约为 66 倍（约 1.5%）。

+1：方法和结论正确，仅存在单一孤立的数值计算失误。

0：方法其余部分正确但忽略边缘电容（$C_{wire} = 14\ \mathrm{fF}$，得到 $T_D = 0.14\ \mathrm{ps}$ 和 $R_SC_{wire} = 7\ \mathrm{ps}$），或将边缘电容随宽度加倍（$C_{wire} = 74\ \mathrm{fF}$，得到 $T_D = 0.74\ \mathrm{ps}$ 和 $R_SC_{wire} = 37\ \mathrm{ps}$），或数值正确但未进行比较。

−2（作为事实断言）：电阻公式错误（例如认为加宽使电阻加倍，或用 $W/L$ 计算方块数），在 $T_D$ 中用源电阻 $R_S$ 代替导线电阻 $R_{wire}$，或声称导线自身延迟与 $R_SC_{wire}$ 相当甚至更大。
