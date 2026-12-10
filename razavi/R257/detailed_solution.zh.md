# 详细解答 - R257

### 1. 建模假设与正反馈环路增益

取匹配器件对：$M_1,M_2$ 为相同的 NMOS，源极与衬底接地（$V_{SB}=0$，$V_{THn}=0.7\ \mathrm{V}$，$\beta_n=\mu_nC_{ox}(W/L)_n$）；$M_3,M_4$ 为相同的 PMOS，源极与衬底接教材默认电源 $V_{DD}=3\ \mathrm{V}$（$V_{BS}=0$，$|V_{THp}|=0.8\ \mathrm{V}$，$\beta_p=\mu_pC_{ox}(W/L)_p$）。在电源轨允许范围（$V_X\le V_{DD}$）内扫描 $I_{REF}\ge0$。

各电流取正幅值。X 与 Y 点的 KCL 给出
$$
I_{D2}=I_{REF}+|I_{D4}|,\qquad I_{D1}=|I_{D3}|.
$$
令 $d=V_X-V_Y$。二极管连接的 $M_2,M_3$ 导通时恒饱和；两只镜像输出管 $M_1$ 和 $M_4$（$V_{SG4}=V_{DD}-V_Y$、$V_{SD4}=V_{DD}-V_X$）的线性区判据为
$$
\begin{aligned}
M_1\ \text{进入线性区} &\iff V_Y < V_X-V_{THn} \iff d > 0.7\ \mathrm{V},\\
M_4\ \text{进入线性区} &\iff V_{SD4} < V_{SG4}-|V_{THp}| \iff d > 0.8\ \mathrm{V}.
\end{aligned}
$$
因 $V_{THn}<|V_{THp}|$，随 $d$ 增大，$M_1$ 总先于 $M_4$ 进入线性区。

若尺寸比决定的环路增益 $k=[(W/L)_1/(W/L)_2]\cdot[(W/L)_4/(W/L)_3]\ne1$，即使在 $\lambda=0$ 下低电流机理也会变化：$k<1$ 时从 $I_{REF}=0$ 起在全饱和区线性放大 $I_{D2}=I_{REF}/(1-k)$ 直至 $d=0.7\ \mathrm{V}$；$k>1$ 时在 $I_{REF}=0$ 即锁入线性区。本文的匹配情形 $k=1$ 恰处于两者的临界点，因此表 2.1 的沟道长度调制在低电流段起关键结构性作用。

### 2. 表 2.1 含沟道长度调制模型（$\lambda_n=0.1\ \mathrm{V}^{-1}$、$\lambda_p=0.2\ \mathrm{V}^{-1}$）

四管全饱和（$d\le0.7\ \mathrm{V}$）时，环路电流增益 $G=|I_{D4}|/I_{D2}$ 为
$$
G(V_X,V_Y)=\frac{I_{D1}}{I_{D2}}\cdot\frac{|I_{D4}|}{|I_{D3}|}
=\frac{1+\lambda_n V_Y}{1+\lambda_n V_X}\cdot\frac{1+\lambda_p(V_{DD}-V_X)}{1+\lambda_p(V_{DD}-V_Y)}.
$$
- 若 $V_Y>V_X$，则 $G>1$（无法平衡 $I_{REF}\ge0$）。
- 当 $I_{REF}=0$ 时，$G=1$ 唯一确定 $V_X=V_Y=V_0$（除平凡全截止解 $V_X\le0.7\ \mathrm{V}$、$V_Y\ge2.2\ \mathrm{V}$ 外），由 $I_{D1}=|I_{D3}|$ 定出唯一稳定的非零全饱和自偏置点：
$$
\frac{\beta_n}{2}(V_0-0.7\ \mathrm{V})^2(1+\lambda_n V_0)=\frac{\beta_p}{2}(2.2\ \mathrm{V}-V_0)^2[1+\lambda_p(3\ \mathrm{V}-V_0)].
$$
- 当 $I_{REF}>0$ 时，$I_{REF}=I_{D2}[1-G(V_X,V_Y)]>0$ 要求 $G<1$，即 $V_X>V_Y$。随 $I_{REF}$ 从零增大，四管先在全饱和区连续变化（$V_X$ 上升、$V_Y$ 下降），直至 $d=V_X-V_Y$ 增至 $0.7\ \mathrm{V}$ 时 $M_1$ 进入线性区。
- 超过 $d=0.7\ \mathrm{V}$ 后，$M_1$ 在线性区而 $M_4$ 仍饱和，直至 $d=0.8\ \mathrm{V}$ 后两管均在线性区，持续至 $V_X=V_{DD}$（$V_{SD4}=0$，此时 $I_{REF}=I_{D2}=\frac{\beta_n}{2}(2.3\ \mathrm{V})^2(1+3\lambda_n)$）。

### 3. 理想 $\lambda=0$ 极限的闭式解

令 $\lambda_n=\lambda_p=0$ 后，全饱和区恒有 $G\equiv1$，从而任意共同饱和电流均给出 $I_{REF}=I_{D2}-|I_{D4}|=0$（零电流连续简并）。因此任意 $I_{REF}>0$ 都立刻使 $M_1$ 进入线性区（$d>0.7\ \mathrm{V}$）。

