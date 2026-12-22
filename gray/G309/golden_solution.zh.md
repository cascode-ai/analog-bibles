$C \approx 7.8$ pF；压摆率 $\approx 77$ V/μs，约为原来 2 V/μs 的 38.5 倍。

- 原电路：输入级跨导 $g_{mI} = g_{m1} = 10\ \mu\mathrm{A}/26\ \mathrm{mV} = 0.385\ \mathrm{mA/V}$；$\omega_u = g_{mI}/C = (0.385\ \mathrm{mA/V})/(10\ \mathrm{pF}) = 3.85 \times 10^7\ \mathrm{rad/s}$（6.1 MHz）；$\mathrm{SR} = I_{EE}/C = 20\ \mu\mathrm{A}/10\ \mathrm{pF} = 2\ \mathrm{V/\mu s}$。
- PMOS 输入：由于 $g_{mI} = g_m = 300\ \mu\mathrm{A/V}$，要得到相同的 $\omega_u$，需要 $C = g_{mI}/\omega_u = (300\ \mu\mathrm{A/V})/(3.85 \times 10^7\ \mathrm{rad/s}) = 7.8\ \mathrm{pF}$。
- 新的 $\mathrm{SR} = I_{EE}/C = 600\ \mu\mathrm{A}/7.8\ \mathrm{pF} = 77\ \mathrm{V/\mu s}$。改善倍数 $= (I_{EE}/g_{mI})_{\text{new}}/(I_{EE}/g_{mI})_{\text{old}} = (600\ \mu\mathrm{A}/300\ \mu\mathrm{A/V})/(20\ \mu\mathrm{A}/0.385\ \mathrm{mA/V}) = 2\ \mathrm{V}/0.052\ \mathrm{V} = 38.5$。

（注：77 V/μs 为输入级受限压摆率；若沿用 [图 1] 中的 300 μA 第二级上拉电流源不变，正向压摆率受限于 $300\ \mu\mathrm{A}/7.8\ \mathrm{pF} \approx 38.5\ \mathrm{V/\mu s}$，需将第二级偏置提高至 $\ge 600\ \mu\mathrm{A}$ 方可双向达到 77 V/μs。）
