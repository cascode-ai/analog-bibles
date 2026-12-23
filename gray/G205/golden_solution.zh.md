$v_o/v_i = -\dfrac{\beta(\beta + 1)R_L}{R_S + r_{\pi1} + (\beta + 1)r_{\pi2}} \approx -48.7$。

- $r_{\pi1} = 260\ \mathrm{k\Omega}$，$r_{\pi2} = 2.6\ \mathrm{k\Omega}$；$R_i = r_{\pi1} + (\beta+1)r_{\pi2} = 522.6\ \mathrm{k\Omega}$。
- $i_{b2} = (\beta+1)i_{b1}$，$i_{c2} = \beta(\beta+1)i_{b1} = 10100\,i_{b1}$，$i_{b1} = v_i/(R_S + R_i)$。
- $v_o/v_i = -10100\times3\ \mathrm{k\Omega}/622.6\ \mathrm{k\Omega} \approx -48.7$。

## 评分说明

+2：−48.7（允许中间舍入带来 ±2% 误差），且采用正确的共集–共射拓扑与方法（$R_i = r_{\pi1} + (\beta+1)r_{\pi2} \approx 523\ \mathrm{k\Omega}$，计入 $R_S$，且只有 $Q_2$ 的集电极电流 $i_{c2} = \beta(\beta+1)i_{b1}$ 流过 $R_L$）。+1：共集–共射拓扑正确，但存在轻微疏漏或未说明的 $\beta+1 \approx \beta$ 近似（例如分子用 $\beta^2$ 代替 $\beta(\beta+1)$ 得到 −48.2，或在分子与 $R_i$ 中同时略去 $+1$ 得到 −48.4）。0：小信号模型与方法正确（计入 $R_S$、$R_i$ 且 $R_L$ 中仅含 $i_{c2}$），但因算术或单位笔误导致数值错误。−2（作为事实断言）：忽略 $R_S$（约 −58.0）、漏掉 $r_{\pi1}$ 或 $R_i$ 中的 $(\beta+1)$ 阻抗折算（约 −83.6）、完全忽略输入级衰减（$-g_{m2}R_L \approx -115$）、按达林顿级将 $Q_1$ 的集电极电流计入输出（$\beta(\beta+2)$，约 −49.1），或给出同相（正号）增益。
