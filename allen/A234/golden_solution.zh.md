计入图 1(b) 中的体效应（$\eta_i = g_{mbsi}/g_{mi}$，$i = 2, 3$）时：

$$
R_{out} \approx \big[(g_{m2}+g_{mbs2})r_{ds1}r_{ds2}\big]\parallel\big[(g_{m3}+g_{mbs3})r_{ds3}r_{ds4}\big] \approx \frac{I_D^{-3/2}}{\dfrac{\lambda_1\lambda_2}{(1+\eta_2)\sqrt{2K'_2(W/L)_2}}+\dfrac{\lambda_3\lambda_4}{(1+\eta_3)\sqrt{2K'_3(W/L)_3}}} \propto I_D^{-3/2},
$$

$$
A_v \approx -g_{m1}R_{out} \approx -\frac{\sqrt{2K'_1(W/L)_1}\,I_D^{-1}}{\dfrac{\lambda_1\lambda_2}{(1+\eta_2)\sqrt{2K'_2(W/L)_2}}+\dfrac{\lambda_3\lambda_4}{(1+\eta_3)\sqrt{2K'_3(W/L)_3}}} \propto I_D^{-1},
\qquad
|p_1| \approx \frac{1}{R_{out}C_{out}} \propto I_D^{3/2}.
$$

若忽略体效应（$\eta_2 = \eta_3 = 0$），则去掉 $(1+\eta_2)$ 与 $(1+\eta_3)$ 因子，得 $R_{out} \approx [g_{m2}r_{ds1}r_{ds2}]\parallel[g_{m3}r_{ds3}r_{ds4}]$ 及 $A_v \approx -\dfrac{\sqrt{2K'_1(W/L)_1}\,I_D^{-1}}{\dfrac{\lambda_1\lambda_2}{\sqrt{2K'_2(W/L)_2}}+\dfrac{\lambda_3\lambda_4}{\sqrt{2K'_3(W/L)_3}}}$，三者的 $I_D$ 标度关系不变。（其中 NMOS 管 M1–M2 有 $K'_1 = K'_2 = K'_N$，PMOS 管 M3 有 $K'_3 = K'_P$。）

- 每条共源共栅支路的电阻为 $(1+\eta)g_mr_{ds}^2 \propto I_D^{1/2}\cdot I_D^{-2} = I_D^{-3/2}$（$\eta = \gamma/(2\sqrt{2|\phi_F|+|V_{SB}|})$ 仅随 $I_D$ 极弱变化）；因此二者并联后仍按 $I_D^{-3/2}$ 变化。
- 电压增益 $-g_{m1}R_{out}$ 按 $I_D^{1/2}\cdot I_D^{-3/2} = I_D^{-1}$ 变化，输出主极点按 $1/(R_{out}C_{out}) \propto I_D^{3/2}$ 变化（从而增益带宽积 $|A_v|\cdot|p_1| \approx g_{m1}/C_{out} \propto I_D^{1/2}$）。

## 评分说明

+2：$R_{out} \propto I_D^{-3/2}$，增益 $\propto I_D^{-1}$（给出正确的增益公式，保留图 1(b) 中的体效应项 $(g_{m2}+g_{mbs2})$、$(g_{m3}+g_{mbs3})$ / $(1+\eta_2)$、$(1+\eta_3)$ 或忽略体效应均可，写成小信号参数形式或代入器件参数形式且满足 $K'_1 = K'_2 = K'_N$、$K'_3 = K'_P$ 均可），以及 $|p_1| \propto I_D^{3/2}$。+1：三项比例关系均正确但未给出增益公式，或公式有轻微笔误（如漏写负号或常数因子 $\sqrt{2}$）。0：三项标度关系中对两项；若 $R_{out} \propto I_D^{-3/2}$、$A_v \approx -g_{m1}R_{out}$ 与 $|p_1| \propto I_D^{3/2}$ 均表述正确，仅因代数运算失误导致增益指数出错，也计 0 分。−2（作为事实断言）：将简单共源共栅放大器的标度关系（$R_{out} \propto I_D^{-1}$、$|A_v| \propto I_D^{-1/2}$、$|p_1| \propto I_D$）套用于本电路，或因错误模型得出增益随 $I_D$ 增大的结论（例如将 $g_m$ 误作 $\propto I_D$，或将共源共栅管的 $r_{ds}$ 误作与电流无关）。
