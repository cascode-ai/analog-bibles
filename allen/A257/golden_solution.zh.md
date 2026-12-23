在输出节点列 KCL（缓冲器输出为 $-AV_i$）：

$sC_c(-AV_i - V_{out}) = g_{mII}V_i + V_{out}\left(sC_{II} + \dfrac{1}{R_{II}}\right)$

$\Rightarrow V_{out}\left[s(C_c + C_{II}) + \dfrac1{R_{II}}\right] = -V_i(sAC_c + g_{mII})$

$\Rightarrow \dfrac{V_{out}}{V_i} = -\dfrac{sAC_c + g_{mII}}{s(C_c + C_{II}) + 1/R_{II}} = \dfrac{-AC_c}{C_c + C_{II}}\cdot\dfrac{s + g_{mII}/(AC_c)}{s + 1/[R_{II}(C_c + C_{II})]}$。

- 零点：$s = -g_{mII}/(AC_c)$，位于左半平面（由于前馈通路经过了反相，它与 $g_{mII}$ 通路相加而不是相抵）。
- 极点：$s = -1/[R_{II}(C_c + C_{II})]$。
- 直流增益为 $-g_{mII}R_{II}$；高频增益为 $-AC_c/(C_c + C_{II})$。

## 评分说明

+2：节点方程与题给形式正确，并给出左半平面零点 $-g_{mII}/(AC_c)$ 与极点 $-1/[R_{II}(C_c + C_{II})]$。+1：传递函数正确但未指明零点/极点，或存在不改变零点所在半平面的符号约定笔误。0：列式正确但存在代数错误。−2（作为事实断言）：对该反相缓冲器结构将零点判定在右半平面，或忽略 $C_c$ 而将极点写作 $-1/(R_{II}C_{II})$。
