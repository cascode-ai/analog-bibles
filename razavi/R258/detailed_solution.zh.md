# 详细解答 - R258

### 建立两个串联支路的电流方程

假设上下配对匹配（$M_1=M_2$、$M_3=M_4$）、栅极偏置 $V_b>V_{TH0}$ 固定、电源取默认 $V_{DD}=3\ \mathrm{V}$ 且 $I_{REF}\ge0$。令 $\beta_{12}$、$\beta_{34}$ 分别为下方、上方器件对的 $\mu_n C_{ox}(W/L)$。各管衬底接地，阈值电压随源极到衬底的电压变化，表 2.1 参数为 $V_{TH0}=0.7\ \mathrm{V}$、$\gamma=0.45\ \mathrm{V}^{1/2}$、$2|\phi_F|=0.9\ \mathrm{V}$：

$$V_{TH}(V_{SB})=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB}}-\sqrt{2|\phi_F|}\right).$$

作一阶草图时先忽略表 2.1 中的沟道长度调制（取 $\lambda=0$ 而非 $\lambda=0.1\ \mathrm{V}^{-1}$）。当 $V_{DS}\ge0$ 且 $\lambda=0$ 时，平方律模型为

$$
I_D=
\begin{cases}
0, & V_{GS}\le V_{TH},\\
\beta[(V_{GS}-V_{TH})V_{DS}-V_{DS}^2/2], & 0\le V_{DS}<V_{GS}-V_{TH},\\
\tfrac{\beta}{2}(V_{GS}-V_{TH})^2, & V_{DS}\ge V_{GS}-V_{TH}>0.
\end{cases}
$$

下方两管的栅极共接 X，上方两管的栅极共接 $V_b$。各管电流公式所用的电压如下。

| 器件 | $V_{GS}$ | $V_{DS}$ | $V_{SB}$ |
|---|---|---|---|
| $M_2$ | $V_X$ | $V_A$ | $0$ |
| $M_4$ | $V_b-V_A$ | $V_X-V_A$ | $V_A$ |
| $M_1$ | $V_X$ | $V_B$ | $0$ |
| $M_3$ | $V_b-V_B$ | $V_{DD}-V_B$ | $V_B$ |

由电流连续性得 $I_{REF}=I_{D,2}=I_{D,4}$ 和 $I_{out}=I_{D,1}=I_{D,3}$，其中 $I_{D,k}$ 是 $M_k$ 的漏极电流。

### 求上方两管饱和时的分段关系

电流为正时，$M_4$ 和 $M_3$ 的饱和判据分别为 $V_X\ge V_b-V_{TH}(V_A)$ 和 $V_{DD}\ge V_b-V_{TH}(V_B)$。两式均满足时，上管的电流与漏极电压无关。固定 $V_X$ 时，上管的电流随其源极电压上升而下降，下管的电流随该节点电压上升而不减，因此两支路在同一电压处达到电流平衡。由上管饱和电流公式取正过驱动，得到

$$V_A=V_B,\qquad V_A+V_{TH}(V_A)=V_b-\sqrt{2I_{REF}/\beta_{34}},\qquad I_{out}=I_{REF}.$$

$V_A+V_{TH}(V_A)$ 随 $V_A$ 增大，所以 $I_{REF}$ 增大时 $V_A$ 和 $V_B$ 均下降。在上方两管均饱和时，若计入表 2.1 中的沟道长度调制（$\lambda=0.1\ \mathrm{V}^{-1}$），因 $V_{DS3}=V_{DD}-V_B$ 与 $V_{DS4}=V_X-V_A$ 不同，会产生经共源共栅结构大幅抑制的微小二阶 $V_B-V_A$ 与电流失配（量级约 $1/(g_m r_O)$），但不改变四条曲线的定性形状与转折结构。

若 $V_A\ge\sqrt{2I_{REF}/\beta_{12}}$，下方两管处于饱和区，$V_X=V_{TH0}+\sqrt{2I_{REF}/\beta_{12}}$。若 $0<V_A<\sqrt{2I_{REF}/\beta_{12}}$，将下管的线性区方程移项：

$$
\begin{aligned}
I_{REF}&=\beta_{12}\left[(V_X-V_{TH0})V_A-\frac{V_A^2}{2}\right],\\
\frac{I_{REF}}{\beta_{12}}+\frac{V_A^2}{2}&=(V_X-V_{TH0})V_A,\\
V_X&=V_{TH0}+\frac{I_{REF}}{\beta_{12}V_A}+\frac{V_A}{2}.
\end{aligned}
$$

