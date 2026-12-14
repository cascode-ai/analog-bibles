# 详细解答 - G023

### 第 1 步：推导线性区电流

采用本章的分段速度–电场模型，临界场 $\mathcal E_c$ 取题给值。因 $V_{SB}=0$，取 $V_t=V_{t0}=0.6\ \mathrm V$。定义 $V_{ov}=V_{GS}-V_t$、$K=(k'/2)(W/L)$、$V_c=\mathcal E_cL$。令 $y$ 为距源极的沟道距离，$V(y)$ 为沟道上相对于源极的电压，电场大小为 $\mathcal E=dV/dy$。设 $\mu_n$ 为电子迁移率，$C_{ox}$ 为单位面积氧化层电容，有 $k'=\mu_n C_{ox}$，漂移速度为

$$
v_d(\mathcal E)=
\begin{cases}
\mu_n\mathcal E/(1+\mathcal E/\mathcal E_c), & 0\le\mathcal E\le\mathcal E_c,\\
v_{scl}=\mu_n\mathcal E_c/2, & \mathcal E\ge\mathcal E_c.
\end{cases}
$$

两段速度在 $\mathcal E_c$ 处相等。在缓变沟道近似下，单位长度反型电荷的大小为 $Q(y)=WC_{ox}[V_{ov}-V(y)]$，且 $I_D=Q(y)v_d(y)$ 沿沟道恒定。代入低场分支，得到

$$
I_D\left(1+\frac{\mathcal E}{\mathcal E_c}\right)=k'W[V_{ov}-V(y)]\mathcal E .
$$

从源端 $(y,V)=(0,0)$ 积分到漏端 $(L,V_{DS})$，得到

$$
I_D\left(L+\frac{V_{DS}}{\mathcal E_c}\right)=k'W\int_0^{V_{DS}}(V_{ov}-V)\,dV
=k'W\left(V_{ov}V_{DS}-\frac{V_{DS}^2}{2}\right).
$$

因此，在达到临界场起点前，$I_D=K(2V_{ov}V_{DS}-V_{DS}^2)/(1+V_{DS}/V_c)$。

### 第 2 步：确定两种模型的饱和起点

电流固定时，反型电荷向漏端减小，维持同样电流所需的漂移速度随之增大。低场分支中，电场随漂移速度增大，故漏端首先达到 $\mathcal E_c$。记 $v_a=V_{DS(act)}$，在该起点漏端的局部电流为

$$
I_{D(act)}=WC_{ox}(V_{ov}-v_a)v_{scl}=KV_c(V_{ov}-v_a).
$$

将其与 $V_{DS}=v_a$ 时的积分电流相等，两边乘以 $1+v_a/V_c$ 并除以 $K$，得到 $2V_{ov}v_a-v_a^2=(V_c+v_a)(V_{ov}-v_a)$。求解并代回可得

$$
v_a=\frac{V_cV_{ov}}{V_c+V_{ov}},\qquad I_{D(act)}=\frac{KV_{ov}^2}{1+V_{ov}/V_c}.
$$

各个 $v_a$ 均在零与 $V_{ov}$ 之间。题设 $\lambda=0$，$V_{DS}\ge v_a$ 时电流保持为 $I_{D(act)}$。起点前的上升段下凹，求导可得边界左斜率为 $KV_{ov}^2/(V_c+2V_{ov})>0$。起点右侧的斜率为零，因此两段连续并形成折角。

平方律线性区电流为 $K(2V_{ov}V_{DS}-V_{DS}^2)$。其斜率 $2K(V_{ov}-V_{DS})$ 在 $V_{DS}=V_{ov}$ 处降为零，上升段与 $KV_{ov}^2$ 的水平段相切。

### 第 3 步：计算并比较两组曲线

由 $W/L=10$ 和题给的 $k'$ 得 $K=0.970\ \mathrm{mA/V^2}$。临界场电压尺度为 $V_c=(1.5\times10^6\ \mathrm{V/m})(10\times10^{-6}\ \mathrm m)=15\ \mathrm V$。当 $V_{GS}=3\ \mathrm V$ 时，$V_{ov}=2.4\ \mathrm V$，于是

$$
\begin{aligned}
v_a &= \frac{(15\ \mathrm V)(2.4\ \mathrm V)}{15\ \mathrm V+2.4\ \mathrm V}=2.069\ \mathrm V,\\
I_{D(act)} &= \frac{(0.970\ \mathrm{mA/V^2})(2.4\ \mathrm V)^2}{1+(2.4\ \mathrm V)/(15\ \mathrm V)}
=4.817\ \mathrm{mA}.
\end{aligned}
$$

同一栅压下，$V_{DS}=1.0\ \mathrm V$ 低于两个起点。平方律电流为 $K[2(2.4\ \mathrm V)(1.0\ \mathrm V)-(1.0\ \mathrm V)^2]=3.686\ \mathrm{mA}$。除以 $1+1/15$，得到计入速度饱和后的 3.456 mA。

| $V_{GS}$（V） | 平方律起点（V） | 平方律饱和电流（mA） | 计入速度饱和的起点（V） | 计入速度饱和的电流（mA） | 降幅 |
|---|---|---|---|---|---|
| 1 | 0.4 | 0.1552 | 0.3896 | 0.1512 | 2.6% |
| 2 | 1.4 | 1.901 | 1.2805 | 1.739 | 8.5% |
| 3 | 2.4 | 5.587 | 2.0690 | 4.817 | 13.8% |

![三个栅压下的漏极电流曲线。实线计入速度饱和，虚线为平方律，实心点和空心圆分别标出两种曲线的饱和起点。](/q/G023/solution-curves.zh.svg)

各条曲线均从零开始，并在 0 至 3 V 的扫描范围内进入水平段。三个过驱动电压均远小于 $V_c$，故电流降幅有限。图中标出的速度饱和起点仍对应漏端局部电场达到 $\mathcal E_c$。
