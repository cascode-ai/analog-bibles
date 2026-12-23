$V_{ON} \approx 0.757\ \mathrm{V}$，即比 $V_T$ 高 $f_{ast} \approx 56.7\ \mathrm{mV}$。

- $T = 300\ \mathrm{K}$ 时的热电压：$kT/q = 25.85\ \mathrm{mV}$。
- 快表面态项：将 $\mathrm{COX} = 24.7\times10^{-4}\ \mathrm{F/m^2} = 2.47\times10^{-7}\ \mathrm{F/cm^2}$ 换算为与 $\mathrm{NFS}$ 相同的面积单位（在 SPICE Level 2/3 约定中，$\mathrm{NFS}$ 隐含“每伏特能带弯曲”量纲，即 $\mathrm{cm^{-2}\,V^{-1}}$，因此 $C_{fs} = q\cdot\mathrm{NFS}$ 的单位为 $\mathrm{F/cm^2}$，该比值无量纲）：
  $$
  \frac{q\cdot\mathrm{NFS}}{\mathrm{COX}} = \frac{(1.6022\times10^{-19}\ \mathrm{C})(7\times10^{11}\ \mathrm{cm^{-2}\,V^{-1}})}{2.47\times10^{-7}\ \mathrm{F/cm^2}} = 0.454.
  $$
- 体效应 / 耗尽层项（$v_{SB} = 0$，$f_s = f_n = 1$，$\mathrm{PHI} = 0.7\ \mathrm{V}$）：$(0.4\sqrt{0.7} + 0.7)/(2\times0.7) = (0.3347 + 0.7)/1.4 = 0.739$。
- 用未舍入中间值合并：$f_{ast} = 25.852\ \mathrm{mV}\times(1 + 0.4541 + 0.7390) = 25.852\ \mathrm{mV}\times 2.1931 \approx 56.7\ \mathrm{mV}$，因此 $V_{ON} = 0.7\ \mathrm{V} + 0.0567\ \mathrm{V} \approx 0.757\ \mathrm{V}$。（方括号内的值 $\approx 2.19$，起亚阈值斜率因子 $n$ 的作用。）

## 评分说明

+2：$f_{ast} \approx 56.7\ \mathrm{mV}$（$\pm 5\%$，即 53.9–59.5 mV）且 $V_{ON} \approx 0.757\ \mathrm{V}$，方括号内三项（$1$、$0.454$、$0.739$）均计算正确（取 $kT/q = 25.85\text{–}26\ \mathrm{mV}$，或由 $t_{ox}$ 重新计算 $\mathrm{COX} = \varepsilon_{ox}/t_{ox} \approx 2.467\times10^{-7}\ \mathrm{F/cm^2}$ 得到 $0.455$，均在容差内并给 +2）。+1：有轻微算术偏差使 $f_{ast}$ 落在 $\pm 10\%$ 内（超出 $\pm 5\%$），或正确算出 $f_{ast} \approx 56.7\ \mathrm{mV}$ 但未完成最后一步 $V_{ON} = V_T + f_{ast}$，或仅给出正确的 $V_{ON}$ 而无分项计算过程。0：$\mathrm{NFS}$ 项遗漏 $\mathrm{cm^2}\leftrightarrow\mathrm{m^2}$ 面积单位换算（直接用 $\mathrm{cm^{-2}}$ 的 $\mathrm{NFS}$ 除以 $\mathrm{F/m^2}$ 的 $\mathrm{COX}$，得到 $q\cdot\mathrm{NFS}/\mathrm{COX} \approx 4.54\times10^{-5}$、$f_{ast} \approx 45.0\ \mathrm{mV}$、$V_{ON} \approx 0.745\ \mathrm{V}$），或出现另一处单项错误（例如漏掉 $f_n$），但其余各项及加 $V_T$ 正确且 $f_{ast}$ 仍在 2 倍误差以内。−2（作为事实断言）：$V_{ON}$ 小于 $V_T$，单位换算错误导致 $f_{ast}$ 达到伏特或微伏量级（例如 $10^4$ 换算方向颠倒得到 $f_{ast} \approx 117\ \mathrm{V}$），或公式套用错误使 $f_{ast}$ 偏差超过 2 倍。
