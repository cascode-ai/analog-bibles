在 $I_D$ 固定时：
- $V_{GS}-V_{TH} = (3I_D/\beta)^{1/3} \propto (W/L)^{-1/3}$ 减小，但比平方律的 $(W/L)^{-1/2}$ 减小得更慢：$W/L$ 增大到 8 倍才使过驱动电压（overdrive voltage）减半，而平方律只需 4 倍。
- $g_m = 3I_D/(V_{GS}-V_{TH}) = (3I_D)^{2/3}\beta^{1/3} \propto (W/L)^{1/3}$ 以无穷大的初始斜率上升，曲线向下凹，比平方律的 $\sqrt{W/L}$ 上升得更慢：要使 $g_m$ 加倍，需要 8 倍的 $W/L$。
- 随着 $W/L$ 增大、过驱动电压趋近于零，器件进入弱反型，$g_m$ 趋于平坦，稳定在 $I_D/(\xi V_T)$，与平方律器件一样。该模型的 $g_m$ 在 $V_{GS} - V_{TH} \approx 3\xi V_T \approx 0.12$ V 附近达到这一极限。

![I_D 恒定时 g_m 与过驱动电压随 W/L 的变化](/q/R520/solution-curves.zh.svg)
