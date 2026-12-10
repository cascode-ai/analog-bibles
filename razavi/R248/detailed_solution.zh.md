# 详细步骤 - R248

### 1. 建模假设与低电源区间

取 $M_1,M_2$ 为相同的 NMOS（源极与衬底接地，$V_{SB}=0$，$t_n=V_{THN}=0.7\ \mathrm{V}$，$\beta_n=\mu_nC_{ox}(W/L)_n$），$M_3,M_4$ 为相同的 PMOS（源极与衬底接 $V_{DD}$，$V_{BS}=0$，$t_p=|V_{THP}|=0.8\ \mathrm{V}$，$\beta_p=\mu_pC_{ox}(W/L)_p$）。记 $I_{Di}$ 为 $M_i$ 的非负电流幅值。第 1–4 节先给出忽略沟道长度调制（$\lambda=0$）的闭式解，第 5 节定量给出计入表 2.1 的 $\lambda_n=0.1\ \mathrm{V}^{-1}$、$\lambda_p=0.2\ \mathrm{V}^{-1}$ 后出现的实质工作区变化。

当 $0\le V_{DD}\le t_n$ 时，$R_1$ 无电流，X 跟随电源。Y 点两侧的器件在 $0$ 至 $V_{DD}$ 间均截止，理想硬截止模型下该节点电压没有恢复电流来唯一确定，图中用阴影表示这段自由范围。

当 $t_n<V_{DD}\le t_p$ 时，电源轨以内的 PMOS 对截止。$M_1$ 栅压已超过阈值且 Y 点电流必须为零，因此 $M_1$ 处于深线性区、$V_Y=0$。二极管连接的 $M_2$ 吸取电阻电流。在 $\lambda=0$ 下，对 $(V_{DD}-V_X)/R_1=\beta_n(V_X-t_n)^2/2$ 取非负过驱动根，得

$$
V_X=t_n+\frac{\sqrt{1+2\beta_nR_1(V_{DD}-t_n)}-1}{\beta_nR_1}.
$$

### 2. $\lambda=0$ 下判断哪些器件能保持饱和

电源高于 $t_p=0.8\ \mathrm{V}$ 后，$M_1$ 和 $M_3$ 均导通。$V_X$ 上升会使 $M_1$ 拉低 $V_Y$，进而增大 $M_4$ 的源栅电压并向 X 注入更多电流，形成由 $R_1$ 启动的正反馈。

在 $\lambda=0$ 下，若四只器件全部饱和，两组单位比例电流镜和 Y 点 KCL 会给出 $I_{D2}=I_{D1}=I_{D3}=I_{D4}$，X 点 KCL 随即要求 $(V_{DD}-V_X)/R_1=0\implies V_X=V_{DD}$，导致 $V_{SD4}=0$，与 $I_{D4}>0$ 矛盾。若仅假设 $M_1$ 饱和，则 $R_1$ 的正电流要求 $I_{D4}<I_{D3}$，迫使 $M_4$ 进入线性区（$V_X-V_Y>t_p=0.8\ \mathrm{V}$），但这与 $M_1$ 饱和条件 $V_X-V_Y\le t_n=0.7\ \mathrm{V}$ 矛盾。因此在 $\lambda=0$ 下，$V_{DD}>t_p$ 时 $M_1$ 必处于线性区，二极管连接的 $M_2,M_3$ 保持饱和。

### 3. 求解 $\lambda=0$ 导通段

Y 点 KCL 平衡饱和的 $M_3$ 与线性区的 $M_1$：
$$
I_{D3}=\frac{\beta_p}{2}(V_{DD}-V_Y-t_p)^2
=I_{D1}=\beta_n\left[(V_X-t_n)V_Y-\frac{V_Y^2}{2}\right].
$$
对 $M_4$，$V_{SG4}=V_{DD}-V_Y$、$V_{SD4}=V_{DD}-V_X$，其电流为
$$
I_{D4}=
\begin{cases}
\beta_p\left[(V_{DD}-V_Y-t_p)(V_{DD}-V_X)-(V_{DD}-V_X)^2/2\right],
 & V_X-V_Y>t_p,\\[2pt]
I_{D3}, & V_X-V_Y\le t_p .
\end{cases}
$$
饱和的 $M_2$ 有 $I_{D2}=\beta_n(V_X-t_n)^2/2$。用二极管电流减去对应镜像管电流并配方，记 $[z]_+=\max(z,0)$，得
$$
\begin{aligned}
I_{D2}-I_{D1}
&=\frac{\beta_n}{2}\left[(V_X-t_n)^2-2(V_X-t_n)V_Y+V_Y^2\right]
=\frac{\beta_n}{2}(V_X-t_n-V_Y)^2,\\
I_{D3}-I_{D4}
&=\frac{\beta_p}{2}[V_X-V_Y-t_p]_+^2 .
\end{aligned}
$$
用 $I_{D3}=I_{D1}$ 代入 X 点 KCL，得到
$$
\frac{V_{DD}-V_X}{R_1}=I_{D2}-I_{D4}
=(I_{D2}-I_{D1})+(I_{D3}-I_{D4})
=\frac{\beta_n}{2}(V_X-t_n-V_Y)^2
+\frac{\beta_p}{2}[V_X-V_Y-t_p]_+^2 .
$$

