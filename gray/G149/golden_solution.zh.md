# 参考答案 - G149

$\mathrm{CMRR}_{\min} = 10^4$（$80\ \mathrm{dB}$；严格而言需 $\mathrm{CMRR} > 10^4$，以保证在 $V_{IC} = \pm 10\ \mathrm{V}$ 处输入参考失调电压幅度严格小于 $1\ \mathrm{mV}$）。

- 设 [图 1] 中两个串联输入电阻均为 $R_1 = 1\ \mathrm{k\Omega}$，反馈电阻与同相端接地电阻均为 $R_2 = 1\ \mathrm{M\Omega}$（理想差模增益幅度为 $R_2/R_1 = 10^3$）。
- 有限的运放共模抑制比 $\mathrm{CMRR} = |A_{dm}/A_{cm}| = |\partial V_{OS,\mathrm{oa}}/\partial V_{IC,\mathrm{oa}}|^{-1}$ 意味着：当运放自身共模输入变化 $\Delta V_{IC,\mathrm{oa}}$ 时，其等效输入失调变化为 $|\Delta V_{OS,\mathrm{oa}}| = |\Delta V_{IC,\mathrm{oa}}|/\mathrm{CMRR}$。
- 当电阻完全匹配时，电阻网络引入的两个因子互为精确倒数并完全抵消：输入分压使运放端看到的共模电压衰减为 $R_2/(R_1+R_2) = 1000/1001 \approx 0.999$ 倍，而将运放输入失调折算回仪表放大器输入端时需乘以噪声增益与信号增益之比 $(1 + R_2/R_1)/(R_2/R_1) = (R_1+R_2)/R_2 = 1001/1000 = 1.001$。两者乘积恒等于 $1$（等价地，在 $v_{\mathrm{out}} = 0$ 时差模与共模输入经受完全相同的分压比 $R_2/(R_1+R_2)$，即使开环增益 $A_{dm}$ 有限，闭环 $\mathrm{CMRR}_{\mathrm{cl}}$ 也恒等于运放自身的 $\mathrm{CMRR}$）。因此精确有 $|\Delta V_{OS,\mathrm{in}}| = |\Delta V_{IC}|/\mathrm{CMRR}$。
- 失调已在 $V_{IC} = 0$ 处调零，因此在 $[-10\ \mathrm{V},\,+10\ \mathrm{V}]$ 范围内的最大共模偏移为 $|\Delta V_{IC}|_{\max} = 10\ \mathrm{V}$。要求
  $$
  \frac{10\ \mathrm{V}}{\mathrm{CMRR}} < 1\ \mathrm{mV}
  $$
  得 $\mathrm{CMRR} > 10^4$，即运放所需最小 CMRR 为 $10^4$（$20\log_{10} 10^4 = 80\ \mathrm{dB}$）。

## 评分说明

+2：得出 $\mathrm{CMRR} \ge 10^4$（$80\ \mathrm{dB}$，或严格写作 $> 10^4$），误差在 $\pm 2\%$ 以内，正确使用 $|\Delta V_{OS}| = |\Delta V_{IC}|/\mathrm{CMRR}$ 并取相对于调零点 $V_{IC} = 0$ 的 $10\ \mathrm{V}$ 最大偏移。+1：明确假设调零点位于共模范围某一端、按 $20\ \mathrm{V}$ 全范围算得 $2\times 10^4$（$86\ \mathrm{dB}$，表述自洽），或数值正确但对 CMRR 的定义不够严谨。0：关系式正确但因算术疏漏导致数值错误。-2（将错误结论当作确定结果）：得出 $\mathrm{CMRR} = 10^{-4}$ 或比值颠倒类错误（如 $1\ \mathrm{mV}/10\ \mathrm{V}$），将 CMRR 误乘或误除以闭环增益 $1000$（得到 $10^7$ 或 $10$），或声称闭环结构使运放 CMRR 无关紧要。
