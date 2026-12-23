$$r_O = \left(\frac{\partial I_D}{\partial V_{DS}}\right)^{-1} = \frac{(1+\kappa V_{DS})^2}{\lambda I_{D0}},\qquad I_{D0} = \tfrac12\mu C_{ox}\frac{W}{L}(V_{GS}-V_{TH})^2 .$$
用实际漏极电流表示，$r_O = \dfrac{(1+\kappa V_{DS})[1+(\kappa+\lambda)V_{DS}]}{\lambda I_D} \approx \dfrac{(1+\kappa V_{DS})^2}{\lambda I_D}$（当 $\lambda V_{DS} \ll 1 + \kappa V_{DS}$ 时）。当 $\kappa > 0$ 时，$r_O$ 随 $V_{DS}$ 增大，且在 $\kappa V_{DS} \gg 1$ 时大致按 $V_{DS}^2$ 增长。
- 推导：$\dfrac{d}{dV}\left[\dfrac{V}{1+\kappa V}\right] = \dfrac{1}{(1+\kappa V)^2}$，因此 $\partial I_D/\partial V_{DS} = \lambda I_{D0}/(1+\kappa V_{DS})^2$。若把修正后的 $\lambda$ 直接代入 $1/(\lambda I_D)$ 或 $1/(\lambda I_{D0})$，只能得到 $(1+\kappa V_{DS})/(\lambda I_D)$ 或 $(1+\kappa V_{DS})/(\lambda I_{D0})$，因为它漏掉了 $\lambda/(1+\kappa V_{DS})$ 对 $V_{DS}$ 的导数。

失真：
- 该电流源的 $I$–$V$ 特性不再是一条直线：其增量电阻取决于它两端的瞬时电压。假设有信号电流流过它，例如它作为共源级（CS stage）或运算放大器（op amp）的负载，小信号电压增益幅值为 $|A_v| = g_m(r_{O1}\|r_{O2})$。当 $\kappa > 0$ 时，在使 $V_{DS}$ 升高的半周期（$r_O$ 较大）中，电压摆幅要大于使其降低的半周期。波形不对称（$V_{DS}$ 升高一侧扩张、降低一侧压缩），并含有谐波，主要是二次谐波（second harmonic）。等价地，增益随输出电平而变化。
- 定量分析：把 $I$–$V$ 关系反解出来，得 $V_{DS} = x/(\lambda - \kappa x)$，其中 $x = (I_D - I_{D0})/I_{D0}$，这是一个非线性函数。在偏置点 $V_{DS0}$ 附近，$v = r_O i + \kappa r_O^2 i^2/(1+\kappa V_{DS0}) + \dots$。对于产生一阶基波（fundamental）电压幅度 $V_p = r_O I_p$ 的小信号正弦电流（$\kappa V_p \ll 1+\kappa V_{DS0}$，$\kappa > 0$），$HD_2 \approx \kappa V_p/[2(1+\kappa V_{DS0})]$；若 $\kappa = 0$，电流源就是线性的。

## 评分说明

- +2：给出 $r_O = (1+\kappa V_{DS})^2/(\lambda I_{D0})$ 或等价的精确形式（接受近似式 $(1+\kappa V_{DS})^2/(\lambda I_D)$），并说明（当 $\kappa > 0$ 时）$r_O$ 随 $V_{DS}$ 增大；从非线性 $I$–$V$ 特性（$r_O$ 依赖 $V_{DS}$）出发，解释其导致电压摆幅不对称或增益随输出电平变化，从而产生谐波（主要为偶次谐波）。给出定量 $HD_2$ 推导可作为加分亮点。
- +1：漏掉修正 $\lambda$ 对 $V_{DS}$ 的导数而得到 $r_O = (1+\kappa V_{DS})/(\lambda I_D)$ 或 $(1+\kappa V_{DS})/(\lambda I_{D0})$，但失真解释正确；或 $r_O$ 精确式（或可接受的近似式）正确，但失真解释流于笼统。
- 0：仅答对两部分中的一部分。
- -2（作为事实断言）：断言当 $\kappa > 0$ 时 $r_O$ 随 $V_{DS}$ 减小、断言 $r_O$ 与 $V_{DS}$ 无关，或断言该电流源不会引入失真。
