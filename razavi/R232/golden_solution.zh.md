# 参考答案 - R232

## 参考答案

在教材常规全饱和假设下（取 $M_1,M_2$ 尺寸为 $(W/L)_N$，$M_3$–$M_6$ 及基准 PMOS 尺寸为 $(W/L)_P$，NMOS 衬底接地、PMOS 衬底接 $V_{DD}$），$I_T\approx464.2\ \mu\mathrm A$，二极管连接 PMOS 负载电流为 $I_{D3}=I_{D4}\approx33.9\ \mu\mathrm A$，二极管连接基准 PMOS 电流为 $I_B\approx210.7\ \mu\mathrm A$。在求得的节点电压处应用
$$
I_T=5I_{REF}\frac{1+\lambda_n V_P}{1+\lambda_n V_X},\qquad
I_{D3}=I_T/2-I_{D5},\qquad
I_{D5}=I_B\frac{1+\lambda_p V_{SD5}}{1+\lambda_p V_{SD,\mathrm{ref}}}.
$$
由表 2.1（`UO`、`TOX`）换算得 $\beta_n=\mu_n C_{ox}(W/L)_N\approx2.68\ \mathrm{mA/V^2}$、$\beta_p=\mu_p C_{ox}(W/L)_P\approx0.768\ \mathrm{mA/V^2}$。解联立节点方程得 $V_X=0.9609\ \mathrm{V}$、$V_P=0.1762\ \mathrm{V}$、$I_B=210.7\ \mu\mathrm A$、$I_{D5}=198.2\ \mu\mathrm A$。

工作区校验表明，计算所得尾管 $V_{DS}=V_P$ 低于其 $0.2609\ \mathrm{V}$ 过驱动，因此尾管实际处于线性区。对尾管改用自洽的线性区平方律并沿用同一线性调制因子，得到 $I_T\approx429\ \mu\mathrm A$、$I_{D3}=I_{D4}\approx18.7\ \mu\mathrm A$，基准管电流仍为 $I_B\approx210.7\ \mu\mathrm A$。

## 评分说明

- +2：用 $1+\lambda V_{DS}^{*}$ 的比值修正电流镜，得到 $I_T=455$–$470\ \mu\mathrm A$ 和 $I_{D3}=I_{D4}=28$–$40\ \mu\mathrm A$（若一并给出第三只二极管连接基准 PMOS 电流，应约 $I_B\approx211\ \mu\mathrm A$）。自洽的线性区尾管结果约为 $0.43\ \mathrm{mA}$ 和 $19\ \mu\mathrm A$，也给满分。
- +1：尾电流正确，负载变化的方向与数量级正确，但有超出容差的失误；或明确说明简化并省略 $M_5$/$M_6$ 修正。若有器件公式错误但两电流仍在满分数值范围内，也给 +1。
- 0：尾电流正确，负载电流仍取 $50\ \mu\mathrm A$ 或未计算。
- -2（当作确定结论时）：给出 $I_T>500\ \mu\mathrm A$；用除法或 $1-\lambda V_{DS}^{*}$ 替代沟道长度调制因子并造成较大误差；或声称负载电流增加。
