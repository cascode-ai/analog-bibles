# 详细解答 — G079

### 模型与电路连接

小信号分析中，电源视为交流地。两漏极分别经相同的 $R=R_1=R_2=10\ \mathrm{k\Omega}$ 接交流地，两源极共接在 $r_{\text{tail}}$ 上端，尾节点电压为 $v_t$。采用饱和区小信号模型，将每个晶体管表示为 $g_m v_{gs}$ 与各自的 $r_{ok}$ 并联，两侧均有 $g_m=1\ \mathrm{mA/V}$，忽略体效应。以 $v_t$ 为两侧共用的未知量，分别求出半边电路的响应，再用尾节点的电流方程处理 $r_{o1}\ne r_{o2}$ 时两侧的耦合。

### 第 1 步　求给定尾节点电压时各半边的电流

设 $i_k$（$k=1,2$）为 $M_k$ 中由漏极流向源极的小信号电流。写出晶体管模型，并在漏极应用基尔霍夫电流定律（KCL）。

$$
i_k=g_m(v_{ik}-v_t)+\frac{v_{ok}-v_t}{r_{ok}},\qquad
\frac{v_{ok}}{R}+i_k=0.
$$

将 $v_{ok}=-Ri_k$ 代入第一个方程，把含 $i_k$ 的项移到等号左侧，得

$$
\left(1+\frac{R}{r_{ok}}\right)i_k=g_m v_{ik}-\left(g_m+\frac1{r_{ok}}\right)v_t.
$$

因此

$$
i_k=a_kv_{ik}-b_kv_t,\qquad
a_k=\frac{g_m r_{ok}}{r_{ok}+R},\qquad
b_k=\frac{1+g_m r_{ok}}{r_{ok}+R}.
$$

$a_k$ 表示 $v_t$ 固定时，栅压每变动一伏所引起的支路电流变化。栅压固定时，$v_t$ 升高既会减小 $v_{gs}$，也会通过 $r_{ok}$ 影响电流。$b_k$ 比 $a_k$ 多出的 $b_k-a_k=1/(r_{ok}+R)$，就是从源极经 $r_{ok}$ 和 $R$ 到交流地的串联通路的电导。

例如，$a_1=(1\ \mathrm{mA/V})(505\ \mathrm{k\Omega})/(515\ \mathrm{k\Omega})$。用同样的公式可得下表中的两路系数。这里 $\mathrm{mA/V}$ 和 $\mathrm{mS}$ 等价。

| 支路 | $a_k$（mS） | $b_k$（mS） |
|---|---:|---:|
| $M_1$，$r_{o1}=505\ \mathrm{k\Omega}$ | 0.980583 | 0.982524 |
| $M_2$，$r_{o2}=495\ \mathrm{k\Omega}$ | 0.980198 | 0.982178 |

定义 $S=a_1+a_2=1.960781\ \mathrm{mS}$、$B=b_1+b_2=1.964702\ \mathrm{mS}$。计算差值时先通分，再代入数值，以免两个很接近的支路系数相减时损失有效数字。记 $\Delta r_o=r_{o1}-r_{o2}=10\ \mathrm{k\Omega}$，则

$$
\begin{aligned}
\delta a&=a_1-a_2
=\frac{g_m R\,\Delta r_o}{(r_{o1}+R)(r_{o2}+R)}
\approx 3.845\times10^{-7}\ \mathrm S,\\
\delta b&=b_1-b_2
=\frac{(g_m R-1)\Delta r_o}{(r_{o1}+R)(r_{o2}+R)}
\approx 3.461\times10^{-7}\ \mathrm S.
\end{aligned}
$$

例如，$\delta a=10(10\ \mathrm{k\Omega})/[(515\ \mathrm{k\Omega})(505\ \mathrm{k\Omega})]$。计算 $\delta b$ 时，分子中的系数取 $g_mR-1=9$。

### 第 2 步　在公共尾节点联立两侧

定义 $G_t=1/r_{\text{tail}}$。由尾节点的 KCL，有 $i_1+i_2=G_tv_t$。代入两个支路方程并解出 $v_t$，得

$$
v_t=\frac{a_1v_{i1}+a_2v_{i2}}{D},\qquad D=B+G_t.
$$

$r_{\text{tail}}=1\ \mathrm{M\Omega}$ 时，$G_t=1.00\ \mathrm{\mu S}$，$D=1.965702\ \mathrm{mS}$。由两漏极电压和 $v_{oc}$、$v_{od}$ 的定义，

$$
\begin{aligned}
v_{oc}&=-\frac R2(i_1+i_2)=-\frac{RG_t}{2}v_t,\\
v_{od}&=-R(i_1-i_2)=-R\bigl(a_1v_{i1}-a_2v_{i2}-\delta b\,v_t\bigr).
\end{aligned}
$$

两侧负载电阻相同，所以第一式把平均输出电压直接与尾电流的变化联系起来。

### 第 3 步　施加纯差模输入