两段 $V_X$ 在 $V_A=\sqrt{2I_{REF}/\beta_{12}}$ 处的值与斜率相同。进入线性区后，$V_X$ 的上升变陡。该分支要有正电流，必须满足 $V_b>V_{TH0}$ 且 $V_A>0$。当 $I_{REF}$ 从下方趋近 $I_{\max}=\beta_{34}(V_b-V_{TH0})^2/2$ 时，$V_A\to0^+$，$V_X$ 发散。此模型在极限及以上无有限直流解。

### 复算作图示例并核对电压余度

取示意参数 $\beta_{12}=\beta_{34}=5.36\ \mathrm{mA/V^2}$（题面未给定，用于作图示例）及 $V_b=1.50\ \mathrm V$。$I_{REF}\to0^+$ 时，解 $V_A+V_{TH}(V_A)=V_b$ 得 $V_A=0.66412$ V。下管转换时，将 $V_A=\sqrt{2I_{REF}/\beta_{12}}$ 代入上管的饱和关系。由于两组 $\beta$ 相等，解 $2V_A+V_{TH}(V_A)=V_b$ 得 $V_A=0.36081$ V，再得 $I_{REF}=\beta_{12}V_A^2/2\approx0.34889$ mA。

在 $I_{REF}=0.600$ mA 时，先求解单调方程：

$$V_A+V_{TH}(V_A)=1.50\ \mathrm V-\sqrt{\frac{2(0.600\ \mathrm{mA})}{5.36\ \mathrm{mA/V^2}}}\approx1.02684\ \mathrm V.$$

其根在 0.26751 V 和 0.26752 V 之间。将舍入值代入左侧验算：

$$0.26752\ \mathrm V+0.70000\ \mathrm V+
(0.45\ \mathrm{V^{1/2}})\bigl(\sqrt{1.16752\ \mathrm V}-\sqrt{0.90000\ \mathrm V}\bigr)
\approx1.02685\ \mathrm V.$$

再核对下管的工作区：

$$\sqrt{\frac{2I_{REF}}{\beta_{12}}}=
\sqrt{\frac{2(0.600\ \mathrm{mA})}{5.36\ \mathrm{mA/V^2}}}\approx0.47316\ \mathrm V>0.26752\ \mathrm V=V_A.$$

因此下方两管处于线性区。代入反解式可得

$$V_X\approx0.70000\ \mathrm V+\frac{0.600\ \mathrm{mA}}{(5.36\ \mathrm{mA/V^2})(0.26752\ \mathrm V)}
+\frac{0.26752\ \mathrm V}{2}\approx1.25220\ \mathrm V.$$

为验证 $M_4$ 的工作区，先看下管饱和的分支，此时 $V_X=V_{TH0}+\sqrt{2I_{REF}/\beta_{12}}$。在线性区分支，将差值配方可得

$$V_X-V_{TH0}-\sqrt{2I_{REF}/\beta_{12}}
=\frac{(V_A-\sqrt{2I_{REF}/\beta_{12}})^2}{2V_A}\ge0.$$

由于此示例取 $\beta_{12}=\beta_{34}$，由上管关系得 $V_X-[V_b-V_{TH}(V_A)]\ge V_{TH0}-V_A>0$，其中 $V_A$ 的初值低于 0.7 V，且随电流增大而下降。输出上管也保持饱和，因为 $V_{DD}=3$ V，而 $V_B\ge0$ 时 $V_b-V_{TH}(V_B)\le0.8$ V。理想分支在 $I_{REF}\approx1.222$ mA 时达到 $V_X=3$ V，有限解的电流极限为 $I_{\max}=1.7152$ mA。由该电源供电的参考源无法维持图中 $V_X>V_{DD}$ 的延伸区间。

![包含电压余度边界的示例电流与节点电压](/q/R258/solution-sweep.zh.svg)

### 其他偏置

$V_b$ 较高时应先验证饱和不等式。若 $M_4$ 在线性区且 $V_X<V_{DD}$，则在 $V_B=V_A$ 时，输出上管供给的电流至少等于参考电流。输出支路在 $V_B\ge V_A$ 处平衡。若参考下管饱和，两支路电流仍相等；若它在线性区且 $V_B>V_A$，输出电流较大。该区间由两支路方程和具体尺寸、偏置共同决定。
