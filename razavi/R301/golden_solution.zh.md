### 低频结果

$$
Z_{in}(0) = 0, \qquad H(0) = \frac{V_{out}}{V_{in}}\bigg|_{s=0} = +\frac{1}{g_{m2}R_S}.
$$

在 $\lambda = \gamma = 0$ 且偏置电流源 $I_1, I_2$ 理想的条件下，输出端 KCL 给出 $-g_{m1}V_X = 0 \Rightarrow V_X = 0$，故 $Z_{in}(0) = 0$。X 点 KCL 进而给出 $I_x = g_{m2}V_{out}$，结合 $I_x = V_{in}/R_S$ 即得 $H(0) = +1/(g_{m2}R_S)$。

### 计入器件电容

按常规体端接交流地（NMOS 衬底接地、PMOS $n$ 阱接 $V_{DD}$），$C_X$ 与 $C_Y$ 分别为节点 X 和输出端对交流地的总电容，$C_F$ 为跨接在 X 与输出端之间的电容：

$$
\begin{aligned}
C_X &= C_{GS1} + C_{SB1} + C_{DB2}, \\
C_Y &= C_{GD1} + C_{DB1} + C_{GS2}, \\
C_F &= C_{GD2}.
\end{aligned}
$$

联立两节点 KCL 方程可得

$$
Z_{in}(s) = \frac{s(C_Y + C_F)}{\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + (g_{m1}C_Y + g_{m2}C_F)s + g_{m1}g_{m2}},
$$

$$
H(s) = \frac{V_{out}}{V_{in}} = \frac{g_{m1} + sC_F}{R_S\left[C_X C_Y + (C_X + C_Y)C_F\right]s^2 + \left[C_Y + C_F + R_S(g_{m1}C_Y + g_{m2}C_F)\right]s + g_{m1}g_{m2}R_S}.
$$

## 评分说明

+2：用正确的 KCL 得到 $Z_{in}(0) = 0$ 和 $V_{out}/V_{in} = +1/(g_{m2}R_S)$（若进一步计入器件电容，需在衬底接交流地约定下给出与之自洽、且在 $s \to 0$ 时退化至上述低频结果的 $Z_{in}(s)$ 与 $H(s)$）。+1：低频幅值正确但因笔误写错符号，或结果正确但论证含糊。0：仅一个结果正确。−2（将错误结论断言为正确）：给出非零的低频输入阻抗（如把 $Z_{in}(0)$ 取为孤立共栅级的 $1/g_{m1}$）、给出 $g_{m1}/g_{m2}$ 一类低频增益，或把 $M_2$ 误当成 NMOS 跟随器。
