$M_1$（共源 NMOS，栅极接 X、漏极接 $V_{out}$、源极接地）与 $M_2$（共源 PMOS，源极接 $V_{DD}$、栅极接 $V_{out}$、漏极接 X）均工作在饱和区，理想电流源 $I_1$、$I_2$ 在小信号下开路。图 6.60(b) 明确标注 $\lambda \ne 0$，故保留有限输出电阻 $r_{O1}$、$r_{O2}$；两管源极均处于交流地，体效应不参与（$g_{mb1} = g_{mb2} = 0$）。

### 低频结果

$$
Z_{in}(0) = \frac{r_{O2}}{1 - g_{m1}r_{O1}g_{m2}r_{O2}}, \qquad H(0) = \frac{V_{out}}{V_{in}}(0) = \frac{-g_{m1}r_{O1}r_{O2}}{r_{O2} + R_S(1 - g_{m1}r_{O1}g_{m2}r_{O2})}.
$$

两级反相共源级构成正反馈环路（$V_{out} = -g_{m1}r_{O1}V_X$、$I_x = V_X/r_{O2} + g_{m2}V_{out}$）。当 $g_{m1}r_{O1}g_{m2}r_{O2} > 1$ 时低频输入电阻为负；大环路增益下 $Z_{in}(0) \approx -1/(g_{m1}g_{m2}r_{O1})$。

### 计入器件电容

取衬底为交流地，将对地电容与跨接电容合并记为

$$
C_X = C_{GS1} + C_{DB2}, \qquad C_F = C_{GD1} + C_{GD2}, \qquad C_Y = C_{DB1} + C_{GS2}, \qquad \Xi = C_X C_Y + C_X C_F + C_Y C_F.
$$

联立 $V_{out}$ 与 X 两节点的 KCL 方程并消去 $\pm s^2 C_F^2$，得到显式有理分式：

$$
Z_{in}(s) = \frac{\dfrac{1}{r_{O1}} + s(C_Y + C_F)}{\left(\dfrac{1}{r_{O1}r_{O2}} - g_{m1}g_{m2}\right) + s\left[\dfrac{C_X + C_F}{r_{O1}} + \dfrac{C_Y + C_F}{r_{O2}} + (g_{m1} + g_{m2})C_F\right] + s^2 \Xi},
$$

$$
H(s) = \frac{V_{out}}{V_{in}}(s) = \frac{sC_F - g_{m1}}{\left[\dfrac{1}{r_{O1}} + R_S\!\left(\dfrac{1}{r_{O1}r_{O2}} - g_{m1}g_{m2}\right)\right] + s\left[(C_Y + C_F)\!\left(1 + \dfrac{R_S}{r_{O2}}\right) + R_S\!\left(\dfrac{C_X + C_F}{r_{O1}} + (g_{m1} + g_{m2})C_F\right)\right] + s^2 R_S \Xi}.
$$

当 $r_{O2} + R_S(1 - g_{m1}r_{O1}g_{m2}r_{O2}) < 0$ 时，传递函数分母常数项为负而 $s^2$ 项系数 $R_S\Xi$ 为正，小信号模型存在右半平面正实极点。

## 评分说明

+2：保留有限 $r_{O1}$、$r_{O2}$ 给出等价的频域有理式 $Z_{in}(s)$ 与 $H(s)$（含 $C_X$、$C_Y$、$C_F$、$\Xi$ 定义），或在低频极限下给出 $Z_{in}(0) = r_{O2}/(1 - g_{m1}r_{O1}g_{m2}r_{O2})$ 与 $H(0) = -g_{m1}r_{O1}r_{O2}/[r_{O2} + R_S(1 - g_{m1}r_{O1}g_{m2}r_{O2})]$（等价形式均可）。指出大环路增益极限 $Z_{in}(0) \approx -1/(g_{m1}g_{m2}r_{O1})$、正反馈或右半平面极点失稳判据 $r_{O2} + R_S(1 - g_{m1}r_{O1}g_{m2}r_{O2}) < 0$ 为加分点；令 $L = g_{m1}r_{O1}g_{m2}r_{O2}$ 并按精确式讨论 $L < 1$ 或 $L = 1$ 不扣分。+1：$Z_{in}$ 正确而传递函数有轻微符号/代数笔误、缺少消项展开步骤，或两式正确但附带说明有误。0：仅 $Z_{in}$ 或 $H$ 中一个正确。−2（将错误结论断言为正确）：把 $1/g_{m2}$、$r_{O2}$ 等正阻抗当作通式，把 $M_2$ 误读为 NMOS 跟随器或普通电流源，或忽略 $\lambda$ 并声称 $Z_{in} = 0$。
