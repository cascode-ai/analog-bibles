$A_{dm} \approx -5.000$（精确值 $-300000/59999 \approx -5.00008$），$A_{cm} = 0$，$A_{dm-cm} = 0$，$A_{cm-dm} \approx +0.0167$（精确值 $+1000/59999$）。

- 由理想负反馈（$a_{dm} \to -\infty \Rightarrow v_{i1} = v_{i2} = v_i$）、运放输入电流为零以及 $R_4 = R_3$，得 $v_{o1} = v_i(1 + R_3/R_1) - (R_3/R_1)v_{s1}$，$v_{o2} = v_i(1 + R_3/R_2) - (R_3/R_2)v_{s2}$。
- 由 $v_{oc} = 0$（即 $v_{o1} + v_{o2} = 0$）得 $v_i = \dfrac{R_3(v_{s1}/R_1 + v_{s2}/R_2)}{2 + R_3/R_1 + R_3/R_2} \approx \dfrac{4.95050v_{s1} + 5.05051v_{s2}}{12.00100}$。
- 两式相减得 $v_{od} = v_i(R_3/R_1 - R_3/R_2) - R_3(v_{s1}/R_1 - v_{s2}/R_2)$。
- 共模输入（$v_{s1} = v_{s2} = v_{sc}$）：$v_i = \dfrac{50000}{59999}v_{sc} \approx 0.83335v_{sc}$，$v_{od} = \dfrac{2R_3(R_1 - R_2)}{2R_1R_2 + R_3(R_1 + R_2)}v_{sc} = \dfrac{1000}{59999}v_{sc} \approx +0.0167v_{sc}$。一阶近似为 $A_{cm-dm} \approx \dfrac{R_3}{R}\dfrac{\Delta R}{R + R_3} = \dfrac{5(0.02)}{6} = \dfrac{1}{60} \approx +0.0167$，其中 $R = 1\ \mathrm{k\Omega}$，$\Delta R = R_1 - R_2 = 0.02\ \mathrm{k\Omega}$。
- 差模输入（$v_{s1} = v_{sd}/2$，$v_{s2} = -v_{sd}/2$）：$v_i = -\dfrac{250}{59999}v_{sd} \approx -0.00417v_{sd}$，$v_{od} = -\dfrac{R_3(R_1 + R_2 + 2R_3)}{2R_1R_2 + R_3(R_1 + R_2)}v_{sd} = -\dfrac{300000}{59999}v_{sd} \approx -5.00008v_{sd}$。
- 由于运放对任意输入都强制 $v_{oc} = 0$，即使存在电阻失配（mismatch），也有 $A_{cm} = A_{dm-cm} = 0$。

## 评分说明

+2：$A_{dm} \approx -5$、$A_{cm} = 0$、$A_{dm-cm} = 0$、$A_{cm-dm} \approx +0.0167$（允许 ±5% 误差；符号须与题给定义一致）。+1：除 $A_{cm-dm}$ 符号反了或其数值有小疏漏外其余均正确。0：$A_{dm}$、$A_{cm}$、$A_{dm-cm}$ 正确，但 $A_{cm-dm}$ 缺失或给出错误的非零值（未断言 $A_{cm-dm} = 0$）。−2（将错误结论当作确定结果）：断言 $A_{cm-dm} = 0$（遗漏失配效应），在 $a_{cm} = 0$ 时得出非零的 $A_{cm}$ 或 $A_{dm-cm}$，或得出明显偏离 −5 的 $A_{dm}$（例如 −4.95）。
