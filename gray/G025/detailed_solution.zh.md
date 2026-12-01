# 详细解答 - G025

### 1. 沿沟道积分求电流

题设 $V_{SB}=0$，阈值电压为 $V_{t0}$。定义过驱动电压 $V_{ov}=V_{GS}-V_{t0}$ 和系数 $K=\tfrac{k'}2(W/L)$。令 $y$ 为沿沟道距源极的距离，$V(y)$ 为相对于源极的沟道电势。

在缓变沟道近似下，单位长度反型电荷的大小为 $Q(y)=WC_{ox}[V_{ov}-V(y)]$。在稳态下，$I_D=Q(y)v_d(y)$ 沿沟道保持不变。沟道电势沿 $y$ 增大时，电场大小为 $\mathcal E=dV/dy$。代入题给的漂移速度关系并整理，得到

$$
I_D\left(1+\frac{1}{\mathcal E_c}\frac{dV}{dy}\right)
  =k'W[V_{ov}-V(y)]\frac{dV}{dy}.
$$

从 $y=0$（$V=0$）积分到 $y=L$（$V=V_{DS}$），得到

$$
I_D\left(L+\frac{V_{DS}}{\mathcal E_c}\right)
  = k'W\int_0^{V_{DS}}(V_{ov}-V)\,dV
  = k'W\left(V_{ov}V_{DS}-\frac{V_{DS}^2}{2}\right).
$$

因此，计入速度饱和时的电流上升段为

$$
I_D=\frac{K(2V_{ov}V_{DS}-V_{DS}^2)}{1+V_{DS}/(\mathcal E_cL)}.
$$

$\mathcal E_cL$ 的单位是电压。$V_{DS}/(\mathcal E_cL)$ 等于沟道平均电场与临界电场之比。去掉分母中的电场修正项后，分子即为平方律上升段。

### 2. 求两种模型的饱和起点

固定 $V_{GS}$，以上升段斜率首次为零的位置作为饱和起点。将计入速度饱和的电流对 $V_{DS}$ 求导，得到

$$
\frac{dI_D}{dV_{DS}}
  =K\frac{2V_{ov}-2V_{DS}-V_{DS}^2/(\mathcal E_cL)}
             {[1+V_{DS}/(\mathcal E_cL)]^2}.
$$

分子中的因子 $2V_{ov}-2V_{DS}-V_{DS}^2/(\mathcal E_cL)$ 在 $V_{DS}=0$ 处为正，随 $V_{DS}\ge 0$ 增大而减小，到 $V_{DS}=V_{ov}$ 时为负。因此，正根满足 $0<V_{DS(act)}<V_{ov}$：

$$
V_{DS(act)}=\mathcal E_cL\left(\sqrt{1+\frac{2V_{ov}}{\mathcal E_cL}}-1\right).
$$

在根处，$2V_{ov}=2V_{DS(act)}+V_{DS(act)}^2/(\mathcal E_cL)$。将此关系代入上升段电流的分子，得到 $KV_{DS(act)}^2[1+V_{DS(act)}/(\mathcal E_cL)]$。约去分母后，得到起点电流

$$
I_{D(act)}=KV_{DS(act)}^2.
$$

在饱和起点，二次方程还给出 $V_{ov}-V_{DS(act)}=I_{D(act)}/(k'W\mathcal E_c)$。若从第 1 步的局部电流方程解出 $dV/dy$，其分母 $k'W[V_{ov}-V(y)]-I_D/\mathcal E_c$ 此时在漏端为零。因此，这一点是缓变沟道模型上升段的极限。

当 $V_{DS}\ge V_{DS(act)}$ 时，按题设 $\lambda=0$，取该电流为饱和区的恒定值。上升段与恒定段在起点处的电流相同，斜率也同为零。

平方律上升段 $K(2V_{ov}V_{DS}-V_{DS}^2)$ 的斜率为 $2K(V_{ov}-V_{DS})$，在 $V_{DS}=V_{ov}$ 处降为零，电流为 $KV_{ov}^2$。当 $V_{DS}\ge V_{ov}$ 时，取该恒定值。由于 $V_{ov}-V_{DS(act)}=V_{DS(act)}^2/(2\mathcal E_cL)$，固定 $V_{ov}$ 并增大 $\mathcal E_cL$ 时，计入速度饱和的结果趋于平方律结果。

### 3. 计算并比较曲线

先计算公共参数。

$$
\begin{aligned}
K &= \tfrac12(194\ \mathrm{\mu A/V^2})(5/0.5)
     =0.970\ \mathrm{mA/V^2},\\
\mathcal E_cL &= (1.5\times10^6\ \mathrm{V/m})(0.5\times10^{-6}\ \mathrm m)
     =0.750\ \mathrm V.
\end{aligned}
$$

当 $V_{GS}=3\ \mathrm V$ 时，$V_{ov}=3.0\ \mathrm V-0.6\ \mathrm V=2.4\ \mathrm V$。代入第 2 步的饱和起点和饱和电流公式，得到

$$
\begin{aligned}
V_{DS(act)}&=(0.750\ \mathrm V)
 \left(\sqrt{1+\frac{2(2.4\ \mathrm V)}{0.750\ \mathrm V}}-1\right)
 \approx 1.2902\ \mathrm V,\\
I_{D(act)}&\approx (0.970\ \mathrm{mA/V^2})(1.2902\ \mathrm V)^2
 \approx 1.615\ \mathrm{mA},\\
KV_{ov}^2&=(0.970\ \mathrm{mA/V^2})(2.4\ \mathrm V)^2
 \approx 5.587\ \mathrm{mA}.
\end{aligned}
$$

在同一栅压下，取 $V_{DS}=0.25\ \mathrm V$ 作为上升段的算例。它低于两个饱和起点。按平方律，电流为 $K[2(2.4\ \mathrm V)(0.25\ \mathrm V)-(0.25\ \mathrm V)^2]\approx 1.1034\ \mathrm{mA}$。将其除以 $1+(0.25\ \mathrm V)/(0.750\ \mathrm V)$，得到计入速度饱和后的电流约为 $0.8275\ \mathrm{mA}$。$V_{DS}=1.0\ \mathrm V$ 时仍低于两个起点，用同样的公式分别得到 $3.6860\ \mathrm{mA}$ 和 $1.5797\ \mathrm{mA}$。

对三个栅压均应用第 2 步的公式。饱和电流的相对降幅为 $1-I_{D(act)}/(KV_{ov}^2)$。

| $V_{GS}$（V） | $V_{ov}$，即平方律起点（V） | 平方律饱和电流（mA） | 计入速度饱和后的起点（V） | 计入速度饱和后的饱和电流（mA） | 降幅 |
|---|---|---|---|---|---|
| 1 | 0.4 | 0.1552 | 0.3282 | 0.1045 | 33% |
| 2 | 1.4 | 1.901 | 0.8817 | 0.7541 | 60% |
| 3 | 2.4 | 5.587 | 1.290 | 1.615 | 71% |

六个饱和起点均在题设的 $0$ 至 $3\ \mathrm V$ 扫描范围内。每条曲线从原点沿上升段到达图中标出的起点，之后保持水平。

![栅压为 1、2、3 V 时两种模型的漏极电流随漏源电压的变化。圆圈标出各曲线的饱和起点。](/q/G025/solution-curves.zh.svg)

将表中相邻的饱和电流相减，得到每次将 $V_{GS}$ 提高 1 V 时的电流增量。计入速度饱和时，增量约为 $0.650$ 和 $0.861\ \mathrm{mA}$，平方律下则约为 $1.75$ 和 $3.69\ \mathrm{mA}$。在大过驱动电压下，饱和起点公式的主导项为 $V_{DS(act)}\approx\sqrt{2\mathcal E_cLV_{ov}}$，故 $I_{D(act)}\approx k'W\mathcal E_cV_{ov}$。这一大过驱动极限下近似线性的关系，解释了计入速度饱和后电流增量为何更均匀。
