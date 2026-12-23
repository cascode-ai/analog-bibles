# 详细步骤 - A155

对小信号模型的三个内部节点列 KCL：M1 的漏极（M3 的二极管节点）、输出端（M2 与 M4 的漏极）和公共源极节点。忽略电容时，这是关于 $v_{d1}$、$v_{out}$ 和 $v_s$ 的线性方程组。解出 $v_s$，再提取其主导阶形式，就能明白为什么通常被当作差模交流地的源极节点实际上会随 $v_{id}$ 产生可观的摆动。

### 第 1 步 — 器件电流

$v_{g1}=+v_{id}/2$、$v_{g2}=-v_{id}/2$ 时，M1 和 M2 的小信号漏极电流（从漏极流向源极）为

$$
i_{d1}=g_{m1}\left(\frac{v_{id}}{2}-v_s\right)+g_{ds1}(v_{d1}-v_s),\qquad
i_{d2}=g_{m2}\left(-\frac{v_{id}}{2}-v_s\right)+g_{ds2}(v_{out}-v_s).
$$

### 第 2 步 — 节点方程

二极管连接的 M3 将 D1 接到交流地（$V_{DD}$），总电导为 $g_{m3}+g_{ds3}$。流过 $1/g_{m3}$ 向上进入 D1 的电流为 $i_3=-g_{m3}v_{d1}$，M4 将其镜像为 $-g_{m4}v_{d1}$ 注入输出端并以 $g_{ds4}$ 作为并联负载；尾电阻 $r_{ds5}$ 将 S1 = S2 接到交流地：

$$
\begin{aligned}
\text{D1:}\quad & -(g_{m3}+g_{ds3})\,v_{d1}=i_{d1},\\
\text{D2 = D4:}\quad & -g_{m4}v_{d1}-g_{ds4}v_{out}=i_{d2},\\
\text{S1 = S2:}\quad & i_{d1}+i_{d2}=g_{ds5}v_s .
\end{aligned}
$$

### 第 3 步 — 精确解

代入匹配条件 $g_{m1}=g_{m2}$、$g_{ds1}=g_{ds2}$、$g_{m3}=g_{m4}$、$g_{ds3}=g_{ds4}$。由 D1 和 D2 = D4 节点方程分别整理出 $v_{d1}$ 和 $v_{out}$：

$$
(g_{m3}+g_{ds1}+g_{ds3})\,v_{d1}=-g_{m1}\frac{v_{id}}{2}+(g_{m1}+g_{ds1})\,v_s,
$$

$$
(g_{ds1}+g_{ds3})\,v_{out}=g_{m1}\frac{v_{id}}{2}+(g_{m1}+g_{ds1})\,v_s-g_{m3}\,v_{d1}.
$$

在 S1 = S2 节点将 $i_{d1}+i_{d2}=g_{ds5}v_s$ 展开，$\pm g_{m1}v_{id}/2$ 项相互抵消，得

$$
(2g_{m1}+2g_{ds1}+g_{ds5})\,v_s=g_{ds1}(v_{d1}+v_{out}).
$$

由前两式求 $v_{d1}+v_{out}$，即可消去 $v_{d1}$ 和 $v_{out}$：

$$
v_{d1}+v_{out}=\frac{g_{m1}g_{m3}\,v_{id}+2(g_{ds1}+g_{ds3})(g_{m1}+g_{ds1})\,v_s}{(g_{ds1}+g_{ds3})(g_{m3}+g_{ds1}+g_{ds3})}.
$$

将其代入源极节点方程并合并 $v_s$ 项，得到精确解：

$$
\begin{aligned}
v_s &= \frac{g_{ds1}g_{m1}g_{m3}\,v_{id}}{(g_{ds1}+g_{ds3})\left[2(g_{m1}+g_{ds1})(g_{m3}+g_{ds3})+g_{ds5}(g_{m3}+g_{ds1}+g_{ds3})\right]} \\[6pt]
&= \frac{g_{ds1}g_{m1}g_{m3}\,v_{id}}{(g_{ds1}+g_{ds3})\left[2g_{m1}g_{m3}+2g_{m1}g_{ds3}+2g_{m3}g_{ds1}+g_{m3}g_{ds5}+2g_{ds1}g_{ds3}+g_{ds1}g_{ds5}+g_{ds3}g_{ds5}\right]} .
\end{aligned}
$$

### 第 4 步 — 主导阶形式

在典型的 $g_{ds}\ll g_m$ 条件下，也可以在不假设 $v_s=0$ 的前提下直接从 KCL 得到主导阶结果。

