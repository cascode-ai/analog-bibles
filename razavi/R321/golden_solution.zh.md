$$\frac{V_{out}}{V_{in}} = \frac{g_mR_D\left(1 + R_GC_{GD}s + \dfrac{R_GC_{GS}C_{GD}}{g_m}s^2\right)}{1 + g_mR_S + b_1s + b_2s^2}$$

$$b_1 = (R_S + R_G)C_{GS} + [R_D + R_G + g_m(R_DR_S + R_DR_G + R_GR_S)]C_{GD}$$

$$b_2 = (R_DR_G + R_DR_S + R_GR_S)C_{GS}C_{GD}$$

- 低频增益为 $g_mR_D/(1 + g_mR_S)$；包含两个极点，以及两个由 $R_G$ 产生的左半平面零点，即 $R_GC_{GS}C_{GD}s^2 + g_mR_GC_{GD}s + g_m = 0$ 的根（当 $R_G \to 0$ 时移向无穷远）。
- 极限检验：$C_{GD} = 0$ 时化为 $\dfrac{g_mR_D}{1 + g_mR_S + (R_S + R_G)C_{GS}s}$；$R_G = 0$ 时化为 $\dfrac{g_mR_D}{(1 + g_mR_S + R_SC_{GS}s)(1 + R_DC_{GD}s)}$。

推导（节点 S、G、D 的 KCL）：$\dfrac{V_{in} - V_S}{R_S} + (V_G - V_S)C_{GS}s + g_m(V_G - V_S) = 0$；$-\dfrac{V_G}{R_G} + (V_S - V_G)C_{GS}s + (V_{out} - V_G)C_{GD}s = 0$；$-\dfrac{V_{out}}{R_D} + (V_G - V_{out})C_{GD}s - g_m(V_G - V_S) = 0$。

## 评分说明

+2：导出与参考答案等价的传递函数（分子与分母各项系数均正确），且直流增益正确。+1：整体阶数与结构正确，仅因笔误错一项系数，且极限检验正确。0：节点方程列写正确但未解出或有多处代数错误；或仅给出正确的主极点/零值时间常数估计（时间常数为 $(R_G + R_S)C_{GS}/(1+g_mR_S)$ 与 $[R_D + (1 + g_mR_D/(1+g_mR_S))R_G]C_{GD}$）。−2（作为事实断言）：忽略 $C_{GD}$ 经 $R_G$ 的耦合而给出错误的一阶结果、将直流增益写成 $g_mR_D$，或声称 $R_G$ 无影响。
