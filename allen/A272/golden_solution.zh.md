$\mathrm{GB} \approx 7.1\ \mathrm{MHz}$（$7.14\ \mathrm{MHz}$，对应 $\omega_{GB} \approx 4.48 \times 10^7\ \mathrm{rad/s}$）。

- 饱和区下每个输入管流过一半尾电流，$I_{D1} = I_5/2 = 22.85\ \mu\mathrm{A}$，得 $g_{m1} = \sqrt{2K'_N(W/L)_1(I_5/2)} = \sqrt{2(110\ \mu\mathrm{A/V^2})(10)(22.85\ \mu\mathrm{A})} \approx 224.2\ \mu\mathrm{S}$（$\approx 224\ \mu\mathrm{S}$）。
- 在密勒补偿主极点近似下（有源电流镜 M3–M4 合并输入对管两支路信号，使第一级等效跨导为 $g_{m1}$，且非主极点与右半平面零点位于 $\mathrm{GB}$ 之上），$\omega_{GB} = g_{m1}/C_c \approx 4.48 \times 10^7\ \mathrm{rad/s}$，故 $\mathrm{GB} = \dfrac{g_{m1}}{2\pi C_c} = \dfrac{224.2\ \mu\mathrm{S}}{2\pi(5\ \mathrm{pF})} \approx 7.14\ \mathrm{MHz} \approx 7.1\ \mathrm{MHz}$。

## 评分说明

+2：采用 $I_{D1} = I_5/2$ 与 $\mathrm{GB} = g_{m1}/(2\pi C_c)$ 得到 6.9–7.3 MHz（或 4.4–4.6 × 10⁷ rad/s 并正确换算为 Hz）。+1：仅给出正确的 rad/s 数值（4.4–4.6 × 10⁷ rad/s，未换算为 Hz），或有轻微计算/舍入笔误。0：公式正确，但偏置电流存在算术或其他非概念性错误（不含下述直接代入全部尾电流 $I_5$ 的错误）。−2（作为确定结论给出）：漏掉 $2\pi$ 而将 44.8 MHz 当作 Hz 结果，直接用全部尾电流 $I_5$ 代替 $I_5/2$ 作为最终结果（≈ 10.1 MHz），或误用 $\mathrm{GB} = g_{m6}/(2\pi C_c)$（或 $g_{m6}/C_c$）。
