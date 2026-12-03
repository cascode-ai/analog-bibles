# 详细步骤 - R209

**思路：** 没有对称性时，尾节点 P 不是虚地（virtual ground），因此要写出整个电路的小信号方程：每条支路一个电流、节点电压 $v_P$、理想尾电流源给出的约束，以及计入体效应（body effect）的晶体管方程。消去 $v_P$ 即得支路电流，再由两个负载电阻得到输出。

### 第 1 步 — 未知量与尾电流源约束

把 $R_{S1}$、$R_{S2}$ 与尾电流源的公共节点记为 P。未知量为 $i_1$、$i_2$（向下流过 $M_1$、$M_2$ 的小信号漏极电流）、$v_P$ 以及源极电压 $v_{S1}$、$v_{S2}$；$V_{DD}$ 为交流地。在 $\lambda = 0$ 时，每个晶体管满足 $i_D = g_mv_{gs} + g_{mb}v_{bs}$，由于衬底接地，$v_{bs} = -v_s$。

尾电流源是理想电流源，其小信号电流为零，因此由 P 点的基尔霍夫电流定律（KCL）得

$$i_1 + i_2 = 0\quad\Longrightarrow\quad i_2 = -i_1 .$$

与两个独立的共源级（common-source stage）不同，$v_P$ 可以自由变化，其变化量恰好使总电流保持不变。

### 第 2 步 — 源极电压

$i_1$ 从 $M_1$ 的源极经 $R_{S1}$ 流入 P，$i_2$ 则经 $R_{S2}$ 流入 P：

$$v_{S1} = v_P + i_1R_{S1}, \qquad v_{S2} = v_P + i_2R_{S2} = v_P - i_1R_{S2}.$$

### 第 3 步 — 计入体效应的晶体管方程

对于 $M_1$，$v_{gs1} = v_{in1} - v_{S1}$，$v_{bs1} = 0 - v_{S1}$，因此

$$
\begin{aligned}
i_1 &= g_{m1}(v_{in1} - v_{S1}) + g_{mb1}(0 - v_{S1}) = g_{m1}v_{in1} - (g_{m1} + g_{mb1})v_{S1}\\
v_{S1} &= \frac{g_{m1}v_{in1} - i_1}{g_{m1} + g_{mb1}} .
\end{aligned}
$$

对 $M_2$ 同理，利用 $i_2 = -i_1$ 得：

$$v_{S2} = \frac{g_{m2}v_{in2} - i_2}{g_{m2} + g_{mb2}} = \frac{g_{m2}v_{in2} + i_1}{g_{m2} + g_{mb2}} .$$

体效应以 $g_m + g_{mb}$ 的形式出现：源极电压升高还会降低 $v_{bs}$，使阈值电压（threshold voltage）升高，因此源极的“反抗”比仅靠 $g_m$ 时更强。

### 第 4 步 — 消去 $v_P$ 并求解 $i_1$

将第 2 步的两个方程相减，消去 $v_P$：

$$v_{S1} - v_{S2} = i_1(R_{S1} + R_{S2}).$$

把第 3 步的表达式代入左边：

$$\frac{g_{m1}v_{in1} - i_1}{g_{m1} + g_{mb1}} - \frac{g_{m2}v_{in2} + i_1}{g_{m2} + g_{mb2}} = i_1(R_{S1} + R_{S2}),$$

$$\frac{g_{m1}}{g_{m1} + g_{mb1}}v_{in1} - \frac{g_{m2}}{g_{m2} + g_{mb2}}v_{in2} = i_1\left[R_{S1} + R_{S2} + \frac{1}{g_{m1} + g_{mb1}} + \frac{1}{g_{m2} + g_{mb2}}\right],$$

因此

$$i_1 = \frac{\dfrac{g_{m1}}{g_{m1} + g_{mb1}}v_{in1} - \dfrac{g_{m2}}{g_{m2} + g_{mb2}}v_{in2}}{R_{S1} + R_{S2} + \dfrac{1}{g_{m1} + g_{mb1}} + \dfrac{1}{g_{m2} + g_{mb2}}} .$$

### 第 5 步 — 输出电压

每个漏极电流都从 $V_{DD}$ 流过其负载电阻，因此

$$v_{D1} = -R_{D1}i_1, \qquad v_{D2} = -R_{D2}i_2 = +R_{D2}i_1 ,$$

$$v_{out} = v_{D1} - v_{D2} = -(R_{D1} + R_{D2})\,i_1,$$

$$V_{out} = -(R_{D1} + R_{D2})\,\frac{\dfrac{g_{m1}}{g_{m1} + g_{mb1}}V_{in1} - \dfrac{g_{m2}}{g_{m2} + g_{mb2}}V_{in2}}{R_{S1} + R_{S2} + \dfrac{1}{g_{m1} + g_{mb1}} + \dfrac{1}{g_{m2} + g_{mb2}}} .$$

两个负载电阻都出现在结果中，是因为同一个电流 $i_1$ 从一边流出、又流入另一边。

### 第 6 步 — 分离差模和共模响应

令 $v_{in1}=v_{cm}+v_d/2$、$v_{in2}=v_{cm}-v_d/2$，将其代入第 5 步的源极和负载关系。对 $v_d$、$v_{cm}$ 分别收集系数，得到 $v_{out}=A_{DM}v_d+A_{CM-DM}v_{cm}$。

$$G_k=g_{mk}+g_{mbk},\quad \alpha_k=\frac{g_{mk}}{G_k},\quad
D=R_{S1}+R_{S2}+\frac1{G_1}+\frac1{G_2}.$$

完整电路的方程给出 $Di_1=\alpha_1v_{in1}-\alpha_2v_{in2}$，且 $v_{out}=-(R_{D1}+R_{D2})i_1$。固定输入共模时，差模增益与共模转换系数分别为

$$A_{DM}=-\frac{R_{D1}+R_{D2}}{D}\frac{\alpha_1+\alpha_2}{2},\qquad
A_{CM-DM}=-\frac{R_{D1}+R_{D2}}{D}(\alpha_1-\alpha_2).$$

若两侧均有 $g_{mbk}/g_{mk}=\eta$，则共模转换项消失，得到

$$A_{DM}=-\frac{R_{D1}+R_{D2}}{(1+\eta)(R_{S1}+R_{S2})+1/g_{m1}+1/g_{m2}}.$$

当两侧 $\alpha_k$ 不等时，混合激励下的比值 $v_{out}/v_d$ 还取决于 $v_{cm}/v_d$。例如取 $g_{m1}=1$ mS、$g_{m2}=2$ mS、$R_{S1}=1$ kΩ、$R_{S2}=2$ kΩ、$R_{D1}+R_{D2}=30$ kΩ。若两侧比例均为 0.2，则分母为 $1.2(3\ \mathrm{k}\Omega)+1\ \mathrm{k}\Omega+0.5\ \mathrm{k}\Omega=5.1$ kΩ，故差模增益约为 −5.88 V/V。
