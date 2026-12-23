分频器输出的基波（fundamental）：在 $\omega_0/M$ 处有一个载波，在 $\omega_0/M \pm \omega_m$ 处有两个边带（sideband），每个边带的相对幅度（边带/载波）为 $\dfrac{K_{VCO}V_m}{2M\omega_m}$（窄带调频，narrowband FM，$\beta = \dfrac{K_{VCO}V_m}{M\omega_m} \ll 1$）。边带的频率间隔仍为 $\omega_m$，但边带与载波之比比 VCO 输出端小 $M$ 倍（即低 $20\log_{10} M\ \mathrm{dB}$）。
- 情况 $\omega_0/M > \omega_m$：两个边带都位于正频率处，分别在 $\omega_0/M - \omega_m$ 和 $\omega_0/M + \omega_m$，关于载波对称。
- 情况 $\omega_0/M < \omega_m$：下边带落在负频率 $\omega_0/M - \omega_m$ 处，并折叠到 $\omega_m - \omega_0/M$。输出包含 $\omega_0/M$、$\omega_m - \omega_0/M$ 和 $\omega_m + \omega_0/M$ 三个分量。此时两个边带关于 $\omega_m$ 而不是关于载波对称；若 $\omega_m = 2\omega_0/M$，折叠后的下边带与载波重合；若 $\omega_m > 2\omega_0/M$，下边带甚至位于载波之上。

推导：
- VCO 的相位：$\phi_{VCO}(t) = \omega_0t + \dfrac{K_{VCO}V_m}{\omega_m}\sin\omega_mt$。对小纹波（$\beta_{VCO} = K_{VCO}V_m/\omega_m \ll 1$），VCO 输出 $\cos\phi_{VCO}$ 在 $\omega_0 \pm \omega_m$ 处有边带，相对幅度为 $K_{VCO}V_m/(2\omega_m)$。
- ÷M 电路每 $M$ 个输入周期产生一个输出周期；它把总相位除以 $M$：$\phi_{div} = \dfrac{\omega_0}{M}t + \beta\sin\omega_mt$，其中 $\beta = \dfrac{K_{VCO}V_m}{M\omega_m}$。载波和频偏（frequency deviation）都被除以 $M$，而调制速率 $\omega_m$ 不变。
- 当 $\beta \ll 1$ 时：$A\cos\phi_{div} \approx A\cos\dfrac{\omega_0}{M}t + \dfrac{A\beta}{2}\left[\cos\left(\dfrac{\omega_0}{M} + \omega_m\right)t - \cos\left(\dfrac{\omega_0}{M} - \omega_m\right)t\right]$。
- 在第二种情况下，$\cos[(\omega_0/M - \omega_m)t] = \cos[(\omega_m - \omega_0/M)t]$，因此该分量出现在 $\omega_m - \omega_0/M$ 处。
- 分频器的 50% 占空比方波输出还含有奇次谐波 $k\omega_0/M$（$k = 3, 5, \dots$），每个谐波在 $|k\omega_0/M \pm \omega_m|$ 处都有边带，其调制指数（modulation index）为 $k\beta$；当 $k\beta \ll 1$ 时，这恰好抵消了谐波幅度中的 $1/k$，因此这些低阶谐波的边带与基波的边带一样大。当 $\omega_m > \omega_0/M$ 时，这些边带与各次谐波相互交错，其中一些（例如 $|3\omega_0/M - \omega_m|$）可能落在基波附近甚至低于基波。

## 评分说明

+2：包含全部三个要素：（1）载波位于 $\omega_0/M$，边带位于 $\omega_0/M \pm \omega_m$（频率间隔 $\omega_m$ 不被 $M$ 除）；（2）相对幅度（边带/载波）为 $K_{VCO}V_m/(2M\omega_m)$，或说明边带相对 VCO 输出端减小 $M$ 倍（低 $20\log_{10} M\ \mathrm{dB}$）并给出 VCO 端数值表达式 $K_{VCO}V_m/(2\omega_m)$；（3）当 $\omega_0/M < \omega_m$ 时，落在负频率 $\omega_0/M - \omega_m$ 处的下边带折叠到正频率 $\omega_m - \omega_0/M$。补充方波奇次谐波的边带，或讨论 $\omega_m = 2\omega_0/M$ 与 $\omega_m > 2\omega_0/M$ 时的相对位置为加分项，不作必答要求。+1：情况 1（$\omega_0/M > \omega_m$）和相对幅度 $K_{VCO}V_m/(2M\omega_m)$ 正确，但情况 2（$\omega_0/M < \omega_m$）表述含糊（例如仅称“下边带跨过零频”而未给出折叠后的正频率 $\omega_m - \omega_0/M$）；或两种情况的边带频率（含折叠到 $\omega_m - \omega_0/M$）及按 $1/M$ 缩小的规律均正确，但幅度表达式存在孤立代数笔误（例如漏掉系数 $1/2$）。0：大体答对一半且不含下述 −2 档的原理性错误——例如情况 1 的边带位置与幅度均正确，但漏答情况 2（或误称负频率下边带停留在负频或消失而未折叠）；或仅答对情况 1 的边带位置，而幅度缺失或存在孤立代数笔误且漏答情况 2。−2（作为事实断言）：声称边带频率间隔也被 $M$ 除（把边带放在 $\omega_0/M \pm \omega_m/M$），声称分频后边带相对幅度不变（仍为 $K_{VCO}V_m/(2\omega_m)$）或增大为 $M$ 倍，或声称分频器输出仅含载波而无边带。
