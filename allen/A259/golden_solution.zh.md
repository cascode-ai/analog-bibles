$R_z = 1/g_{mII} = 2\ \mathrm{k\Omega}$（零点移至无穷远处，$z_1 \to \infty$）。各极点（近似表达式；方括号内给出宽间隔比值与三次分母方程的精确根，其中 $p_4$ 沿用 Allen & Holberg 的编号约定，将 $p_3$ 保留给图中略去的第一级电流镜极点）：

- $p_1 \approx \dfrac{-1}{g_{mII}R_{II}R_IC_c} = \dfrac{-1}{(500\ \mu\mathrm S)(100\ \mathrm{k\Omega})(150\ \mathrm{k\Omega})(30\ \mathrm{pF})} = -4.44\times10^3\ \mathrm{rad/s}$ [$-1/b = -4.29\times10^3\ \mathrm{rad/s}$；精确值 $-4.29\times10^3\ \mathrm{rad/s}$]。
- $p_2 \approx -g_{mII}/C_{II} = -100\times10^6\ \mathrm{rad/s}$；较完整的形式 $-g_{mII}C_c/(C_IC_{II} + C_cC_I + C_cC_{II}) = -81.1\times10^6\ \mathrm{rad/s}$ [$-b/c = -82.9\times10^6\ \mathrm{rad/s}$；精确值 $-98.3\times10^6\ \mathrm{rad/s}$]。
- $p_4 \approx -1/(R_zC_I) = -500\times10^6\ \mathrm{rad/s}$；较完整的形式 $-(C_IC_{II} + C_cC_I + C_cC_{II})/(R_zC_IC_{II}C_c) = -617\times10^6\ \mathrm{rad/s}$ [$-c/d = -625\times10^6\ \mathrm{rad/s}$；精确值 $-527\times10^6\ \mathrm{rad/s}$]。

推导：对节点 $V_I$ 与 $V_{\mathrm{out}}$ 列 KCL 方程可得 $V_{\mathrm{out}}/V_{\mathrm{in}} = g_{mI}g_{mII}R_IR_{II}[1 - s\,C_c(1/g_{mII} - R_z)]/(1 + bs + cs^2 + ds^3)$，当 $R_z = 1/g_{mII}$ 时分子中的 $s$ 项消失。分母系数为 $b = (C_{II}+C_c)R_{II} + (C_I+C_c)R_I + g_{mII}R_IR_{II}C_c + R_zC_c = 2.332\times10^{-4}\ \mathrm s$，$c = R_IR_{II}(C_IC_{II} + C_cC_I + C_cC_{II}) + R_zC_c(R_IC_I + R_{II}C_{II}) = 2.814\times10^{-12}\ \mathrm{s^2}$，$d = R_IR_{II}R_zC_IC_{II}C_c = 4.5\times10^{-21}\ \mathrm{s^3}$。在各根相距很远时有 $p_1 \approx -1/b$、$p_2 \approx -b/c$、$p_4 \approx -c/d$；在 $g_{mII}R_I, g_{mII}R_{II} \gg 1$、$R_z \ll R_I, R_{II}$ 且 $C_I \ll C_c, C_{II}$ 条件下即化简为上述公式。

## 评分说明

+2：$R_z = 2\ \mathrm{k\Omega}$，零点位于无穷远处，三个极点分别接近 $-4.3\times10^3$ 至 $-4.4\times10^3\ \mathrm{rad/s}$、$-0.8\times10^8$ 至 $-1.0\times10^8\ \mathrm{rad/s}$ 以及 $-5.0\times10^8$ 至 $-6.3\times10^8\ \mathrm{rad/s}$（给出精确根、教材简化式 $-g_{mII}/C_{II}$ 与 $-1/(R_zC_I)$，或宽间隔比值 $-b/c$ 与 $-c/d$／较完整电容表达式均可；将第三个极点记为 $p_3$ 而非 $p_4$ 同样正确）。+1：$R_z$ 与其中两个极点正确（且零点在无穷远处）。0：$R_z$ 正确，但极点大部分错误或缺失。−2（作为事实断言）：该情形下断言 $R_z = 0$ 或 $R_z = (C_c + C_{II})/(g_{mII}C_c)$，声称仍存在有限零点，或将 rad/s 数值直接标作 Hz 从而引入 $2\pi$ 误差作为最终结果（如 $p_1 = -4444\ \mathrm{Hz}$）。
