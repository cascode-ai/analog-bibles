$N$ 个互不影响的一阶增益级级联后的总传递函数为 $H(s) = \dfrac{A_0^N}{(1 + s/\omega_p)^N}$，其幅频响应为 $|H(j\omega)| = \dfrac{|A_0|^N}{[1 + (\omega/\omega_p)^2]^{N/2}}$。

- 由 $-3\ \mathrm{dB}$ 带宽定义 $|H(j\omega_{-3\mathrm{dB}})| = |H(0)|/\sqrt{2} = |A_0|^N/\sqrt{2}$，约去 $|A_0|^N$ 得 $[1 + (\omega_{-3\mathrm{dB}}/\omega_p)^2]^{N/2} = 2^{1/2}$。
- 对等式两边（均为正数）同取 $2/N$ 次幂：$1 + (\omega_{-3\mathrm{dB}}/\omega_p)^2 = 2^{1/N} = \sqrt[N]{2}$，取正根即得 $\omega_{-3\mathrm{dB}} = \sqrt{\sqrt[N]{2} - 1}\;\omega_p$。
- 检验与代表值：$N = 1$ 时为 $\omega_p$；$N = 2$ 时为 $0.644\,\omega_p$；$N = 3$ 时为 $0.510\,\omega_p$；当 $N \gg 1$ 时，$\omega_{-3\mathrm{dB}} \approx \omega_p\sqrt{(\ln 2)/N} \approx 0.833\,\omega_p/\sqrt{N}$。

## 评分说明

+2：写出 $N$ 个相同单极点传递函数的乘积，令幅值等于直流增益幅值的 $1/\sqrt{2}$，并正确代数推导至 $\omega_p\sqrt{2^{1/N} - 1}$（即 $\sqrt{\sqrt[N]{2}-1}\,\omega_p$）。+1：证明正确但略去了微小的中间步骤（如未显式写出取 $2/N$ 次幂），或中间笔误后自行纠正。0：列式正确但未完成代数求解。−2（作为事实断言）：断言带宽精确等于 $\omega_p/N$ 或 $\omega_p/\sqrt{N}$、误用相位条件代替幅值条件定义带宽，或将 $-3\ \mathrm{dB}$ 幅值条件误设为直流增益的 $1/2$。
