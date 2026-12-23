约 $0.5\ \mathrm{mV}$。
- 失调消除后，整体输入参考失调为 $V_{OS,tot} = V_{OS}/(1 + A_v) \approx V_{OS}/A_v$（忽略 $C_{in}$ 和电荷注入）。
- 在偏置电流、沟道长度 $L$ 和负载不变的条件下把输入差分对的宽度 $W$ 加倍：阈值失配（threshold mismatch）$\Delta V_{TH} \propto 1/\sqrt{WL}$ 减小为原来的 $1/\sqrt{2}$；过驱动电压（overdrive voltage）$V_{ov} \propto 1/\sqrt{W}$ 减小为原来的 $1/\sqrt{2}$（跨导 $g_{mN} \propto \sqrt{W}$ 增大为原来的 $\sqrt{2}$ 倍），因此负载失配项也减小为原来的 $1/\sqrt{2}$，输入对管 $W/L$ 失配项至少减小为原来的 $1/\sqrt{2}$（按 Pelgrom 面积律减小为原来的 $1/2$）。在通常由 $\Delta V_{TH}$ 和负载失配主导的情况下，放大器自身失调减小为 $V_{OS}' \approx V_{OS}/\sqrt{2}$。
- 电压增益 $A_v = g_m R_{out}$ 增大为原来的 $\sqrt{2}$ 倍，因为 $g_m = \sqrt{2\mu_n C_{ox}(W/L)I_D} \propto \sqrt{W}$，而输出电阻 $R_{out}$（不变的负载与 $r_O = 1/(\lambda I_D)$ 并联）保持不变。
- 总体（$A_v \gg 1$ 时）：$V_{OS,tot}' \approx 1\ \mathrm{mV}/(\sqrt{2}\cdot\sqrt{2}) = 0.5\ \mathrm{mV}$（更精确地为 $\frac{1 + A_v}{\sqrt{2} + 2A_v}\times 1\ \mathrm{mV}$，$A_v = 10$ 时为 $0.51\ \mathrm{mV}$，$A_v \ge 30$ 时为 $0.50\ \mathrm{mV}$）。

## 评分说明

+2：给出 $\approx 0.5\ \mathrm{mV}$，且将两项效应清晰地应用于残余失调 $V_{OS}/(1 + A_v) \approx V_{OS}/A_v$：放大器自身失调减小为原来的 $1/\sqrt{2}$（面积增大降低 $\Delta V_{TH}$，过驱动电压降低 / 跨导增大降低负载失配项与 $W/L$ 失配项；若进一步指出按 Pelgrom 面积律输入对管 $W/L$ 失配项按 $1/2$ 减小而由 $\Delta V_{TH}$ 与负载失配主导，同样给满分）以及增益增大为原来的 $\sqrt{2}$ 倍（$I_D$、$L$ 和负载不变时 $g_m \propto \sqrt{W}$）。
+1：给出 $0.5\ \mathrm{mV}$，但两项效应中有一项论证较为粗略。
0：仅考虑其中一项效应而得到 $\approx 0.71\ \mathrm{mV}$，其余推导合理。
-2（作为结论断言）：认为失调仍为 $1\ \mathrm{mV}$（声称失调消除使结果与放大器无关）、失调反而增大，或在平方律器件假设下断言增益与 $W$ 成正比从而得出 $0.25\ \mathrm{mV}$。
