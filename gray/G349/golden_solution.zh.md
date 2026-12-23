$\overline{v_i^2}/\Delta f = 4kT\frac{2}{3g_m} + \frac{4kT}{g_m^2R_L} = 4kT\left(\frac{2000}{3} + 100\right)\ \Omega \approx 1.27\times10^{-17}$ V²/Hz（≈ 3.57 nV/√Hz ≈ 3.6 nV/√Hz；不计负载项时为 $1.11\times10^{-17}$ V²/Hz，约 3.33 nV/√Hz）；$\overline{i_i^2}/\Delta f = 0$。

- 输入短路：互不相关的漏极沟道热噪声 $\overline{i_d^2}/\Delta f = 4kT\frac{2}{3}g_m$ 与 10-kΩ 负载热噪声 $\overline{i_L^2}/\Delta f = 4kT/R_L$ 均位于输出节点，经 $g_m^2$ 折算到输入端，分别得到 $4kT\frac{2}{3g_m}$（$666.7\ \Omega$，占总噪声的 87%）和 $4kT/(g_m^2R_L)$（$100\ \Omega$，占总噪声的 13%；由于电压增益只有 $g_mR_L = 10$，负载使总均方输入噪声相对沟道噪声增加 15%）。
- 输入开路：忽略栅极漏电流和电容（$C_{gs}$、$C_{gd}$）后，输入阻抗 $Z_{\mathrm{in}} \to \infty$（电流增益 $A_i = g_m Z_{\mathrm{in}} \to \infty$），因此将有限的输出噪声电流折算到输入端得 $\overline{i_i^2}/\Delta f = (\overline{i_d^2} + \overline{i_L^2})/(|g_m Z_{\mathrm{in}}|^2 \Delta f) \to 0$。

## 评分说明

+2：推导出正确表达式 $\overline{v_i^2}/\Delta f = 4kT\frac{2}{3g_m}$（计入或不计入 $+4kT/(g_m^2R_L)$ 负载项均可），算得 $\overline{v_i^2}/\Delta f \approx 1.1$–$1.3\times10^{-17}$ V²/Hz（不计负载项为 $1.11\times10^{-17}$ V²/Hz，计入负载项为 $1.27\times10^{-17}$ V²/Hz；或等效为 ≈ 3.3–3.6 nV/√Hz），并给出 $\overline{i_i^2}/\Delta f = 0$（或可忽略，并说明忽略栅极漏电流和电容导致 $Z_{\mathrm{in}}\to\infty$ 的物理原因）。+1：$\overline{v_i^2}/\Delta f$ 正确但未讨论 $\overline{i_i^2}/\Delta f$，或存在一处轻微算术/遗漏失误。0：将 $\overline{v_i^2}/\Delta f$ 按 $4kT/g_m$（省略 $2/3$ 系数）计算并说明为模型选择，且给出 $\overline{i_i^2}/\Delta f = 0$。−2（将错误结论当作确定结果）：凭空引入非零栅极散粒噪声输入电流、写出 $\overline{v_i^2}/\Delta f = 4kT\cdot g_m$，或 $\overline{v_i^2}/\Delta f$ 偏离多个数量级。
