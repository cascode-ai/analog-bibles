# 参考答案 - R245

## 参考答案

导通前，X 是电阻分压点，Y 跟随电源。导通后，两条曲线仍上升，斜率逐渐减小。导通点左右斜率相同。若 $V_{\mathrm{on}}\ge3$ V，本题扫程内仅有分压段和电源跟随段。

$$
a=1+\frac{R_1}{R_2},\qquad V_{\mathrm{on}}=aV_{TH},
\qquad
V_X=
\begin{cases}
V_{DD}/a,&V_{DD}\le V_{\mathrm{on}},\\[2pt]
V_{TH}+\dfrac{\sqrt{a^2+2\beta R_1(V_{DD}-V_{\mathrm{on}})}-a}{\beta R_1},
&V_{DD}>V_{\mathrm{on}} ,
\end{cases}
\qquad V_Y=aV_X .
$$

![两节点电压的电源扫描](/q/R245/solution-voltage-sweep.zh.svg)

## 评分说明

- +2：正确画出截至 $V_{TH}(1+R_1/R_2)$ 的分压段与电源跟随段。导通后 $V_X$ 从 0.7 V 开始上升，且 $V_Y=(1+R_1/R_2)V_X$。接受说明 $M_1$ 电流小于左侧 $R_1$ 电流、因而 $V_Y>V_X$ 的等价解法。
- +1：工作区及 $V_Y>V_X$ 正确，缺少定量关系。
- 0：截止段正确，导通段写成 $V_Y=V_X$。
- -2（断言为事实时）：给出 $V_Y<V_X$，或将 $R_2$ 误接到 $V_{DD}$ 或 Y，或给出 $V_{DD}=0.7$ V 的导通点。