1. 在 D1 节点，相对 $g_{m3}$ 忽略 $g_{ds1}$ 和 $g_{ds3}$，得 $-g_{m3}v_{d1}\approx g_{m1}(v_{id}/2-v_s)$，可见 $v_{d1}$ 仅为 $(g_{m1}/g_{m3})v_{id}$ 量级。
2. 将 $-g_{m4}v_{d1}=-g_{m3}v_{d1}\approx g_{m1}(v_{id}/2-v_s)$ 代入 D2 = D4 节点，两侧的 $-g_{m1}v_s$ 项相互抵消（且 $g_{ds2}v_s\ll g_{ds2}v_{out}$），因此即便 $v_s\neq 0$，输出仍具有完整的差模摆幅：

$$
v_{out}\approx\frac{g_{m1}}{g_{ds2}+g_{ds4}}\,v_{id}.
$$

3. 在源极节点方程 $(2g_{m1}+2g_{ds1}+g_{ds5})\,v_s=g_{ds1}v_{d1}+g_{ds2}v_{out}$ 中，$g_{ds1}v_{d1}$ 与 $(2g_{ds1}+g_{ds5})v_s$ 均为 $O(g_{ds})v_{id}$ 量级，远小于 $O(g_m)v_{id}$ 量级的 $2g_{m1}v_s$ 和 $g_{ds2}v_{out}$。因此主导项满足 $-2g_{m1}v_s+g_{ds2}v_{out}\approx 0$，得

$$
v_s\approx\frac{g_{ds2}}{2g_{m1}}\,v_{out}=\frac{g_{ds2}}{2(g_{ds2}+g_{ds4})}\,v_{id}=\frac{g_{ds1}}{2(g_{ds1}+g_{ds3})}\,v_{id},
$$

这正是方括号中 $2g_{m1}g_{m3}$ 项占主导时精确表达式的极限。将该结果回代到 D1 节点可知 $v_{d1}\approx -\dfrac{g_{m1}}{g_{m3}}\left(\dfrac{v_{id}}{2}-v_s\right)\approx -\dfrac{g_{ds4}}{g_{ds2}+g_{ds4}}\dfrac{g_{m1}}{2g_{m3}}\,v_{id}$（并非 $-g_{m1}v_{id}/(2g_{m3})$，因为非零 $v_s$ 明显减小了 $v_{gs1}$，但 $v_{d1}$ 仍为 $v_{id}$ 量级，远小于 $v_{out}$）。

可见 $v_s$ 与 $v_{id}$ 同相。由 $g_{ds}=\lambda I_D$ 且两支路电流相等，有 $g_{ds2}/(g_{ds2}+g_{ds4})=\lambda_N/(\lambda_N+\lambda_P)$。取典型 CMOS 参数 $\lambda_N=0.04\ \mathrm{V^{-1}}$、$\lambda_P=0.05\ \mathrm{V^{-1}}$ 时，$v_s\approx 0.22\,v_{id}$，一点也不小。（取示意参数：输入与负载各管 $I_D=25\ \mu\mathrm{A}$、尾管 $I_{D5}=50\ \mu\mathrm{A}$，对应 $g_{m1}=104.9\ \mu\mathrm{S}$、$g_{m3}=50\ \mu\mathrm{S}$、$g_{ds1}=1\ \mu\mathrm{S}$、$g_{ds3}=1.25\ \mu\mathrm{S}$、$g_{ds5}=2\ \mu\mathrm{S}$ 时，精确解给出 $v_s=0.213\,v_{id}$、$v_{d1}=-0.573\,v_{id}$、$v_{out}=46.0\,v_{id}$。）

### 第 5 步 — 源极电压不为零的原因

两个半边的漏极负载差别很大。M1 的漏极接在低阻的二极管连接管 M3 上，摆幅仅为 $v_{id}$ 量级（与 $v_{out}$ 相比极小）；而 M2 的漏极是高阻输出端，按完整的输出电压 $v_{out}$ 摆动。这一大摆幅经 $r_{ds2}$ 向公共源极节点注入电流 $g_{ds2}v_{out}$，而 M1 一侧没有与之对应的电流。因此电路对差模信号并不对称，源极节点必须移动，直到 M1 和 M2 的跨导吸收这一电流。若两个漏极负载相同（由对称性有 $v_{d1}=-v_{d2}$，或在精确式中等价于 $g_{m3}=0$），或 $r_{ds1}=r_{ds2}\to\infty$（$g_{ds1}=g_{ds2}\to 0$），这种漏极到源极的耦合不平衡就会消失，$v_s\to 0$。
