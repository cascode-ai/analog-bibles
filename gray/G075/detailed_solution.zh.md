# 详细解答 — G075

85% 的指标确定器件平方律系数与尾电流的比值，平衡点跨导确定两者的乘积。

### 模型与大信号传输特性

两只匹配 NMOS 的源极相连，接到电流为 $I_{\text{TAIL}}$ 的公共尾电流源。定义 $V_{id}=V_{G1}-V_{G2}$、$\Delta I_d=I_{d1}-I_{d2}$，并令每管的平方律系数为 $k=k'_nW/L_{\text{eff}}$。按题意忽略体效应和沟道长度调制。假定漏极电压足以让每只导通的管子满足 $V_{DS}\ge V_{GS}-V_t$，从而可以使用题给的饱和区平方律。

令 $v_i=V_{GSi}-V_t$ 为第 $i$ 管的过驱动电压。两管均导通时有 $v_1,v_2\ge0$，这里包含一管刚达到截止的边界。由平方律、公共源极节点的电流守恒，以及两管栅压作差时公共源极电压和阈值电压相消，得到
$$
I_{di}=\frac{k}{2}v_i^2,\qquad
\frac{k}{2}(v_1^2+v_2^2)=I_{\text{TAIL}},\qquad
v_1-v_2=V_{id}.
$$
用 $(v_1+v_2)^2=2(v_1^2+v_2^2)-(v_1-v_2)^2$ 求过驱动电压之和。取非负平方根，再将过驱动电压的平方差分解，得到
$$
v_1+v_2=\sqrt{\frac{4I_{\text{TAIL}}}{k}-V_{id}^2},\qquad
\Delta I_d=\frac{k}{2}(v_1-v_2)(v_1+v_2)
=\frac{k}{2}V_{id}\sqrt{\frac{4I_{\text{TAIL}}}{k}-V_{id}^2}.
$$
两管的过驱动电压均非负要求 $v_1+v_2\ge|v_1-v_2|$，即 $|V_{id}|\le\sqrt{2I_{\text{TAIL}}/k}$。等号成立时，栅压较低的管子刚达到截止。再增大输入幅值，栅压较高的管子承担全部尾电流，因此差模输出电流的最大正值为 $I_{\text{TAIL}}$。

### 代入 85% 的指标

对题给正输入，令 $u=kV_{id}^2/(4I_{\text{TAIL}})$。将传输公式除以 $I_{\text{TAIL}}$，得到
$$
\frac{\Delta I_d}{I_{\text{TAIL}}}=2\sqrt{u(1-u)}=0.85,\qquad
0\le u\le\frac12 .
$$
两边平方得 $4u(1-u)=0.85^2$。只有较小的根在两管导通的范围内。由该根求比值 $r=k/I_{\text{TAIL}}$。
$$
u=\frac{1-\sqrt{1-0.85^2}}{2}\approx0.23661,\qquad
r=\frac{4u}{V_{id}^2}
\approx\frac{4(0.23661)}{(0.2\,\mathrm V)^2}=23.66\,\mathrm{V^{-2}}.
$$

### 代入平衡点跨导指标

大信号传输式在 $V_{id}=0$ 处的导数等于式中乘在 $V_{id}$ 前的因子在零点的值。因此，平衡点的差模跨导为
$$
g_{m0}=\left.\frac{d\Delta I_d}{dV_{id}}\right|_{0}
=\frac{k}{2}\sqrt{\frac{4I_{\text{TAIL}}}{k}}
=\sqrt{kI_{\text{TAIL}}}=1.0\,\mathrm{mA/V}.
$$
这也等于单管偏置在 $I_{\text{TAIL}}/2$ 时的跨导。对称的小差模激励使两个栅压的变化等幅反向，因此公共源极电压没有一阶变化。两支路的电流变化方向相反，相减时幅值相加。

将 $k=rI_{\text{TAIL}}$ 代入 $g_{m0}$ 的表达式，得到
$$
I_{\text{TAIL}}=\frac{g_{m0}}{\sqrt r}
\approx\frac{1.0\,\mathrm{mA/V}}{\sqrt{23.66\,\mathrm{V^{-2}}}}
=205.6\,\mu\mathrm A,\qquad
k=g_{m0}\sqrt r\approx4.864\,\mathrm{mA/V^2}.
$$

### 计算每管尺寸并验算工作点

先按工艺参数将版图长度换算为有效长度，再代入 $k=k'_nW/L_{\text{eff}}$。
$$
L_{\text{eff}}=L_{\text{drwn}}-2L_d-X_d
=1\,\mu\mathrm m-2(0.09\,\mu\mathrm m)-0=0.82\,\mu\mathrm m,
$$
$$
\frac{W}{L_{\text{eff}}}
=\frac{k}{k'_n}
\approx\frac{4.864\,\mathrm{mA/V^2}}{194\,\mu\mathrm{A/V^2}}
=25.07,\qquad
W=\frac{k}{k'_n}L_{\text{eff}}
\approx25.07(0.82\,\mu\mathrm m)=20.56\,\mu\mathrm m.
$$

平衡时每管电流为 $I_{\text{TAIL}}/2\approx102.8\,\mu\mathrm A$。由平方律得 $v_1=v_2=\sqrt{I_{\text{TAIL}}/k}\approx0.206\,\mathrm V$，故单管的跨导 $kv_1$ 约为 $1.0\,\mathrm{mA/V}$。当 $|V_{id}|=\sqrt{2I_{\text{TAIL}}/k}\approx0.291\,\mathrm V$ 时，尾电流全部转到一支路。题给的 $0.2\,\mathrm V$ 落在两管导通区间内，将求得的 $u$ 代入可得 $\Delta I_d/I_{\text{TAIL}}=2\sqrt{u(1-u)}\approx0.850$。

选取约 $206\,\mu\mathrm A$ 的尾电流，两管的宽度均取约 $20.6\,\mu\mathrm m$，版图沟道长度均为 $1\,\mu\mathrm m$。
