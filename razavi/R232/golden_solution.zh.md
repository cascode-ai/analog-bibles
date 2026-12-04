# 参考答案 - R232

## 参考答案

按题设全饱和模型，$I_T\approx464.2\ \mu\mathrm A$，$I_{D3}=I_{D4}\approx33.9\ \mu\mathrm A$。在求得的节点电压处应用
$$
I_T=5I_{REF}\frac{1+\lambda_n V_P}{1+\lambda_n V_X},\qquad
I_{D3}=I_T/2-I_{D5},\qquad
I_{D5}=I_B\frac{1+\lambda_p V_{SD5}}{1+\lambda_p V_{SD,\mathrm{ref}}}.
$$
其中 $I_B$ 为 PMOS 基准电流。解节点方程得 $V_X=0.9609\ \mathrm{V}$、$V_P=0.1762\ \mathrm{V}$、$I_B=210.7\ \mu\mathrm A$、$I_{D5}=198.2\ \mu\mathrm A$。

计算所得尾管 $V_{DS}$ 低于其 $0.2609\ \mathrm{V}$ 过驱动。对尾管改用线性区平方律并沿用同一线性调制因子，得到约 $429\ \mu\mathrm A$ 和 $18.7\ \mu\mathrm A$。

## 评分说明

- +2：用 $1+\lambda V_{DS}^{*}$ 的比值修正电流镜，得到 $I_T=455$–$470\ \mu\mathrm A$ 和 $I_{D3}=I_{D4}=28$–$40\ \mu\mathrm A$。自洽的线性区尾管结果约为 $0.43\ \mathrm{mA}$ 和 $19\ \mu\mathrm A$，也给满分。
- +1：尾电流正确，负载变化的方向与数量级正确，但有超出容差的失误；或明确说明简化并省略 $M_5$/$M_6$ 修正。若有器件公式错误但两电流仍在满分数值范围内，也给 +1。
- 0：尾电流正确，负载电流仍取 $50\ \mu\mathrm A$ 或未计算。
- -2（当作确定结论时）：给出 $I_T>500\ \mu\mathrm A$；用除法或 $1-\lambda V_{DS}^{*}$ 替代沟道长度调制因子并造成较大误差；或声称负载电流增加。
