# 详细解答 - G025

### 第 1 步：对低场段沿沟道积分

题给偏置对应 NMOS。因 $V_{SB}=0$，阈值取 $V_t=V_{t0}=0.6\ \mathrm V$。定义 $V_{ov}=V_{GS}-V_t$、$K=(k'/2)(W/L)$、$V_c=\mathcal E_cL$。令 $y$ 为距源极的沟道距离，$V(y)$ 为相对源极的沟道电势。在缓变沟道近似下，单位长度反型电荷的大小为 $Q(y)=WC_{ox}[V_{ov}-V(y)]$，其中 $C_{ox}$ 为单位面积氧化层电容。纵向电场大小为 $\mathcal E=dV/dy$。

采用 Gray 本章的分段漂移速度模型，设 $\mu_n$ 为迁移率且 $k'=\mu_n C_{ox}$：

$$
v_d(\mathcal E)=
\begin{cases}
\mu_n\mathcal E/(1+\mathcal E/\mathcal E_c), & 0\le\mathcal E\le\mathcal E_c,\\
v_{scl}=\mu_n\mathcal E_c/2, & \mathcal E\ge\mathcal E_c.
\end{cases}
$$

两段在 $\mathcal E_c$ 处相等。将第一段代入沿沟道恒定的电流 $I_D=Q(y)v_d(y)$，整理后从源端 $(y,V)=(0,0)$ 积分至漏端 $(L,V_{DS})$，得到

$$
I_D\left(1+\frac{\mathcal E}{\mathcal E_c}\right)
 = k'W[V_{ov}-V(y)]\mathcal E
\quad\Longrightarrow\quad
I_D\left(L+\frac{V_{DS}}{\mathcal E_c}\right)=k'W\left(V_{ov}V_{DS}-\frac{V_{DS}^2}{2}\right).
$$

因此，整个沟道处在低场段时，$I_D=K(2V_{ov}V_{DS}-V_{DS}^2)/(1+V_{DS}/V_c)$。

### 第 2 步：确定饱和起点

电流固定时，反型电荷向漏端减小。因此在低场段内，电场在漏端最大。饱和起点 $v_a=V_{DS(act)}$ 对应漏端电场达到 $\mathcal E_c$。在漏端代入饱和速度得 $I_{D(act)}=WC_{ox}(V_{ov}-v_a)v_{scl}=KV_c(V_{ov}-v_a)$。将其与 $V_{DS}=v_a$ 时的积分电流相等，两边乘以 $1+v_a/V_c$ 并除以 $K$，得到 $2V_{ov}v_a-v_a^2=(V_c+v_a)(V_{ov}-v_a)$。解出 $v_a$ 并代回，有

$$
v_a=\frac{V_{ov}V_c}{V_{ov}+V_c},\qquad
I_{D(act)}=\frac{KV_{ov}^2}{1+V_{ov}/V_c}.
$$

各栅压下的饱和起点均介于零与 $V_{ov}$ 之间。题设 $\lambda=0$，所以 $V_{DS}\ge v_a$ 后电流保持为 $I_{D(act)}$。上升段的二阶导数为 $-2K(1+2V_{ov}/V_c)/(1+V_{DS}/V_c)^3$，曲线下凹。到达 $v_a$ 前的斜率为 $KV_{ov}^2/(V_c+2V_{ov})>0$，水平段斜率为零，两段连续并形成折角。

不计速度饱和时，上升段为 $I_D=K(2V_{ov}V_{DS}-V_{DS}^2)$。在 $V_{DS}=V_{ov}$ 处，电流达到 $KV_{ov}^2$，斜率 $2K(V_{ov}-V_{DS})$ 降为零，与水平段相切。

### 第 3 步：计算各曲线

宽长比为 $W/L=10$，所以公共参数为

$$
K=\tfrac12(194\ \mu\mathrm{A/V^2})(10)=0.970\ \mathrm{mA/V^2},\qquad
V_c=(1.5\times10^6\ \mathrm{V/m})(0.5\times10^{-6}\ \mathrm m)=0.750\ \mathrm V.
$$

当 $V_{GS}=3\ \mathrm V$ 时，过驱动电压为 $2.4\ \mathrm V$。代入可得

$$
v_a = \frac{(2.4\ \mathrm V)(0.750\ \mathrm V)}{(2.4+0.750)\ \mathrm V}=0.5714\ \mathrm V,\qquad
I_{D(act)}=\frac{(0.970\ \mathrm{mA/V^2})(2.4\ \mathrm V)^2}{1+2.4/0.750}=1.3303\ \mathrm{mA}.
$$

同一栅压下，取 $V_{DS}=0.25\ \mathrm V$。此时两种模型均处于上升段，平方律电流为 $K[2(2.4\ \mathrm V)(0.25\ \mathrm V)-(0.25\ \mathrm V)^2]=1.1034\ \mathrm{mA}$。将其除以 $1+0.25/0.750$，得计入速度饱和后的电流 0.8275 mA。当 $V_{DS}=1.0\ \mathrm V$ 时，平方律曲线仍处于上升段，电流为 3.686 mA。计入速度饱和的曲线处于 1.3303 mA 的水平段。

| $V_{GS}$（V） | 平方律起点（V） | 平方律饱和电流（mA） | 计入速度饱和的起点（V） | 计入速度饱和的电流（mA） | 降幅 |
|---|---|---|---|---|---|
| 1 | 0.4 | 0.1552 | 0.2609 | 0.1012 | 34.8% |
| 2 | 1.4 | 1.901 | 0.4884 | 0.6632 | 65.1% |
| 3 | 2.4 | 5.587 | 0.5714 | 1.33 | 76.2% |

六条曲线均从原点出发，六个饱和起点均在 $0$ 至 $3\ \mathrm V$ 的扫描范围内。

![三个栅压下的漏极电流随漏源电压变化曲线。实线计入速度饱和，圆圈标出饱和起点。](/q/G025/solution-curves.zh.svg)

栅压每提高 1 V，计入速度饱和时相邻饱和电流的增量分别为 0.562 和 0.667 mA，平方律下则为 1.75 和 3.69 mA。过驱动电压很大时，$I_{D(act)}\sim KV_cV_{ov}=WC_{ox}v_{scl}V_{ov}$，因而趋于线性依赖过驱动电压。
