$R_{out}$ 位于反馈环路之内，因此当增益为无穷大时它不引起误差。当 $A_1$ 有限时，内部电压源必须产生 $V_{out} + (I_1 + I_2)R_{out}$，因此 $V_X - V_Y = [V_{out} + (I_1 + I_2)R_{out}]/A_1$，其中 $I_1 \approx I_2 = V_T\ln n/R_3$。其作用相当于运算放大器（op amp）的失调电压（offset voltage）：
$\Delta V_{out} \approx -\left(1 + \dfrac{R_3}{R_1\ln n}\right)\left(1 + \dfrac{R_2}{R_3} + \dfrac{1}{\ln n}\right)\dfrac{V_{out} + 2(V_T\ln n/R_3)R_{out}}{A_1} \approx -\left(1 + \dfrac{R_2}{R_3}\right)\dfrac{V_{out} + 2(V_T\ln n/R_3)R_{out}}{A_1}$，
其中第一式等价于 $-\left(1 + \dfrac{1}{g_mR_1}\right)\left(1 + \dfrac{R_2}{R_3} + \dfrac{1}{g_mR_3}\right)\dfrac{V_{out} + 2(V_T\ln n/R_3)R_{out}}{A_1}$，且 $1/g_m = V_T/I_0 = R_3/\ln n$。两个较小的修正项分别来自 $I_1 \neq I_2$ 以及 $V_{BE2}$ 随 $I_2$ 的变化。
其中由 $R_{out}$ 引起的部分为 $\approx -(1 + R_2/R_3)\,2V_T\ln n\,R_{out}/(R_3A_1)$。等价地说，按大信号直流负载电阻 $R_L = V_{out}/(I_1 + I_2)$ 表示，$R_{out}$ 使放大器的有效直流增益降至 $A_{1,eff} = A_1 R_L/(R_L + R_{out})$（区别于决定小信号环路增益、阻值更小的小信号负载电阻 $r_L = (R_1 + 1/g_m)\parallel(R_2 + R_3 + 1/g_m)$）。
验算：$n = 8$，$R_3 = 2$ kΩ，$R_1 = R_2 = 14.5$ kΩ，$A_1 = 10^4$，$R_{out} = 50$ kΩ，$T = 300$ K（$V_T = 25.85$ mV，$V_{out} \approx 1.07$ V）：精确非线性解为 −3.48 mV（其中 −2.48 mV 由 $R_{out}$ 引起），完整的一阶公式给出 −3.50 mV，简化的 $(1 + R_2/R_3)$ 形式给出 −3.10 mV。

推导：
- $V_X - V_Y = V_{BE1} - V_{BE2} - I_2R_3 = \epsilon$，所以 $I_2R_3 = V_T\ln n + V_T\ln(I_1/I_2) - \epsilon$。由于 $R_1 = R_2$，$I_1 - I_2 = -\epsilon/R_2$，且 $V_T\ln(I_1/I_2) \approx -\epsilon/(g_mR_2)$。
- $V_{out} = V_{BE2} + I_2(R_2 + R_3)$，所以 $\Delta V_{out} = (1/g_m + R_2 + R_3)\Delta I_2$，其中 $R_3\Delta I_2 = -(1 + 1/(g_mR_2))\,\epsilon$，即 $\Delta V_{out} = -(1 + 1/(g_mR_1))(1 + R_2/R_3 + 1/(g_mR_3))\,\epsilon$（利用了 $R_1 = R_2$），而 $1/g_m = R_3/\ln n$，$\epsilon = [V_{out} + (I_1 + I_2)R_{out}]/A_1$。

## 评分说明

+2：认识到 $R_{out}$ 位于反馈环路之内（$A_1 \to \infty$ 时无误差），并给出有限增益下的误差。必要项：由 $R_{out}$ 引入的额外差分输入 $(I_1 + I_2)R_{out}/A_1$（连同 $V_{out}/A_1$），经约 $1 + R_2/R_3$ 倍放大（是否保留微小的 $1/(g_mR_1) = R_3/(R_1\ln n)$ 和 $1/(g_mR_3) = 1/\ln n$ 修正项均可；仅保留其一，如因子 $1 + 1/(g_mR_2)$，亦可），且符号一致（$\Delta V_{out} < 0$）。等价的大信号有效增益表述 $A_{1,eff} = A_1 R_L/(R_L + R_{out})$（其中 $R_L = V_{out}/(I_1 + I_2)$），或正确的反馈扰动环路增益推导（其中 $r_L/(r_L + R_{out})$ 相互抵消）同样计满分。+1：整体结构正确，但负载电流或放大倍数略有偏差（例如只计入单条支路电流），或只给出了与 $R_{out}$ 相关的误差部分。0：思路正确但最终表达式有代数错误，或在 $V_{out}/A_{1,eff}$ 中误用小信号负载电阻 $r_L$ 代替大信号 $R_L = V_{out}/(I_1 + I_2)$。−2（作为事实断言）：把 $R_{out}$ 当作环路之外的串联压降处理（误差写成 $-(I_1 + I_2)R_{out}$ 或再乘以 $1 + R_2/R_3$，缺少 $1/A_1$），或声称在增益有限时 $R_{out}$ 也不产生任何误差。
