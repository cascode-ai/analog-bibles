# 详细步骤 - A237

对输出电压取样的负反馈可以把输出电阻降到远低于 $r_{ds}$。只用一个晶体管时，最有效的做法是加一只共栅器件：在其源极检测 $v_{out}$，并把电流送回第二个反相器的输入 X，使环路增益中包含第二个反相器的增益。先求未修改时的值，再求修改后电路的测试源电流。

### 第 1 步 — 未修改时的输出电阻

AB 类工作时 M3 和 M4 都处于饱和区。输入交流接地时 X 固定，故 $v_{gs3}=v_{gs4}=0$，输出端只看到两只管的输出电阻：

$$
R_{out}=r_{ds3}\parallel r_{ds4}=\frac{r_{ds}}{2}.
$$

### 第 2 步 — 加入共栅反馈管

接入 n 沟道 M5：源极接 $v_{out}$，栅极接电池 $V_B$（交流地），漏极接 X。一个从 $V_{DD}$ 流入 X 的理想电流源 $I_B$ 提供 M5 的偏置电流，电池决定直流输出电平 $V_{OUT}=V_B-V_{GS5}$。（题目仅假设所有晶体管具有相同的 $g_m$ 与 $r_{ds}$，故此处忽略体效应；这等价于将 M5 衬底接自身源极，例如采用独立 n 阱中的 PMOS。）

<!-- diagram: diagram-01.cir -->

检查环路极性，并保留跨接在节点 X 与 $v_{out}$ 之间的 M5 有限输出电阻 $r_{ds5}=r_{ds}$。M5 栅极交流接地（$v_{gs5}=-v_{out}$）、$v_{ds5}=v_X-v_{out}$，其漏极小信号电流（由 X 流入 M5 漏极）为：

$$
i_{d5}=-g_mv_{out}+\frac{v_X-v_{out}}{r_{ds}}.
$$

当输入交流接地（$v_{in}=0$）且 $I_B$ 恒定时，节点 X 的 KCL 给出：

$$
\frac{2v_X}{r_{ds}}+i_{d5}=0
\quad\Rightarrow\quad
\frac{3v_X}{r_{ds}}=\left(g_m+\frac{1}{r_{ds}}\right)v_{out}
\quad\Rightarrow\quad
v_X=\frac{g_mr_{ds}+1}{3}\,v_{out}.
$$

由于 $r_{ds5}$ 与 $r_{ds1}\parallel r_{ds2}=r_{ds}/2$ 并联加载在节点 X 上，节点 X 所见总电阻为 $r_{ds1}\parallel r_{ds2}\parallel r_{ds5}=r_{ds}/3$，而非 $r_{ds}/2$。$v_{out}$ 升高使 $v_X$ 升高，第二个反相器（两管均导通，总跨导为 $2g_m$）随后从输出端抽走 $2g_mv_X$，把输出拉回。因此反馈为负反馈。

### 第 3 步 — 有反馈时的输出电阻

在输出端加测试电压 $v_x$（$v_{out}=v_x$，输入交流接地），把它须提供的各支路电流相加：

- 流经 $r_{ds3}\parallel r_{ds4}$：$\dfrac{2v_x}{r_{ds}}$；
- 流入 M5 源极：$-i_{d5}=\dfrac{2v_X}{r_{ds}}=\dfrac{2}{3}\left(g_m+\dfrac{1}{r_{ds}}\right)v_x$（即漏极负载为 $R_D=r_{ds1}\parallel r_{ds2}=r_{ds}/2$ 时的精确共栅输入电导 $(1+g_mr_{ds5})/(r_{ds5}+R_D)$）；
- 流入第二个反相器的跨导支路：$2g_mv_X=\dfrac{2}{3}(g_m^2r_{ds}+g_m)v_x$。

三项相加得：

$$
i_x=v_x\left(\frac{2}{3}g_m^2r_{ds}+\frac{4}{3}g_m+\frac{8}{3r_{ds}}\right)
\quad\Rightarrow\quad
R_{out}=\frac{3}{2g_m^2r_{ds}+4g_m+8/r_{ds}}=\frac{3r_{ds}}{2(g_m^2r_{ds}^2+2g_mr_{ds}+4)}\approx\frac{3}{2g_m^2r_{ds}}=\frac{1.5}{g_m^2r_{ds}}
$$

（当 $g_mr_{ds}\gg 1$）。此处不能略去 $r_{ds5}$，因为漏极负载 $R_D=r_{ds}/2$ 与 $r_{ds5}=r_{ds}$ 同量级：若略去 $r_{ds5}$，会丢失系数 $1.5$，把 $R_{out}$ 低估为 $1/(g_m^2r_{ds})$。（若 M5 为衬底接地的 NMOS 并计入体效应 $g_{mbs}$，则 M5 的有效跨导变为 $g_m+g_{mbs}$，输出电阻变为 $R_{out}\approx 1.5/[g_m(g_m+g_{mbs})r_{ds}]$。）

这比 $1/g_m$ 小约 $\frac{2}{3}g_mr_{ds}$ 倍，比未修改时的 $r_{ds}/2$ 小约 $(g_mr_{ds})^2/3$ 倍。数值校核：当 $g_m=1\ \text{mS}$、$r_{ds}=100\ \text{k}\Omega$（$g_mr_{ds}=100$）时，精确公式给出 $R_{out}=14.70\ \Omega$，接近近似值 $1.5/(g_m^2r_{ds})=15.0\ \Omega$。同一反馈也作用于信号：外加 $v_{in}$ 且输出空载时，节点方程给出 $A_v = v_{out}/v_{in} = \dfrac{g_mr_{ds}(2g_mr_{ds}-1)}{g_m^2r_{ds}^2+2g_mr_{ds}+4}\approx +2$（节点 X 的电压摆幅仅为 $v_X\approx -v_{in}$，流经 $r_{ds5}$ 的电流远小于 $g_mv_{out}$，M5 仍迫使 $g_mv_{out}$ 与第一个反相器的 $2g_mv_{in}$ 平衡）。

### 第 4 步 — 其他单管方案

更简单的接法也可行，但得到的值更大：

- **源极跟随器缓冲**：M5 的栅极接第二个反相器的输出，负载为理想电流源，新的输出取自其源极。$R_{out}\approx1/(g_m+g_{mbs})\approx1/g_m$，电压增益保持不变。
- **电阻性并联反馈**：用栅极上的电池把 M5 偏置在非饱和区，作为电阻接在 $v_{out}$ 与 X 之间。反馈系数接近 1 时，$R_{out}\approx1/(2g_m)$。

第 2 步的共栅反馈给出最小的输出电阻，$R_{out}\approx 1.5/(g_m^2r_{ds})$。
