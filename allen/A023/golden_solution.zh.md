室温下（$T = 300\ \mathrm{K}$，$V_t \approx 25.9\ \mathrm{mV}$，理想二极管 $n = 1$），正向电压需增加 $\Delta v_D = V_t \ln 10 = \dfrac{kT}{q}\ln 10 \approx 59.6\ \mathrm{mV}$（电流每增大一个数量级约需 $60\ \mathrm{mV}$）。

正向偏置（$v_D \gg V_t$）时，$i_D = I_s[\exp(v_D/V_t) - 1] \approx I_s\exp(v_D/V_t)$，故

$$
\frac{i_{D2}}{i_{D1}} = \exp\!\left(\frac{v_{D2} - v_{D1}}{V_t}\right) = 10
\quad\Rightarrow\quad
\Delta v_D = v_{D2} - v_{D1} = V_t\ln 10 = (25.9\ \mathrm{mV})(2.303) \approx 59.6\ \mathrm{mV}.
$$

## 评分说明

+2：由指数律推导出 $v_D$ 增加 59–60 mV（取 $kT/q = 25.9\ \mathrm{mV}$ 或 $26\ \mathrm{mV}$ 均可）。+1：数值正确但无推导过程。0：写出正确表达式 $V_t\ln 10$ 但数值计算出错。−2（作为事实断言）：25.9 mV（误用 $\log_{10}$ 代替 $\ln$）、0.7 V、2.3 mV，或答为 $v_D$ 减小。
