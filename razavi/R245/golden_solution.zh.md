# 参考答案 - R245

## 参考答案

令相同 NMOS 器件（源极与衬底均接地）的跨导参数为 $\beta=\mu_n C_{ox}(W/L)$，并先采用忽略沟道长度调制（$\lambda=0$）的一阶平方律模型。导通前，X 是电阻分压点，Y 跟随电源。导通后，两条曲线仍上升，斜率逐渐减小，且导通点左右斜率相同。若 $V_{\mathrm{on}}\ge3$ V，则在截至教材默认电源 $V_{DD}=3$ V 的示例区间内仅有分压段和电源跟随段。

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

若计入表 2.1 的 $\lambda=0.1\ \mathrm{V^{-1}}$，导通后因 $V_Y>V_X$ 使 $I_{D1}>I_{D2}$，从而 $V_X<V_Y<aV_X$，但 $M_1$ 仍全程饱和，定性形态不变。

![两节点电压的电源扫描](/q/R245/solution-voltage-sweep.zh.svg)

## 评分说明

- +2：正确画出截至 $V_{TH}(1+R_1/R_2)$ 的分压段与电源跟随段。导通后 $V_X$ 从 0.7 V 开始上升，且 $V_Y=(1+R_1/R_2)V_X$。接受说明 $M_1$ 电流小于左侧 $R_1$ 电流、因而 $V_Y>V_X$ 的等价解法。
- +1：工作区及 $V_Y>V_X$ 正确，缺少定量关系。
- 0：截止段正确，导通段写成 $V_Y=V_X$。
- -2（断言为事实时）：给出 $V_Y<V_X$，或将 $R_2$ 误接到 $V_{DD}$ 或 Y，或给出 $V_{DD}=0.7$ V 的导通点。
