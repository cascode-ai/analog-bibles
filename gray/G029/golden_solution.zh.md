# G029 解答

## 参考答案

按室温（$T\approx 300\ \mathrm K$，热电压 $V_T=kT/q\approx 26\ \mathrm{mV}$）计算：

$$
g_m\approx 0.256\ \mu\mathrm{A/V}\ (2.56\times 10^{-7}\ \mathrm S),\qquad
f_T\approx 4.08\ \mathrm{MHz}\ (\approx 4.1\ \mathrm{MHz}).
$$

- 亚阈值跨导 $g_m$：在弱反型区，$I_D=\tfrac{W}{L}I_t\exp\!\bigl(\tfrac{V_{GS}-V_t}{nV_T}\bigr)\bigl(1-e^{-V_{DS}/V_T}\bigr)$。因 $V_{DS}=1\ \mathrm V\gg V_T$，有 $1-e^{-V_{DS}/V_T}\approx 1$，故
  $$
  g_m=\frac{\partial I_D}{\partial V_{GS}}=\frac{I_D}{nV_T}=\frac{10\ \mathrm{nA}}{1.5(26\ \mathrm{mV})}=0.256\ \mu\mathrm{A/V}.
  $$
- 特征频率 $f_T$：
  $$
  f_T=\frac{g_m}{2\pi(C_{gs}+C_{gd}+C_{gb})}=\frac{2.564\times 10^{-7}\ \mathrm S}{2\pi(10\times 10^{-15}\ \mathrm F)}=4.08\ \mathrm{MHz}.
  $$

## 评分说明

- +2 分：$g_m$ 在 $0.25$–$0.26\ \mu\mathrm{A/V}$ 范围内且 $f_T$ 在 $4.0$–$4.2\ \mathrm{MHz}$ 范围内。
- +1 分：两个最终结果均正确，仅中间步骤有不影响结果的笔误（如中间行的数量级笔误）；或因舍入使最终结果略微超出区间（如 $f_T=4.3\ \mathrm{MHz}$）。
- 0 分：公式正确，但因计算失误导致最终结果错误（如漏掉 $2\pi$ 得到 $25.6\ \mathrm{MHz}$，或数量级错误得到 $f_T=4.1\ \mathrm{GHz}$），无论仅影响 $f_T$ 还是两者皆错。
- -2 分（作为事实断言）：忽略 $n$ 而用 $g_m=I_D/V_T$（得 $0.385\ \mu\mathrm{A/V}$、$6.1\ \mathrm{MHz}$）；在弱反型区套用强反型平方律公式；或误用 $g_m=nI_D/V_T$。
