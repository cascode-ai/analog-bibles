$$\frac{V_{out}}{V_{in}} = \frac{g_mR_D(1 + R_GC_{GD}s)}{(1 + g_mR_S) + b_1s + (1 + g_mR_S)R_DR_GC_{GD}C_{DB}s^2}$$

$$b_1 = (1 + g_mR_S)R_DC_{DB} + [R_D + R_G + g_m(R_DR_S + R_DR_G + R_GR_S)]C_{GD}$$

- 直流增益为 $g_mR_D/(1 + g_mR_S)$；包含两个极点，以及一个由 $R_G$ 产生、位于 $s = -1/(R_GC_{GD})$ 的左半平面零点。
- 极限检验：$R_G = 0$ 时化为 $\dfrac{g_mR_D}{(1 + g_mR_S)[1 + R_D(C_{GD} + C_{DB})s]}$（退化为单一输出极点）。
- 两极点相距较远时的主极点估算：$\omega_{p1} \approx (1 + g_mR_S)/b_1 = 1/\left\{R_DC_{DB} + \left[R_D + \left(1 + \dfrac{g_mR_D}{1 + g_mR_S}\right)R_G\right]C_{GD}\right\}$，$R_G$ 使 $C_{GD}$ 承受类似密勒效应的倍增。 仅当零点频率 $1/(R_GC_{GD})$ 也远高于主极点频率时，才可用后者估算半功率带宽。

推导（节点 S、G、D 的 KCL）：$\dfrac{V_{in} - V_S}{R_S} + g_m(V_G - V_S) = 0$；$-\dfrac{V_G}{R_G} + (V_{out} - V_G)C_{GD}s = 0$；$-\dfrac{V_{out}}{R_D} - V_{out}C_{DB}s + (V_G - V_{out})C_{GD}s - g_m(V_G - V_S) = 0$。

## 评分说明

+2：导出与参考答案等价的传递函数（零点位于 $-1/(R_GC_{GD})$，$s$ 与 $s^2$ 项系数正确，直流增益为 $g_mR_D/(1 + g_mR_S)$）。+1：整体结构正确，仅因笔误错一项系数，且极限检验正确。0：节点方程正确但未解出，或仅给出时间常数正确的零值时间常数/主极点估算。−2（作为事实断言）：得出 $R_G$ 无影响的结果、给出右半平面零点，或将直流增益写成 $g_mR_D$。
