# 详细解答 - G026

### 第 1 步：确定共同的偏置和器件参数

因 $V_{SB}=0$，取 $V_t=V_{t0}=0.60\ \mathrm V$。定义 $V_{ov}=V_{GS}-V_t$、$K=(k'/2)(W/L)$、$V_c=\mathcal E_cL$，由题给参数得

$$
K=\tfrac12(194\ \mu\mathrm{A/V^2})(2/0.5)=388\ \mu\mathrm{A/V^2},\qquad
V_c=(1.5\times10^6\ \mathrm{V/m})(0.5\times10^{-6}\ \mathrm m)=0.750\ \mathrm V.
$$

$V_{GS}$ 从 0 到 0.60 V 时，两种模型均给出 $I_D=0$。下面讨论 $V_{ov}>0$ 的情形。

### 第 2 步：用分段速度模型直接计算电流

采用本章的漂移速度定律。在 $\mathcal E\le\mathcal E_c$ 时，$v_d=\mu_n\mathcal E/(1+\mathcal E/\mathcal E_c)$；电场超过临界值后，速度保持为 $v_{scl}=\mu_n\mathcal E_c/2$。其中 $\mu_n$ 为迁移率，$\mathcal E=dV/dy$ 为纵向电场大小，$V(y)$ 为相对源极的沟道电势，且 $k'=\mu_n C_{ox}$，$C_{ox}$ 为单位面积氧化层电容。在低场分支，整理 $I_D=WC_{ox}(V_{ov}-V)v_d$ 并沿沟道积分，得到

$$
I_D(L+V_{DS}/\mathcal E_c)=k'W(V_{ov}V_{DS}-V_{DS}^2/2).
$$

漏端反型电荷最小，故漏端先达到临界电场。在饱和起点 $v_a=V_{DS(act)}$，漏端局部电流为 $I_D=WC_{ox}(V_{ov}-v_a)v_{scl}=KV_c(V_{ov}-v_a)$。将其与 $v_a$ 处的积分电流相等并除以 $K$，有

$$
2V_{ov}v_a-v_a^2=(V_c+v_a)(V_{ov}-v_a)
\quad\Longrightarrow\quad
v_a=\frac{V_cV_{ov}}{V_c+V_{ov}},\qquad
I_{\rm dir}=\frac{KV_{ov}^2}{1+V_{ov}/V_c}.
$$

扫描中最大的起点出现在 $V_{ov}=2.4$ V，为 0.5714 V。由于外加 $V_{DS}=3$ V 大于该值，导通时器件始终处于饱和区。题设 $\lambda=0$，电流保持为上式给出的起点电流。

### 第 3 步：求解源极串联电阻电路

图 1.41 的 $R_{SX}$ 接在理想平方律管的内部源极与外部端子 S 之间，栅极和漏极直接接 G 和 D。流过电阻的电流为 $I_D$，故内部过驱动电压为 $w=V'_{GS}-V_t=V_{ov}-I_D R_{SX}$。该模型采用固定阈值。由 $V'_{DS}=V_{DS}-I_D R_{SX}$ 可知，导通时饱和裕量始终为 $V'_{DS}-w=V_{DS}-V_{ov}\ge0.60$ V。

饱和区的电路方程为 $I_D=K(V_{ov}-I_D R_{SX})^2$。展开并略去 $K(I_D R_{SX})^2$ 可得 $I_D\approx KV_{ov}^2/(1+2KV_{ov}R_{SX})$。将此近似式与直接计算的饱和电流式匹配，确定 $R_{SX}=1/(2KV_c)=1/(\mathcal E_c k'W)=1.718\ \mathrm{k\Omega}$。

计算实际电路时保留平方项。将 $I_{\rm fig}=Kw^2$ 代入 $V_{ov}=w+I_{\rm fig}R_{SX}$，得到

$$
V_{ov}=w+\frac{w^2}{2V_c},\qquad
w=V_c\left(\sqrt{1+2V_{ov}/V_c}-1\right)>0.
$$

### 第 4 步：比较电流并求 10% 边界

当 $V_{GS}=2.0$ V 时，$V_{ov}=1.4$ V。直接代入得 $I_{\rm dir}=(388\ \mu\mathrm{A/V^2})(1.4\ \mathrm V)^2/(1+1.4/0.750)=265.3\ \mu\mathrm A$。电路方程的根为 $w=0.8817$ V，故 $I_{\rm fig}=(388\ \mu\mathrm{A/V^2})(0.8817\ \mathrm V)^2=301.6\ \mu\mathrm A$。

| $V_{GS}$ （V） | 1.0 | 1.5 | 2.0 | 2.5 | 3.0 |
|---|---|---|---|---|---|
| 直接计算电流（µA） | 40.5 | 142.9 | 265.3 | 396.4 | 532.1 |
| 图 1.41 电流（µA） | 41.8 | 155.4 | 301.6 | 467.2 | 645.9 |
| 相对误差 | 3.2% | 8.8% | 13.7% | 17.8% | 21.4% |

当 $V_{ov}>0$ 时，令 $z=w/V_c$，则 $V_{ov}/V_c=z+z^2/2$。以 $I_{\rm dir}$ 为误差分母，代入可得

$$
\frac{I_{\rm fig}-I_{\rm dir}}{I_{\rm dir}}
=\frac{1+z+z^2/2}{(1+z/2)^2}-1
=\left(\frac{z}{z+2}\right)^2.
$$

$V_{GS}$ 增大时 $z$ 增大，相对误差也增大。误差为 10% 时，$z=2\sqrt{0.10}/(1-\sqrt{0.10})=0.9250$，故 $V_{GS}=0.60\ \mathrm V+V_c(z+z^2/2)=1.6145\ \mathrm V$。按上述精度，导通时符合误差要求的区间为 $0.60\ \mathrm V<V_{GS}\le1.6145\ \mathrm V$。在 $0\le V_{GS}\le0.60$ V 时两个模型的电流均为零，电流完全一致，此时百分误差无定义。
