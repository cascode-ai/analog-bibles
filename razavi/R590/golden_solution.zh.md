增益误差 ≈ 17.0%：闭环增益（closed-loop gain）≈ 3.32，而不是标称值 $C_1/C_3 = 4$。一阶公式 $(C_1 + C_3)/(C_3 A_v)$ 给出 20.5%。

- 开环增益（open-loop gain）：对差分半边电路（half circuit，$I_D = I_{SS}/2 = 0.5$ mA，$W/L = 100$），$g_{m1} = \sqrt{2(134\ \mu\mathrm{A/V^2})(100)(0.5\ \mathrm{mA})} = 3.66$ mS；$r_{O1} = 1/(0.1\ \mathrm{V^{-1}} \times 0.5\ \mathrm{mA}) = 20$ kΩ；$r_{O3} = 1/(0.2\ \mathrm{V^{-1}} \times 0.5\ \mathrm{mA}) = 10$ kΩ。因此 $A_v = g_{m1}(r_{O1} \parallel r_{O3}) = 3.66\ \mathrm{mS} \times 6.67\ \mathrm{k\Omega} = 24.4$。
- 反馈系数（feedback factor）$\beta = C_3/(C_1 + C_3) = 0.2$，因此 $\beta A_v = 4.88$。
- 闭环增益 $= (C_1/C_3)/(1 + 1/(\beta A_v)) = 4/1.205 = 3.32$，精确增益误差 $= 1/(1 + \beta A_v) = 17.0\%$（按带符号不足量写作 $-17.0\%$ 亦可）。误差之所以大，是因为采用这种负载的单级差分对（differential pair）增益只有 ≈ 24。

## 评分说明

+2：$A_v \approx 24.4$（$\pm 3\%$），$\beta = 0.2$，增益误差为 $\approx 17.0\%$（精确式 $1/(1 + \beta A_v)$，对应闭环增益 $\approx 3.32$）或 $\approx 20.5\%$（教材一阶公式 $1/(\beta A_v) = (C_1 + C_3)/(C_3 A_v)$）；以带符号不足量形式给出（$-17.0\%$ 或 $-20.5\%$）同样接受。0：分析方法正确（采用 $I_D = I_{SS}/2$ 计算 $A_v = g_{m1}(r_{O1}\parallel r_{O3})$，且 $\beta = C_3/(C_1 + C_3)$），但存在算术失误。-2（作为事实断言）：用 $r_{O1} + r_{O3}$、仅计入单管输出电阻，或将全部尾电流 $I_{SS}$ 算在单管上求解 $A_v$；或者在增益误差公式中漏掉反馈系数（例如给出 $1/A_v \approx 4\%$）。
