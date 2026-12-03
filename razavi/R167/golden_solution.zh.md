# 参考答案 - R167

令 $\Delta V=V_{in1}-V_{in2}$，$v=\Delta V/\sqrt{I_{SS}/\beta}$。导通器件满足饱和区平方律时，曲线为

$$
I_{D1}=I_{SS}
\begin{cases}
0,& v\le-1,\\
(\sqrt{2}\,v+\sqrt{3-v^2})^2/9,& -1<v<\sqrt{2},\\
1,& v\ge\sqrt{2},
\end{cases}
\qquad I_{D2}=I_{SS}-I_{D1}.
$$

零差分输入时两只器件的过驱动相等，电流按宽度分配，即 $I_{D1}=I_{SS}/3$、$I_{D2}=2I_{SS}/3$。在两管均承载 $I_{SS}/2$ 时，代入两只器件的平方律可得

$$
\Delta V_{\mathrm{eq}}
=\sqrt{\frac{2(I_{SS}/2)}{\beta}}
 -\sqrt{\frac{2(I_{SS}/2)}{2\beta}}
=\left(1-\frac{1}{\sqrt{2}}\right)\sqrt{\frac{I_{SS}}{\beta}}.
$$

![两支归一化电流与差分输入的关系](/q/R167/solution-steering.zh.svg)

## 评分说明

草图和交点数值权重相同。

- +2 分，交点约为 $0.29\sqrt{I_{SS}/\beta}$，接受等效表达式（如 $(\sqrt{2}-1)\sqrt{I_{SS}/(2\beta)}$），且 $V_{in1}>V_{in2}$。草图应给出零差分输入时 $I_{D2}=2I_{D1}$ 及完全转向边界 $-\sqrt{I_{SS}/\beta}$、$+\sqrt{2I_{SS}/\beta}$，或清楚画出不对称过渡区和右移的交点。
- +1 分，数值正确，草图大致正确（如仅把对称曲线平移）。
- 0 分，仅一部分正确。
- −2 分，断言零差分输入时两支电流相等、将交点画在负差分输入处，或断言零差分输入时 $I_{D1}=2I_{D2}$。