由 $V_{DD}-V_Y-|V_{THp}|=2.2\ \mathrm{V}-V_Y$，$\lambda=0$ 下的四管电流为
$$
\begin{aligned}
I_{D2}&=\frac{\beta_n}{2}(V_X-0.7\,\mathrm{V})^2,\qquad
I_{D1}=\beta_n\left[(V_X-0.7\,\mathrm{V})V_Y-\frac{V_Y^2}{2}\right],\\
|I_{D3}|&=\frac{\beta_p}{2}(2.2\,\mathrm{V}-V_Y)^2,\\
|I_{D4}|&=
\begin{cases}
\frac{\beta_p}{2}(V_{SG4}-|V_{THp}|)^2,& d\le0.8\,\mathrm{V},\\
\beta_p\left[(V_{SG4}-|V_{THp}|)V_{SD4}-V_{SD4}^2/2\right],&d>0.8\,\mathrm{V}.
\end{cases}
\end{aligned}
$$
将 $I_{REF}=(I_{D2}-I_{D1})+(|I_{D3}|-|I_{D4}|)$ 配方整理，得到 $\lambda=0$ 闭式联立方程：
$$
\begin{aligned}
I_{REF}&=\tfrac12\beta_n(d-0.7\,\mathrm{V})^2+\tfrac12\beta_p\max(d-0.8\,\mathrm{V},0)^2,\\
\beta_n[(d-0.7\,\mathrm{V})V_Y+V_Y^2/2]&=\tfrac12\beta_p(2.2\,\mathrm{V}-V_Y)^2,\qquad V_X=d+V_Y.
\end{aligned}
$$
对第二式求导得
$$
\frac{dV_Y}{dd}=-\frac{\beta_n V_Y}{\beta_n(d-0.7\,\mathrm{V}+V_Y)+\beta_p(2.2\,\mathrm{V}-V_Y)}\in(-1,0),
$$
故 $V_Y$ 单调下降、$V_X=d+V_Y$ 单调上升。取 $d\to0.7\ \mathrm{V}^+$ 得零电流右极限：
$$
V_Y(0^+)=\frac{2.2\,\mathrm{V}}{1+\sqrt{\beta_n/\beta_p}},\qquad
V_X(0^+)=V_Y(0^+)+0.7\,\mathrm{V}.
$$
$M_4$ 在 $d=0.8\ \mathrm{V}$ 即 $I_{REF}=\beta_n(0.1\ \mathrm{V})^2/2$ 处进入线性区，$V_X$ 在 $I_{REF}=\beta_n(2.3\ \mathrm{V})^2/2$ 处达到 $V_{DD}=3\ \mathrm{V}$。

### 4. 数值示例与模型对比

取示例系数 $\beta_n=2.68\ \mathrm{mA/V^2}$、$\beta_p=0.768\ \mathrm{mA/V^2}$（对应 $W/L=20$ 与表 2.1 完整 Level 1 工艺参数 $\mu_nC_{ox}=134\ \mu\mathrm{A/V^2}$、$\mu_pC_{ox}=38.4\ \mu\mathrm{A/V^2}$）。

按表 2.1 模型（$\lambda_n=0.1\ \mathrm{V}^{-1}$、$\lambda_p=0.2\ \mathrm{V}^{-1}$，Level 1 连续 $(1+\lambda V_{DS})$）：
- $I_{REF}=0$ 自偏置点：$V_X=V_Y=1.2543\ \mathrm{V}$（$I_0=0.4633\ \mathrm{mA}$，四管全饱和）。
- $I_{REF}=0.100\ \mathrm{mA}$：$(V_X,V_Y)=(1.4587,0.9509)\ \mathrm{V}$，$d=0.5077\ \mathrm{V}<0.7\ \mathrm{V}$（仍四管全饱和）。
- $M_1$ 进入线性区（$d=0.7\ \mathrm{V}$）：$I_{REF}=0.1656\ \mathrm{mA}$，$(V_X,V_Y)=(1.5381,0.8381)\ \mathrm{V}$。
- $M_4$ 进入线性区（$d=0.8\ \mathrm{V}$）：$I_{REF}=0.2214\ \mathrm{mA}$，$(V_X,V_Y)=(1.5832,0.7832)\ \mathrm{V}$（若线性区不含 $(1+\lambda V_{DS})$ 因子，则移至 $0.3084\ \mathrm{mA}$）。
- 电源轨上限 $V_X=V_{DD}=3\ \mathrm{V}$：$I_{REF}=9.2152\ \mathrm{mA}$。

按理想 $\lambda=0$ 极限：
- 零电流右极限：$V_X(0^+)=1.4671\ \mathrm{V}$、$V_Y(0^+)=0.7671\ \mathrm{V}$。
- $M_4$ 进入线性区：$I_{REF}=(2.68\ \mathrm{mA/V^2})(0.1\ \mathrm{V})^2/2=0.01340\ \mathrm{mA}$，此时 $(V_X,V_Y)=(1.5060,0.7060)\ \mathrm{V}$。
- $I_{REF}=0.100\ \mathrm{mA}$（$z=d-0.8\ \mathrm{V}>0$）：$(1.724\ \mathrm{mA/V^2})z^2+(0.268\ \mathrm{mA/V})z-0.08660\ \mathrm{mA}=0$ 得 $z\simeq0.15949\ \mathrm{V}$（$d\simeq0.95949\ \mathrm{V}$），代入 Y 方程 $(0.9560\ \mathrm{mA/V^2})V_Y^2+(2.38504\ \mathrm{mA/V})V_Y-1.85856\ \mathrm{mA}=0$ 得 $(V_X,V_Y)\simeq(1.5829,0.6235)\ \mathrm{V}$（$M_1,M_4$ 均在线性区）。
- 电源轨上限 $V_X=V_{DD}=3\ \mathrm{V}$：$I_{REF}=7.0886\ \mathrm{mA}$。

两种模型的全范围与低电流区对比均绘于下图。

![按表 2.1 非零 λ 与 λ=0 极限绘制的节点电压及低电流放大图](/q/R257/solution-voltages.zh.svg)
