# 详细步骤 - R114

在 $M_1$ 的源极节点 $S$ 和输出端列 KCL，求出 $v_{out}/v_{in}$。再用 $-G_mR_{out}$ 独立验证，并说明 $M_2$ 的栅极接法如何影响这两个因子。

### 第 1 步 — 小信号模型（small-signal model）

把 $M_1$ 的源极（即 $R_S$ 的上端，它同时驱动 $M_2$ 的栅极）记为节点 $S$。因此 $M_2$ 并不是一个固定的电流源（current source）：它的栅极跟随 $R_S$ 上的电压变化。$V_{DD}$ 为交流地；$\gamma = 0$，因此尽管 $M_1$ 的源极不接地，也没有体效应（body effect）。以 $v_S$ 和 $v_{out}$ 为未知量：

- $M_1$：$v_{gs1} = v_{in} - v_S$；一个从 out（漏极）流向 $S$ 的受控源 $g_{m1}(v_{in} - v_S)$，以及接在 out 与 $S$ 之间的 $r_{O1}$。
- $R_S$：接在 $S$ 与地之间。
- $M_2$：$v_{gs2} = v_S$（源极接交流地）；一个从 out（漏极）流向地的受控源 $g_{m2}v_S$，以及接在 out 与地之间的 $r_{O2}$。

<!-- diagram: diagram-01.cir -->

$M_2$ 的栅极不吸取电流，因此 $M_1$ 的电流全部流过 $R_S$。

### 第 2 步 — 两个 KCL 方程

在节点 $S$（$r_{O1}$ 中的电流为 $(v_{out} - v_S)/r_{O1}$）：

$$g_{m1}(v_{in} - v_S) + \frac{v_{out} - v_S}{r_{O1}} = \frac{v_S}{R_S}. \tag{1}$$

在输出端（不接负载），经 $M_2$ 和 $M_1$ 流出的电流之和为零：

$$\left[g_{m2}v_S + \frac{v_{out}}{r_{O2}}\right] + \left[g_{m1}(v_{in} - v_S) + \frac{v_{out} - v_S}{r_{O1}}\right] = 0.$$

第二个方括号正是式 (1) 的左边，即 $v_S/R_S$：

$$g_{m2}v_S + \frac{v_{out}}{r_{O2}} + \frac{v_S}{R_S} = 0. \tag{2}$$

也就是说，$M_1$ 从输出端吸取的信号电流（即 $R_S$ 中的电流）必须由 $M_2$ 提供。

### 第 3 步 — 求解增益

由式 (2)： $v_S\,(g_{m2} + 1/R_S) = -v_{out}/r_{O2}$，又因为 $g_{m2} + 1/R_S = (1 + g_{m2}R_S)/R_S$，

$$v_S = -\frac{R_S}{r_{O2}(1 + g_{m2}R_S)}\,v_{out}. \tag{3}$$

整理式 (1)，把 $v_S$ 项移到右边：

$$
\begin{aligned}
g_{m1}v_{in} - g_{m1}v_S + \frac{v_{out}}{r_{O1}} - \frac{v_S}{r_{O1}} &= \frac{v_S}{R_S}\\
g_{m1}v_{in} + \frac{v_{out}}{r_{O1}} &= v_S\left(g_{m1} + \frac{1}{r_{O1}} + \frac{1}{R_S}\right),
\end{aligned}
$$

其中

$$g_{m1} + \frac{1}{r_{O1}} + \frac{1}{R_S} = \frac{g_{m1}r_{O1}R_S + R_S + r_{O1}}{r_{O1}R_S}.$$

代入式 (3)：

$$g_{m1}v_{in} + \frac{v_{out}}{r_{O1}} = -\frac{R_S}{r_{O2}(1 + g_{m2}R_S)}\cdot\frac{r_{O1} + R_S + g_{m1}r_{O1}R_S}{r_{O1}R_S}\,v_{out} = -\frac{r_{O1} + R_S + g_{m1}r_{O1}R_S}{r_{O1}r_{O2}(1 + g_{m2}R_S)}\,v_{out}.$$

把 $v_{out}/r_{O1}$ 移到右边，并以 $r_{O1}r_{O2}(1 + g_{m2}R_S)$ 为公分母通分：

$$g_{m1}v_{in} = -\frac{r_{O2}(1 + g_{m2}R_S) + r_{O1} + R_S + g_{m1}r_{O1}R_S}{r_{O1}r_{O2}(1 + g_{m2}R_S)}\,v_{out},$$

其中分子可整理为

$$r_{O2} + g_{m2}r_{O2}R_S + r_{O1} + R_S + g_{m1}r_{O1}R_S = r_{O1} + r_{O2} + R_S(1 + g_{m1}r_{O1} + g_{m2}r_{O2}).$$

增益：

$$A_v = \frac{v_{out}}{v_{in}} = -\frac{g_{m1}r_{O1}r_{O2}\,(1 + g_{m2}R_S)}{r_{O1} + r_{O2} + R_S\,(1 + g_{m1}r_{O1} + g_{m2}r_{O2})}.$$

该级为反相放大。

### 第 4 步 — 按 $A_v = -G_mR_{out}$ 交叉验证

短路跨导：令 $v_{out}=0$，由式 (1) 得

