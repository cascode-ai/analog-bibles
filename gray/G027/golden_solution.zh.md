# G027 解答

## 参考答案

当 $L\gtrsim 1\ \mu\mathrm m$ 时，不计速度饱和的模型误差在 10% 以内（在 $L\approx 1.01\ \mu\mathrm m$ 处恰好高估 10%，即 $g_{m0}/g_m=1.10$；在 $L\approx 0.91\ \mu\mathrm m$ 处 $g_m/g_{m0}=0.90$）。在 $L=0.4\ \mu\mathrm m$ 时，不计速度饱和对 $g_m$ 高估约 26%。

采用本章分段速度饱和模型（$\mathcal E\le\mathcal E_c$ 时 $v_d(\mathcal E)=\mu_n\mathcal E/(1+\mathcal E/\mathcal E_c)$，$\mathcal E\ge\mathcal E_c$ 时封顶于 $v_{scl}=\mu_n\mathcal E_c/2$，$\lambda=0$），取二氧化硅介电常数 $\epsilon_{ox}=3.9\epsilon_0\approx 3.453\times10^{-11}\ \mathrm{F/m}$，$C_{ox}=\epsilon_{ox}/t_{ox}=50\epsilon_{ox}/L$，$V_{ov}=V_{GS}-V_t=0.1\ \mathrm V$，$V_c=\mathcal E_c L$，并令 $x=V_{ov}/V_c$：

- 计入速度饱和（有源区，$I_D=\tfrac{1}{2}\mu_n C_{ox}(W/L)V_{ov}^2/(1+x)$）：
  $$g_m=\mu_n C_{ox}\frac{W}{L}V_{ov}\,\frac{1+x/2}{(1+x)^2}.$$
- 不计速度饱和：$g_{m0}=\mu_n C_{ox}\dfrac{W}{L}V_{ov}\propto 1/L^2$。
- 比值（与 $C_{ox}$ 无关）：$\dfrac{g_m}{g_{m0}}=\dfrac{1+x/2}{(1+x)^2}\approx 1-\dfrac{3}{2}\dfrac{V_{ov}}{\mathcal E_c L}$（$x\ll 1$）。

| $L$（$\mu\mathrm m$） | $t_{ox}$（$\text{\AA}$） | $\mu_n C_{ox}$（$\mu\mathrm{A/V^2}$） | $g_m$（$\mu\mathrm S$） | $g_{m0}$（$\mu\mathrm S$） | $g_{m0}/g_m - 1$ |
|---|---|---|---|---|---|
| 10 | 2000 | 7.77 | 0.769 | 0.777 | 1.0% |
| 5 | 1000 | 15.5 | 3.05 | 3.11 | 2.0% |
| 2 | 400 | 38.8 | 18.5 | 19.4 | 5.0% |
| 1 | 200 | 77.7 | 70.6 | 77.7 | 10.1% |
| 0.8 | 160 | 97.1 | 108 | 121 | 12.7% |
| 0.5 | 100 | 155 | 258 | 311 | 20.4% |
| 0.4 | 80 | 194 | 386 | 486 | 25.6% |

## 评分说明

- +2 分：在整个长度范围内计算计入与不计速度饱和的 $g_m$（至少两端点在 $\pm 5\%$ 内：$10\ \mu\mathrm m$ 处 $\approx 0.77\ \mu\mathrm S$，$0.4\ \mu\mathrm m$ 处 $\approx 386$ 对比 $486\ \mu\mathrm S$），体现 $g_{m0}\propto 1/L^2$ 的缩放关系，并将 10% 误差边界确定在 $0.85$ 至 $1.10\ \mu\mathrm m$ 之间（两种 10% 误差定义均可）。
- +1 分：边界正确但表中有个别数值失误，或数值正确但边界略超出范围（$0.8$–$1.15\ \mu\mathrm m$）。
- 0 分：数值正确，但直接套用经验判据 $V_{ov}<0.1\mathcal E_c L$（$\approx 0.67\ \mu\mathrm m$）作为边界（该处 $g_m$ 实际高估约 15%）；或仅算了少数长度而未给出适用范围结论。
- -2 分（作为事实断言）：断言速度饱和会增大 $g_m$；采用固定 $C_{ox}$（忽略 $t_{ox}=L/50$）导致缩放规律错误；或把边界放在明显错误的长度（如 $0.1\ \mu\mathrm m$ 或 $5\ \mu\mathrm m$）。
