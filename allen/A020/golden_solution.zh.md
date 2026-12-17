设 $a > 0$ 为图 2.2-2 中 $x = 0$ 附近线性区的杂质浓度梯度（斜率 $d[N_D(x)-N_A(x)]/dx$），并假设耗尽区边界位于该线性斜坡内（$x_n = |x_p| \le \min(N_A, N_D)/a$）。则式 (2.2-7) 与式 (2.2-8) 变为

$$x_n = \left[\dfrac{3\varepsilon_{Si}(\phi_0 - v_D)}{2qa}\right]^{1/3}, \qquad x_p = -\left[\dfrac{3\varepsilon_{Si}(\phi_0 - v_D)}{2qa}\right]^{1/3},$$

因此 $x_d = x_n - x_p = \left[\dfrac{12\varepsilon_{Si}(\phi_0 - v_D)}{qa}\right]^{1/3}$：宽度现在随 $(\phi_0 - v_D)$ 的立方根变化（结电容随 $(\phi_0 - v_D)^{-1/3}$ 变化，缓变系数 $m = 1/3$）。

- 耗尽区内的电荷密度为 $\rho(x) = qax$，是 $x$ 的奇函数；电荷中性条件 $\int_{x_p}^{x_n} qax\,dx = 0$ 给出 $x_n^2 = x_p^2$，即 $x_p = -x_n$（对称）。
- 由高斯定律 $dE/dx = qax/\varepsilon_{Si}$ 及 $E(\pm x_n) = 0$ 得 $E(x) = \frac{qa}{2\varepsilon_{Si}}(x^2 - x_n^2)$，在 $x = 0$ 处幅值最大，为 $E_0 = \frac{qa x_n^2}{2\varepsilon_{Si}}$。
- 耗尽区两端的电势差：$\phi_0 - v_D = -\int_{-x_n}^{x_n}E\,dx = \frac{qa}{2\varepsilon_{Si}}\cdot\frac{4}{3}x_n^3 = \frac{2qa\,x_n^3}{3\varepsilon_{Si}}$，由此得出结果。

## 评分说明

+2：由正确的泊松方程（或高斯定律）积分推导出 $x_n = -x_p = [3\varepsilon_{Si}(\phi_0 - v_D)/(2qa)]^{1/3}$（或给出等价的总宽度 $[12\varepsilon_{Si}(\phi_0 - v_D)/(qa)]^{1/3}$ 并指明对称划分）。+1：最终结果正确，但未明确指出对称关系，或中间步骤有未影响最终表达式的小笔误。0：列式正确（线性电荷密度、高斯定律）但积分未完成，或得到正确的立方根形式但因代数笔误导致数值系数错误。−2（作为事实断言）：直接套用突变结结论或突变结电荷模型而得出平方根关系、给出形如 $\sqrt{N_A/N_D}$ 的非对称划分，或电势积分错误导致宽度随电压线性增长。若已正确推导出 $\phi_0 - v_D = 2qa\,x_n^3/(3\varepsilon_{Si})$，仅在最后反解时出错（如误开平方根而非立方根，或漏掉系数），按代数笔误处理，给 0。
