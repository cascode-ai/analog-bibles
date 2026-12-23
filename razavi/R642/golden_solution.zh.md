$(W/L)_{3,4} \approx 6.26$（若采用未舍入的 $R = 2/g_{m1,2} \approx 546.4\ \Omega$ 则为 $6.25$；例如取 $L = 0.5\ \mu\mathrm{m}$ 时 $W \approx 3.13\ \mu\mathrm{m}$）。

推导：
- 取 $R = 546\ \Omega$ 且 $I_{D3} = I_{D4} = I_T/2 = 0.5\ \mathrm{mA}$，有 $g_{m3,4} = 0.5/R = 0.5/(546\ \Omega) \approx 0.916\ \mathrm{mS}$（未舍入为 $0.9158\ \mathrm{mS}$）。
- 假设 $M_3$、$M_4$ 工作在饱和区（直流平衡时因交叉耦合有 $V_{G3} = V_{D4} = V_{D3}$，即 $V_{DG} = 0$，只要 $V_{DD}$ 裕度足够便自动饱和）且忽略沟道长度调制（$\lambda = 0$），反解 $g_m = \sqrt{2\mu_nC_{ox}(W/L)I_D}$ 得
  $$\left(\frac{W}{L}\right)_{3,4} = \frac{g_{m3,4}^2}{2\mu_nC_{ox}I_D} = \frac{1}{4\mu_nC_{ox}I_TR^2} = \frac{(0.5/546\ \Omega)^2}{2(134\ \mu\mathrm{A/V^2})(0.5\ \mathrm{mA})} \approx 6.26.$$
- 验算：每管流过 $I_D = 0.5\ \mathrm{mA}$ 时，$(W/L)_{1,2} = 100$ 对应 $g_{m1,2} = 3.66\ \mathrm{mS}$ 及 $2/g_{m1,2} = 546.4\ \Omega \approx R$（$g_{m1,2}R \approx 2$）。由于相同电流下 $g_m \propto \sqrt{W/L}$，要得到 $g_{m1,2}$ 的四分之一，宽长比（aspect ratio）需取其 $1/16$：$100/16 = 6.25$（与 $6.26$ 仅差 $0.13\%$，差异完全来自 $R$ 舍入为 $546\ \Omega$）。

## 评分说明

+2：由 $g_{m3,4} = 0.5/R$ 与 $I_D = I_T/2$ 下的平方律关系（或由比例缩放 $(W/L)_{1,2}/16$）求得 $(W/L)_{3,4} \approx 6.26$ 或 $6.25$（$\pm 5\%$；或等价给出取 $L = 0.5\ \mu\mathrm{m}$ 时 $W \approx 3.13\ \mu\mathrm{m}$ / $3.1\ \mu\mathrm{m}$）。+1：方法正确（采用 $g_{m3,4} = 0.5/R$ 与 $I_D = I_T/2$ 下的平方律公式），但存在孤立的算术失误（不含下列 −2 档概念错误）。0：正确求得 $g_{m3,4} \approx 0.916\ \mathrm{mS}$，但未求出宽长比。−2（作为事实断言）：每管误用全部尾电流 $I_T$（约 $3.13$）、使用错误的跨导公式（如 $g_m = \mu_nC_{ox}(W/L)I_D$ 或漏掉 $g_m = \sqrt{2\mu_nC_{ox}(W/L)I_D}$ 中的因子 2），或擅自假设题目未给出的过驱动电压。
