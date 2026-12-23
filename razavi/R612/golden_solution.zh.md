输出端的三次谐波：$|c| \approx \dfrac{|\alpha_3|V_m^3}{4(1+\beta\alpha_1)^4}$；相对于基波（fundamental）$a \approx \alpha_1V_m/(1+\beta\alpha_1)$：$\dfrac{|c|}{a} \approx \dfrac{|\alpha_3|V_m^2}{4\alpha_1}\cdot\dfrac{1}{(1+\beta\alpha_1)^3}$，即比相同输入幅度下的开环值低 $(1+\beta\alpha_1)^3$ 倍。
- 设 $y \approx a\cos\omega t + c\cos3\omega t$。则 $y_S = (V_m - \beta a)\cos\omega t - \beta c\cos3\omega t$。
- $y = \alpha_1y_S + \alpha_3y_S^3$；利用 $\cos^3\omega t = (3\cos\omega t + \cos3\omega t)/4$，$\cos3\omega t$ 的系数为 $-\alpha_1\beta c + \tfrac14\alpha_3(V_m-\beta a)^3$（忽略与小量 $c$ 的交叉项）。令其等于 $c$：$c(1+\alpha_1\beta) = \tfrac14\alpha_3(V_m-\beta a)^3$。
- 由 $a \approx \alpha_1V_m/(1+\beta\alpha_1)$，得 $V_m - \beta a = V_m/(1+\beta\alpha_1)$，因此 $c = \dfrac{\alpha_3V_m^3}{4(1+\beta\alpha_1)^4}$。（环路方程的数值解证实了这一点。）
- 若在相同的输出幅度下比较，相对三次谐波降低 $1+\beta\alpha_1$ 倍。

## 评分说明

+2：通过自洽谐波平衡（harmonic balance）、闭环幂级数展开（$y = b_1x + b_3x^3 + \dots$）或等价的物理解释（放大器输入幅度缩小为 $V_m/(1+\beta\alpha_1)$，且产生的三次谐波再被环路抑制 $1+\beta\alpha_1$ 倍），推导出 $|c| \approx |\alpha_3|V_m^3/[4(1+\beta\alpha_1)^4]$（给出带符号形式 $c \approx \alpha_3V_m^3/[4(1+\beta\alpha_1)^4]$ 同样给满分，可一并给出相对失真 $\mathrm{HD3} \approx |\alpha_3|V_m^2/[4\alpha_1(1+\beta\alpha_1)^3]$）。+1：得到正确的绝对幅度 $|c|$ 但推导仅作简略概述，或推导正确但只给出相对形式 $\mathrm{HD3} \approx |\alpha_3|V_m^2/[4\alpha_1(1+\beta\alpha_1)^3]$ 而未明确写出绝对幅度 $|c|$。0：方法正确，但因代数或三角恒等式笔误（不含 -2 档中的概念性错误）导致 $(1+\beta\alpha_1)$ 的幂次相差 1 或遗漏 $1/4$ 系数。-2（作为事实断言）：声称三次谐波不受反馈影响（$c = \alpha_3V_m^3/4$），基于错误物理论证得到绝对幅度仅被抑制 $(1+\beta\alpha_1)$ 或 $(1+\beta\alpha_1)^3$ 倍（例如在放大器输入端直接代入完整的 $V_m$，或忽略反馈对所产生三次谐波的抑制），或声称输出存在二次谐波。