令 $v_{i1}=v_{id}/2$、$v_{i2}=-v_{id}/2$，此时 $v_{ic}=0$。由第 2 步得

$$
\frac{v_t}{v_{id}}=\frac{\delta a}{2D}
=\frac{3.845\times10^{-7}\ \mathrm S}{2(1.965702\ \mathrm{mS})}
\approx9.78\times10^{-5}.
$$

把此电压比代入输出的差值和平均值得

$$
\begin{aligned}
A_{dm}&=-R\left(\frac S2-\delta b\,\frac{\delta a}{2D}\right)
\approx-9.804\ \mathrm{V/V},\\
A_{dm-cm}&=-\frac{RG_t}{2}\frac{\delta a}{2D}
=-\frac{10\ \mathrm{k\Omega}}{2(1\ \mathrm{M\Omega})}(9.78\times10^{-5})
\approx-4.89\times10^{-7}\ \mathrm{V/V}.
\end{aligned}
$$

$A_{dm}$ 的括号内两项分别约为 $0.980390\ \mathrm{mS}$ 和 $3.38\times10^{-11}\ \mathrm S$。按所示精度求 $A_{dm}$ 时，可以忽略第二项。在对称差模半边电路中，尾节点为交流虚地，漏极等效负载为 $R_d=R\parallel\bar r_o$，其中 $\bar r_o=(r_{o1}+r_{o2})/2=500\ \mathrm{k\Omega}$。由此得 $-g_mR_d\approx-9.80\ \mathrm{V/V}$。实际电路有失配时，尾节点的微小摆动产生平均输出。

也可用半边电路求出这个平均输出。记输出电导为 $g_{ok}=1/r_{ok}$。保留 $|\Delta r_o|/\bar r_o$ 的一阶项时，两侧电导相对 $1/\bar r_o$ 的偏差分别为 $+\Delta g_o/2$ 和 $-\Delta g_o/2$，其中

$$
\Delta g_o=g_{o1}-g_{o2}=-\frac{\Delta r_o}{r_{o1}r_{o2}}
\approx-\frac{\Delta r_o}{\bar r_o^2}.
$$

分别用各侧的电导偏差乘以对称半边电路的漏源电压，便得到以漏极到源极为正方向的等效电流源。差模驱动下，对称电路两侧的漏源电压分别为 $-g_mR_d v_{id}/2$ 和 $+g_mR_d v_{id}/2$。所以两个等效电流同向且相等，每侧均为 $j_c=-\Delta g_o g_mR_d v_{id}/4$。它们激发共模响应，每个对称半边的源极因而等效接 $2r_{\text{tail}}$。

设 $\Delta i_c$ 为 $j_c$ 引起的平均支路电流变化。求这一响应时，栅极为交流地，漏极电压变化为 $-R\Delta i_c$，源极电压变化为 $2r_{\text{tail}}\Delta i_c$。将这两个电压和 $j_c$ 代入晶体管电流方程，得

$$
\begin{aligned}
H\Delta i_c&=j_c,\qquad H=1+\frac{R}{\bar r_o}+2r_{\text{tail}}\left(g_m+\frac1{\bar r_o}\right),\\
A_{dm-cm}&\approx-\frac{Rj_c}{H v_{id}}
=\frac{R\,\Delta g_o\,g_mR_d}{4H}.
\end{aligned}
$$

当 $R\ll\bar r_o$、$g_m\bar r_o\gg1$ 且 $2g_mr_{\text{tail}}\gg1$ 时，取 $R_d\approx R$、$H\approx 2g_mr_{\text{tail}}$，得到主项估计

$$
A_{dm-cm}\approx-\frac{R^2\Delta r_o}{8\bar r_o^2 r_{\text{tail}}}
\approx-5.00\times10^{-7}\ \mathrm{V/V}.
$$

### 第 4 步　施加纯共模输入

令 $v_{i1}=v_{i2}=v_{ic}$，此时 $v_{id}=0$。公共源极电压紧随栅压变化。

$$
\frac{v_t}{v_{ic}}=\frac S D
\approx\frac{1.960781\ \mathrm{mS}}{1.965702\ \mathrm{mS}}
\approx0.99750.
$$

由第 2 步的平均输出式得

$$
A_{cm}=-\frac{RG_t}{2}\frac S D
\approx-\frac{10\ \mathrm{k\Omega}}{2(1\ \mathrm{M\Omega})}(0.99750)
\approx-4.99\times10^{-3}\ \mathrm{V/V}.
$$

就平均响应而言，平均支路电流为 $G_tv_t/2$，所以尾节点电压与该平均电流之比等于 $2r_{\text{tail}}$。两侧完全相同时，这就是源极串联 $2r_{\text{tail}}$ 的常用共模半边电路。若求近似的平均增益时取 $r_o\to\infty$，则 $a_k=b_k=g_m$，增益化为 $-g_mR/(1+2g_mr_{\text{tail}})\approx-5.00\times10^{-3}\ \mathrm{V/V}$。求两路电流之差时，保留各自的 $r_{ok}$ 和共用的 $v_t$。

