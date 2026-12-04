# 参考答案 - R246

## 参考答案

当 $0\le V_{DD}\le V_{TH0}=0.7\ \mathrm V$ 时，两节点均跟随电源。导通后，下列方程给出持续上升的 $V_X$ 和低于 $V_X$ 的 $V_Y$。$M_2$ 的源衬电压为 $V_{SB2}$，阈值为 $V_{TH2}$。$V_Y$ 的峰值及 $M_1$ 的线性区边界取决于参数，示例中两者均落在 0–3 V 内。

$$
V_{SB2}=R_2I_2,\qquad
V_{TH2}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB2}}-\sqrt{2|\phi_F|}\right).
$$

$$
V_X=V_{SB2}+V_{TH2}+\sqrt{2I_2/\beta},\qquad V_{DD}=V_X+R_1I_2.
$$

$$
\frac{V_{DD}-V_Y}{R_1}=
\begin{cases}
\frac{\beta}{2}V_{OV1}^2,& V_Y\ge V_{OV1},\\
\beta(V_{OV1}V_Y-V_Y^2/2),&0\le V_Y<V_{OV1},
\end{cases}
\qquad V_{OV1}=V_X-V_{TH0}.
$$

![两节点电压的电源扫描](/q/R246/solution-voltage-sweep.zh.svg)

## 评分说明

- +2：两节点在 0.7 V 前均跟随电源。导通后 $V_X$ 上升，源极接地的 $M_1$ 电流较大，因而 $V_Y<V_X$。描述可能的上升、峰值、下降和 $M_1$ 进入线性区，并结合算例或说明这些变化是否落在 0–3 V 内取决于参数。判分时体效应说明和数值示例可选。
- +1：在适用参数下给出 $V_Y<V_X$ 且电源较高时下降，但遗漏峰值或线性区转换。
- 0：$V_X$ 正确，但 $V_Y$ 被画成与之相等或简单平行。
- -2（断言为事实时）：给出 $V_Y>V_X$、$V_Y=V_X$，或把 $V_X$ 始终钳在 0.7 V 附近。