令 $\delta=V_X-t_n-V_Y>0$。对给定 $V_{DD}>t_p$，Y 点方程化为
$$
\frac{\beta_p}{2}(V_{DD}-t_p-V_Y)^2
=\frac{\beta_n}{2}V_Y^2+\beta_n\delta V_Y .
$$
对每个 $\delta\ge0$，它在 $0<V_Y<V_{DD}-t_p$ 内有唯一解且 $-1<dV_Y/d\delta<0$，故 $V_X=t_n+V_Y+\delta$ 随 $\delta$ 增大。X 点方程左端减小、右端从 $\delta=0$ 时的零单调增大，故可用二分法求唯一解。

按教材默认电源 $V_{DD}=3\ \mathrm{V}$ 取 $0\text{–}3\ \mathrm{V}$ 示例范围，并取 $R_1=10\ \mathrm{k}\Omega$、$\beta_n=2.68\ \mathrm{mA/V^2}$、$\beta_p=0.768\ \mathrm{mA/V^2}$（对应 $W/L=20$ 与表 2.1 工艺参数 $\mu_nC_{ox}=134\ \mu\mathrm{A/V^2}$、$\mu_pC_{ox}=38.4\ \mu\mathrm{A/V^2}$）。在 $\lambda=0$ 下，PMOS 于 $0.8\ \mathrm{V}$ 导通，此时 $(V_X,V_Y)\approx(0.757,0)\ \mathrm{V}$；$M_4$ 在约 $0.957\ \mathrm{V}$ 进入线性区（$V_X-V_Y=t_p$）；至 $V_{DD}=3\ \mathrm{V}$ 时两节点为 $(1.607,0.603)\ \mathrm{V}$，此时 $M_1,M_4$ 均在线性区。若 $R_1$ 足够大，$M_4$ 可在图示导通段保持饱和。

### 4. 大电阻极限（$\lambda=0$）

在 $\lambda=0$ 下，固定 $V_{DD}>t_p$ 时由 X 点方程得 $\beta_n\delta^2/2\le(V_{DD}-V_X)/R_1$，故 $R_1\to\infty$ 时 $\delta\to0$。因 $t_p>t_n$，大 $R_1$ 使 $V_X-V_Y=t_n+\delta<t_p$（$M_4$ 饱和）。在 Y 点方程取 $\delta=0$ 得 $\sqrt{\beta_p}(V_{DD}-t_p-V_Y)=\sqrt{\beta_n}V_Y$，即
$$
V_Y\ \approx\ V_X-t_n\ \approx\
\frac{V_{DD}-t_p}{1+\sqrt{\beta_n/\beta_p}}.
$$
两条曲线在该极限下斜率均趋于 $1/(1+\sqrt{\beta_n/\beta_p})$。

### 5. 表 2.1 沟道长度调制的影响（$\lambda_n=0.1\ \mathrm{V}^{-1}$、$\lambda_p=0.2\ \mathrm{V}^{-1}$）

计入表 2.1 的沟道长度调制后，四管全饱和时的环路电流比为
$$
\frac{I_{D4}}{I_{D2}}=\frac{I_{D1}}{I_{D2}}\cdot\frac{I_{D4}}{I_{D3}}
=\frac{1+\lambda_n V_Y}{1+\lambda_n V_X}\cdot\frac{1+\lambda_p(V_{DD}-V_X)}{1+\lambda_p(V_{DD}-V_Y)}.
$$
只要 $V_Y<V_X$，两因子均严格小于 $1$，因而即使在四管全饱和（$V_X-t_n\le V_Y<V_X$）条件下也能满足 $I_{D4}<I_{D2}$ 并平衡 $R_1$ 的正电流。因此，$\lambda=0$ 下“不存在全饱和解”的结论在高电源电压（或较大 $R_1$）时不再成立。

对同一组示例参数（$R_1=10\ \mathrm{k}\Omega$、$\beta_n=2.68\ \mathrm{mA/V^2}$、$\beta_p=0.768\ \mathrm{mA/V^2}$）求解含 $\lambda_n=0.1\ \mathrm{V}^{-1}$、$\lambda_p=0.2\ \mathrm{V}^{-1}$ 的 Level 1 SPICE 方程：
- $M_4$ 在 $V_{DD}\approx1.019\ \mathrm{V}$ 进入线性区（$V_X\approx0.843\ \mathrm{V}$、$V_Y\approx0.043\ \mathrm{V}$）；
- $M_4$ 在 $V_{DD}\approx2.011\ \mathrm{V}$ 恢复饱和（$V_X\approx1.200\ \mathrm{V}$、$V_Y\approx0.400\ \mathrm{V}$）；
- $M_1$ 在 $V_{DD}\approx2.763\ \mathrm{V}$ 退出线性区，电路进入四管全饱和（$V_X\approx1.445\ \mathrm{V}$、$V_Y\approx0.745\ \mathrm{V}$）；
- 在 $V_{DD}=3.0\ \mathrm{V}$ 时得 $(V_X,V_Y)\approx(1.519,0.865)\ \mathrm{V}$（满足 $V_Y>V_X-0.7\ \mathrm{V}=0.819\ \mathrm{V}$），四管全部饱和（$V_Y$ 较 $\lambda=0$ 的 $0.603\ \mathrm{V}$ 偏高 $+43\%$）。

$\lambda=0$ 基线与表 2.1 非零 $\lambda$ 曲线均绘于下图。

![两节点电压的电源扫描](/q/R248/solution-voltage-sweep.zh.svg)
