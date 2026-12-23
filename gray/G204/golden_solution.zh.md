$v_o/v_i = -\dfrac{\beta(\beta + 2)R_L}{R_S + r_{\pi1} + (\beta + 1)r_{\pi2}} \approx -49.1$。

- $g_{m1} = I_{C1}/V_T \approx 0.385\ \mathrm{mA/V}$，$r_{\pi1} = \beta V_T/I_{C1} = 260\ \mathrm{k\Omega}$；$g_{m2} = I_{C2}/V_T \approx 38.5\ \mathrm{mA/V}$，$r_{\pi2} = \beta V_T/I_{C2} = 2.6\ \mathrm{k\Omega}$。
- 输入电阻（input resistance）$R_i = r_{\pi1} + (\beta + 1)r_{\pi2} = 260\ \mathrm{k\Omega} + 262.6\ \mathrm{k\Omega} = 522.6\ \mathrm{k\Omega}$；$i_{b1} = v_i/(R_S + R_i) = v_i/(622.6\ \mathrm{k\Omega})$。
- $i_{b2} = (\beta + 1)i_{b1}$；输出电流 $i_{c1} + i_{c2} = \beta i_{b1} + \beta(\beta + 1)i_{b1} = \beta(\beta + 2)i_{b1} = 10\,200\,i_{b1}$。
- $v_o = -10\,200 \times 3\ \mathrm{k\Omega}\,i_{b1}$ → $v_o/v_i = -(10\,200 \times 3\ \mathrm{k\Omega})/(622.6\ \mathrm{k\Omega}) \approx -49.1$。

## 评分说明

+2：−49.1（允许中间舍入带来 ±2% 误差），且采用正确的达林顿拓扑与方法（$R_i = r_{\pi1} + (\beta + 1)r_{\pi2} \approx 523\ \mathrm{k\Omega}$，计入 $R_S$，且计入两个集电极电流 $i_{c1} + i_{c2} = \beta(\beta + 2)i_{b1}$）。+1：忽略 $Q_1$ 的集电极电流（$\beta(\beta + 1)$，得到 −48.7），或存在其他轻微疏漏或未说明的 $\beta + 1 \approx \beta$ / $\beta + 2 \approx \beta$ 近似（例如分子用 $\beta^2$ 得到 −48.2，或在分子与 $R_i$ 中同时略去 $+1$/$+2$ 得到 −48.4）。0：小信号模型与方法正确（计入 $R_S$、$R_i$ 及两个集电极电流），但因算术或单位笔误导致结果明显错误。−2（作为事实断言）：忽略 $R_S$（约 −58.6）、漏掉 $r_{\pi1}$ 或 $R_i$ 中的 $(\beta + 1)$ 阻抗折算（约 −84.4）、完全忽略输入级衰减（$-g_{m2}R_L \approx -115$，或同时忽略 $R_S$ 与 $r_{\pi1}$ 得到约 −116.5），或给出同相（正号）增益。