$$g_{m1}(v_{in} - v_S) - \frac{v_S}{r_{O1}} = \frac{v_S}{R_S}\quad\Longrightarrow\quad v_S = \frac{g_{m1}r_{O1}R_S}{r_{O1} + R_S + g_{m1}r_{O1}R_S}\,v_{in}.$$

从短路的输出端抽出的电流等于 $M_1$ 的电流（$v_S/R_S$）加上 $M_2$ 电流的减少量（$g_{m2}v_S$）：

$$|G_m| = \frac{(1 + g_{m2}R_S)\,v_S}{R_S\,v_{in}} = \frac{g_{m1}r_{O1}(1 + g_{m2}R_S)}{r_{O1} + R_S + g_{m1}r_{O1}R_S}.$$

求输出电阻时，令 $v_{in}=0$，在输出端加测试电压 $v_x$。记从输出端流入 $M_1$ 支路的电流为 $i_1$。将测试条件代入节点 $S$ 的式 (1)，得

$$i_1=\frac{v_S}{R_S}=-g_{m1}v_S+\frac{v_x-v_S}{r_{O1}}.$$

代入 $v_S=i_1R_S$，求出该支路的电阻。

$$R_1=\frac{v_x}{i_1}=r_{O1}+(1+g_{m1}r_{O1})R_S.$$

由于 $v_S=R_Sv_x/R_1$，$M_2$ 支路吸取的电流为 $g_{m2}v_S+v_x/r_{O2}$。测试电流为两条支路电流之和。

$$i_x = \frac{v_x}{R_1}(1 + g_{m2}R_S) + \frac{v_x}{r_{O2}}\quad\Longrightarrow\quad R_{out} = r_{O2}\,\Big\|\,\frac{r_{O1} + R_S + g_{m1}r_{O1}R_S}{1 + g_{m2}R_S}.$$

乘积： 写成单个分式，

$$R_{out} = \frac{r_{O2}\,(r_{O1} + R_S + g_{m1}r_{O1}R_S)}{r_{O2}(1 + g_{m2}R_S) + r_{O1} + R_S + g_{m1}r_{O1}R_S},$$

因此 $(r_{O1} + R_S + g_{m1}r_{O1}R_S)$ 在 $-|G_m|R_{out}$ 中被约去：

$$-|G_m|R_{out} = -\frac{g_{m1}r_{O1}r_{O2}(1 + g_{m2}R_S)}{r_{O1} + r_{O2} + R_S(1 + g_{m1}r_{O1} + g_{m2}r_{O2})},$$

与第 3 步的结果相同。✓

$v_{in}$ 升高时，$v_S$ 升高，$M_2$ 提供的上拉电流减小。与将 $M_2$ 栅极接交流地的同一电路相比，短路跨导增大为 $1+g_{m2}R_S$ 倍。输出扰动也会通过 $v_S$ 改变上拉电流，使 $R_{out}$ 减小。

### 第 5 步 — 极限情况

当 $R_S=0$ 时，节点 $S$ 为交流地，$g_{m2}v_S$ 项为零，负载支路保留 $r_{O2}$，因此 $A_v=-g_{m1}(r_{O1}\parallel r_{O2})$。

当 $r_{O1}+r_{O2}+R_S \ll R_S(g_{m1}r_{O1}+g_{m2}r_{O2})$ 时，分母由含跨导的项主导，因此

$$A_v \approx -\frac{g_{m1}r_{O1}r_{O2}(1+g_{m2}R_S)}{R_S(g_{m1}r_{O1}+g_{m2}r_{O2})}.$$

若同时 $g_{m2}R_S \gg 1$，则 $(1 + g_{m2}R_S)/R_S \approx g_{m2}$，且

$$A_v \approx -\frac{(g_{m1}r_{O1})(g_{m2}r_{O2})}{g_{m1}r_{O1}+g_{m2}r_{O2}}.$$

两管的本征增益相同时，此极限下的增益幅值为该本征增益的一半。

### 结果

$$A_v = \frac{v_{out}}{v_{in}} = -\frac{g_{m1}r_{O1}r_{O2}\,(1 + g_{m2}R_S)}{r_{O1} + r_{O2} + R_S\,(1 + g_{m1}r_{O1} + g_{m2}r_{O2})},$$

该级为反相放大。第 5 步给出了增益幅值与器件本征增益量级相当的条件。

若 $M_2$ 改用固定栅偏置，增益为 $A_{v,\mathrm{fixed}}=-g_{m1}r_{O1}r_{O2}/D_0$，其中 $D_0=r_{O1}+r_{O2}+(1+g_{m1}r_{O1})R_S$。实际增益幅值与此值的比为 $(1+g_{m2}R_S)/(1+g_{m2}r_{O2}R_S/D_0)$。各参数为正且 $R_S>0$ 时，因 $D_0>r_{O2}$，此比值大于 1。提高多少取决于两管的输出电阻和 $R_S$。

常见错误： 套用源极负反馈的经验公式 $A_v \approx -R_D/R_S$（并取 $R_D \to r_{O2}$ 或 $R_{out}$）。该公式假设负载固定；而这里 $M_2$ 的电流随 $v_S$ 变化，$G_m$ 和 $R_{out}$ 都因此改变。

常见错误： 把 $M_2$ 流入输出端的电流写成 $+g_{m2}v_S$。对于源极接 $V_{DD}$ 的 PMOS，抬高其栅极会使电流减小，因此 $M_2$ 加强了 $M_1$ 的作用，增益为负。