为了看出电流差由哪一部分主导，利用第 1 步中 $a_k$ 与 $b_k$ 的关系改写支路电流。

$$
i_k=-\frac{v_{ic}}{r_{ok}+R}+b_k(v_{ic}-v_t).
$$

第一项是栅极和源极都变化 $v_{ic}$ 时的支路响应，此时只有经 $r_{ok}$ 和 $R$ 的通路贡献电流。第二项计入实际源极摆动与 $v_{ic}$ 之间的微小差值。两路支路方程相减，得

$$
\begin{aligned}
\frac{i_1-i_2}{v_{ic}}
&=\left(\frac1{r_{o2}+R}-\frac1{r_{o1}+R}\right)
+\delta b\left(1-\frac S D\right)\\
&\approx3.845\times10^{-8}\ \mathrm S+
(3.461\times10^{-7}\ \mathrm S)(0.00250)
\approx3.932\times10^{-8}\ \mathrm S.
\end{aligned}
$$

第一项占主导，且因 $r_{o1}>r_{o2}$ 而为正。因此

$$
A_{cm-dm}=-R\frac{i_1-i_2}{v_{ic}}
\approx-(10\ \mathrm{k\Omega})(3.932\times10^{-8}\ \mathrm S)
\approx-3.93\times10^{-4}\ \mathrm{V/V}.
$$

用第 3 步的电导微扰也可通过半边电路复核。设 $v_{ds}^{(0)}$ 为对称电路中两管相同的漏源电压摆动。沿用支路电流方程，将栅压设为 $v_{ic}$、附加电流源设为零，得共模半边的支路电流为 $g_m v_{ic}/H$，所以 $v_{ds}^{(0)}/v_{ic}=-(R+2r_{\text{tail}})g_m/H$。两侧的失配等效电流分别为 $+\Delta g_o v_{ds}^{(0)}/2$ 和 $-\Delta g_o v_{ds}^{(0)}/2$。它们激发差模响应，尾节点为交流虚地，漏极等效负载为 $R_d$。输出电压之差等于两侧注入电流之差乘以 $-R_d$。取 $H\approx 2g_mr_{\text{tail}}$、$R\ll2r_{\text{tail}}$ 和 $R_d\approx R$，得

$$
A_{cm-dm}\approx-R_d\,\Delta g_o\,\frac{v_{ds}^{(0)}}{v_{ic}}
\approx R\,\Delta g_o
\approx-\frac{R\Delta r_o}{\bar r_o^2}
\approx-4.00\times10^{-4}\ \mathrm{V/V}.
$$

### 第 5 步　取理想尾电流源极限

当 $r_{\text{tail}}\to\infty$ 时，$G_t\to0$，$D\to B$。在此极限下，两类输入均有 $i_1+i_2=0$。由于负载匹配，$v_{oc}=0$，因此 $A_{cm}$ 和 $A_{dm-cm}$ 都趋于零。

差模输入下的尾节点电压比趋于 $\delta a/(2B)$，仍约为 $9.8\times10^{-5}$。由第 3 步的公式得

$$
A_{dm}\ \longrightarrow\ -R\left(\frac{S}{2}-\frac{\delta b\,\delta a}{2B}\right)
\approx-9.804\ \mathrm{V/V}.
$$

共模输入下，$v_t/v_{ic}\to S/B\approx0.9980$。用第 2 步的 $v_{od}$ 表达式，并展开 $\delta a B-\delta b S=2(a_1b_2-a_2b_1)$。代入支路系数得

$$
\begin{aligned}
A_{cm-dm}&\ \longrightarrow\
-R\left(\delta a-\delta b\,\frac S B\right)
=-\frac{2R(a_1b_2-a_2b_1)}B\\
&=-\frac{2g_mR\Delta r_o}
{(1+g_m r_{o1})(r_{o2}+R)+(1+g_m r_{o2})(r_{o1}+R)}.
\end{aligned}
$$

最后一步用到 $a_1b_2-a_2b_1=g_m\Delta r_o/[(r_{o1}+R)(r_{o2}+R)]$。将题给数值代入精确式，得

$$
-\frac{2(1\ \mathrm{mA/V})(10\ \mathrm{k\Omega})(10\ \mathrm{k\Omega})}
{506(505\ \mathrm{k\Omega})+496(515\ \mathrm{k\Omega})}
\approx-3.91\times10^{-4}\ \mathrm{V/V}.
$$

在分母中用 $\bar r_o$ 代替 $r_{o1}$ 和 $r_{o2}$，得到小失配近似 $-R\Delta r_o/[(\bar r_o+R)(\bar r_o+1/g_m)]$。由于 $R$ 和 $1/g_m$ 都远小于 $\bar r_o$，可进一步估为 $-R\Delta r_o/\bar r_o^2$。从电路上看，共模输入仍会移动公共源极并改变两管的漏源电压。理想尾电流源固定了两路电流之和，而不相等的 $r_o$ 仍会使两路电流产生方向相反的变化。
