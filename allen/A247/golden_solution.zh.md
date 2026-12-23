把分母写成 $D(s) = 1 + as + bs^2$，其中 $a = R_I(C_I + C_c) + R_{II}(C_{II} + C_c) + g_{mII}R_IR_{II}C_c$，$b = R_IR_{II}(C_IC_{II} + C_cC_I + C_cC_{II})$。用极点表示，

$D(s) = \left(1 - \dfrac{s}{p_1}\right)\left(1 - \dfrac{s}{p_2}\right) = 1 - s\left(\dfrac{1}{p_1} + \dfrac{1}{p_2}\right) + \dfrac{s^2}{p_1p_2}$。

- 极点相距很远（$|p_2| \gg |p_1|$）：$a = -(1/p_1 + 1/p_2) \approx -1/p_1$，因此 $p_1 \approx -1/a$。
- 密勒项在 $a$ 中占主导：将 $a$ 除以 $g_{mII}R_IR_{II}C_c$ 得 $1 + \dfrac{C_I + C_c}{g_{mII}R_{II}C_c} + \dfrac{C_{II} + C_c}{g_{mII}R_IC_c}$。当 $g_{mII}R_{II} \gg 1 + C_I/C_c$ 且 $g_{mII}R_I \gg 1 + C_{II}/C_c$（$R_I$、$R_{II}$ 为高阻节点且 $C_c$ 不太小）时，$a \approx g_{mII}R_IR_{II}C_c$，因此 $p_1 \cong \dfrac{-1}{g_{mII}R_IR_{II}C_c}$。
- 由 $b = 1/(p_1p_2)$，得 $p_2 = \dfrac{1}{bp_1} \approx -\dfrac{a}{b} \approx -\dfrac{g_{mII}R_IR_{II}C_c}{R_IR_{II}(C_IC_{II} + C_cC_I + C_cC_{II})} = \dfrac{-g_{mII}C_c}{C_IC_{II} + C_{II}C_c + C_IC_c}$。
- 自洽性检验：$|p_2/p_1| \approx a^2/b \approx \dfrac{(g_{mII}R_I)(g_{mII}R_{II})C_c^2}{C_IC_{II} + C_{II}C_c + C_IC_c}$，对于典型的高增益级该比值非常大（极点分裂），因此 $|p_2| \gg |p_1|$ 的假设成立。（若 $C_{II}, C_c \gg C_I$，例如 $C_{II} \gg C_c \gg C_I$，则进一步简化为 $p_2 \approx -g_{mII}/C_{II}$。）

## 评分说明

+2：利用极点相距很远近似（$p_1 \approx -1/a$、$p_2 \approx -a/b$，或等价地对 $a^2 \gg 4b$ 做求根公式展开）以及 $a$ 中密勒项 $g_{mII}R_IR_{II}C_c$ 占主导的近似，推导出两个极点表达式并说明所用近似。+1：两个结果均正确但漏述其中一项近似，或仅给出进一步简化的 $p_2 \approx -g_{mII}/C_{II}$ 而未给出一般形式。0：仅正确推导出 $p_1$。−2（作为事实断言）：给出倒置的系数比 $p_2 \approx -b/a$ 或 $p_1 \approx -a/b$，或声称补偿后放大器的主极点为 $p_1 = -1/(R_IC_I)$。
