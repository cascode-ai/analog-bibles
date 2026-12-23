$I_{SS,\min} = \dfrac{4}{\mu_nC_{ox}(W/L)R_1^2} \approx \dfrac{2.99\times10^{4}\ \mathrm{A\,\Omega^2}}{(W/L)R_1^2}$（例如 $W/L = 50$、$R_1 = 1\ \mathrm{k\Omega}$ 时为 $0.597\ \mathrm{mA} \approx 0.60\ \mathrm{mA}$）。

推导：
- 在振荡边缘摆幅很小，因此每个差分对（differential pair）都工作在直流平衡点附近，每管电流为 $I_D = I_{SS}/2$。由于每个栅极均直接接向前一级的漏极，有 $V_G = V_D = V_{DD} - (I_{SS}/2)R_1$，即 $V_{DS} = V_{GS} > V_{GS} - V_{TH}$，$M_1$–$M_6$ 均工作在饱和区（saturation region），跨导为 $g_m = \sqrt{2\mu_nC_{ox}(W/L)(I_{SS}/2)} = \sqrt{\mu_nC_{ox}(W/L)I_{SS}}$。
- 沿级间交叉连接（$X \to G_4$、$Y \to G_3$；$D_3 \to G_6$、$D_4 \to G_5$）与直连反馈（$D_5 \to G_1$、$D_6 \to G_2$）追踪，差分半边电路构成三级反相环路（$M_1 \to M_4 \to M_5$，另一反相半边为 $M_2 \to M_3 \to M_6$），直流下呈净负反馈。每级低频增益为 $A_0 = g_mR_1$，输出节点有一个主极点（dominant pole）$\omega_0 = 1/(R_1C)$；三级环形振荡器要求 $A_0 \ge 2$（在 $\omega_{osc} = \sqrt3\,\omega_0$ 处每级相移 $60^\circ$，$A_0^3/8 \ge 1$）。
- $\sqrt{\mu_nC_{ox}(W/L)I_{SS}}\,R_1 \ge 2 \implies I_{SS} \ge 4/[\mu_nC_{ox}(W/L)R_1^2] \approx 2.99\times10^4\ \mathrm{A\,\Omega^2}/[(W/L)R_1^2]$。
- （若计入 $r_O = 2/(\lambda I_{SS})$，条件变为 $g_m(R_1 \parallel r_O) \ge 2$，在 $r_O \gg R_1$ 时需要的电流略大一些。）

## 评分说明

+2：在平衡点处按每管电流 $I_{SS}/2$ 计算 $g_m$ 并应用 $g_mR_1 \ge 2$，得出 $I_{SS} \ge 4/[\mu_nC_{ox}(W/L)R_1^2] \approx 2.99\times10^{4}\ \mathrm{A\,\Omega^2}/[(W/L)R_1^2]$（等价的符号/数值形式，或计入 $r_O$ 的版本均给满分）。+1：起振条件和 $g_m$ 均正确，但最终表达式存在代数或算术笔误。0：给出正确条件 $g_mR_1 \ge 2$，但未转化为对 $I_{SS}$ 的下限。-2（作为事实断言）：每级增益要求误写为 1、$\sqrt2$ 或 8；按单管承载全部尾电流 $I_{SS}$ 计算 $g_m$（得出 $2/[\mu_nC_{ox}(W/L)R_1^2]$）；或依据大信号摆幅 $I_{SS}R_1$ 而非小信号增益来确定下限。
