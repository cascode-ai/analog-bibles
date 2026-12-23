$SR^- \approx 9.1$ V/µs。

- 内部限制：输出下降时，M2 截止，经 M3–M4 镜像后 M4 最多向 $C_c$ 注入电流 $I_5$：$I_5/C_c = 45.7\ \mu\mathrm{A}/5\ \mathrm{pF} = 9.14\ \mathrm{V/\mu s} \approx 9.1$ V/µs。
- 输出限制：M6 截止时，电流沉 M7 必须同时吸收负载电容 $C_L$ 的放电电流和由第一级经 $C_c$ 流入输出节点的电流（$-C_L\,dv_{\mathrm{out}}/dt + i_c = I_7$）。若按 M4 仍处饱和区取 $i_c = I_5$，则 $-C_L\,dv_{\mathrm{out}}/dt = I_7 - I_5 \Rightarrow (I_7 - I_5)/C_L = (228 - 45.7)\ \mu\mathrm{A}/20\ \mathrm{pF} = 9.115\ \mathrm{V/\mu s} \approx 9.1$ V/µs；或者若输出受限压摆使第一级输出节点钳位在 $+1.5$ V 附近（M4 进入线性区，$dv_1/dt \approx 0$），则 M7 对并联的 $C_L + C_c$ 放电：$I_7/(C_L + C_c) = 228\ \mu\mathrm{A}/25\ \mathrm{pF} = 9.12\ \mathrm{V/\mu s} \approx 9.1$ V/µs。尽管两种输出限制表达式在 $I_7 < I_5(1 + C_L/C_c)$ 时数值不同，但它们与内部限制 $I_5/C_c$ 相等的交界条件相同，均为 $I_7 = I_5(1 + C_L/C_c)$。
- 此处由镜像尺寸比 $(W/L)_7/(W/L)_5 = 10/2 = 5$ 可知 $I_7 \approx 5I_5$（题给数值 $228\ \mu\mathrm{A}$ 与 $5I_5 = 228.5\ \mu\mathrm{A}$ 在舍入精度内一致），且 $C_L = 4C_c$，因此两个限制重合：$SR^- = \min[I_5/C_c,\ (I_7 - I_5)/C_L] = 9.115\ \mathrm{V/\mu s} \approx 9.1$ V/µs（或 $\min[I_5/C_c,\ I_7/(C_L + C_c)] = 9.12\ \mathrm{V/\mu s} \approx 9.1$ V/µs）。

## 评分说明

+2：得到 $\approx 9.1$ V/µs（8.7–9.5 V/µs），同时考虑了内部限制 $I_5/C_c$ 与输出级限制（$(I_7 - I_5)/C_L$ 或 $I_7/(C_L + C_c)$，在本题交界处判据等价）并取较小值。+1：仅用一种正确机制（$I_5/C_c$、$(I_7 - I_5)/C_L$ 或 $I_7/(C_L + C_c)$）得到 $\approx 9.1$ V/µs 而未校核另一限制；或取 $I_5/C_c$ 与忽略 $C_c$ 电流的输出限制 $I_7/C_L = 11.4$ V/µs 的较小值得到 $\approx 9.1$ V/µs。0：机理与公式正确，但最终数值计算有笔误。−2（作为确定结论给出）：将 $I_7/C_L = 11.4$ V/µs 当作负压摆率，或基于 $I_5/2$ 计算结果。
