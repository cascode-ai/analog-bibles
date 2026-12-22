# 详细解答 - G072

### 小信号模型

图 1 中，$R_L$ 跨接两个集电极，$R_E$ 跨接两个发射极，每个集电极分别经一个 $R_C$ 接至 $+V_{CC}$。每个发射极各通过一个理想偏置电流源 $I_{EE}$ 向 $-V_{EE}$ 提供直流通路。小信号分析时，电源端为交流地，理想电流源的电流恒定，故视为开路。

将两只匹配的 BJT 在正向有源区的静态工作点附近线性化，其中 $I_C=\alpha_0 I_{EE}$、$g_m=I_C/V_T$，且 $r_\pi=\beta_0/g_m$。按题设忽略 $r_o$、$r_\mu$ 和 $r_b$，小信号关系式为
$$
v_{be}=v_b-v_e=r_\pi i_b,\qquad
i_c=g_m v_{be}=\beta_0 i_b,\qquad
i_e=i_b+i_c=(\beta_0+1)i_b.
$$
其中 $v_b$ 和 $v_e$ 分别为基极与发射极电压，$i_b$ 和 $i_c$ 分别流入基极和集电极，$i_e$ 流出发射极。两种输入电阻均采用左管的基极电流 $i_b$。

### 差模

令 $v_{i1}=v_{id}/2$、$v_{i2}=-v_{id}/2$。电路对称且激励反对称，因此每个跨接电阻的两端电压大小相等、符号相反，各电阻的中点为交流地。左半边电路的集电极接有对地负载 $R_C\parallel(R_L/2)$，发射极经 $R_E/2$ 接地。

用发射极电阻上的压降建立输入电压和 $i_b$ 的关系，再由集电极负载求输出。正的 $i_c$ 从集电极节点流出，因此输出电压带负号。
$$
\begin{aligned}
v_{i1}&=v_{be}+v_e
=r_\pi i_b+i_e\frac{R_E}{2}
=i_b\left[r_\pi+(\beta_0+1)\frac{R_E}{2}\right],\\
v_{o1}&=-i_c\left(R_C\parallel\frac{R_L}{2}\right)
=-\beta_0 i_b\left(R_C\parallel\frac{R_L}{2}\right).
\end{aligned}
$$

右侧输出为 $-v_{o1}$，所以 $v_{od}=2v_{o1}$。$v_{od}$ 和 $v_{id}$ 都是各自半边电路电压的两倍。取两者之比并代入 $r_\pi=\beta_0/g_m$，得
$$
\begin{aligned}
A_{dm}
&=\frac{2v_{o1}}{2v_{i1}}
=-\frac{\beta_0\left(R_C\parallel\frac{R_L}{2}\right)}
{r_\pi+(\beta_0+1)\frac{R_E}{2}}\\
&=-\frac{g_m\left(R_C\parallel\frac{R_L}{2}\right)}
{1+g_m\frac{R_E}{2}\left(1+\frac{1}{\beta_0}\right)}.
\end{aligned}
$$
当 $\beta_0\gg 1$ 时，可取 $1+1/\beta_0\approx1$，得到 $A_{dm}\approx-\dfrac{R_C\parallel(R_L/2)}{1/g_m+R_E/2}$。

差模输入电阻采用完整的差模输入电压和单管的基极电流。将前面列出的基极电压 $v_{i1}$ 除以 $i_b$ 再乘以二，得
$$
R_{id}=\frac{2v_{i1}}{i_b}
=2\left[r_\pi+(\beta_0+1)\frac{R_E}{2}\right]
=2r_\pi+(\beta_0+1)R_E.
$$

### 共模

令 $v_{i1}=v_{i2}=v_{ic}$。两个集电极等电位，两个发射极也等电位，因此 $R_L$ 和 $R_E$ 中的信号电流均为零。理想电流源对小信号开路，对任意半边的发射极应用基尔霍夫电流定律，得
$$
i_e=(\beta_0+1)i_b=0
\quad\Rightarrow\quad
i_b=0,\qquad i_c=0,\qquad v_{be}=0.
$$
因此发射极电压跟随输入。两侧集电极电压均为 $-i_cR_C=0$，故输出平均值为零。非零共模输入下，基极电流为零，所以
$$
A_{cm}=\frac{v_{oc}}{v_{ic}}=0,
\qquad
R_{ic}=\infty.
$$
在这一理想模型下，共模抑制比为无穷大。
