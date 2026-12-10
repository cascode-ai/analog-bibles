# 详细步骤 - R233

**思路：** 先由 $M_1$ 和二极管连接的 $M_2$ 求基准电流及 PMOS 过驱动电压，再用 $M_3$ 和 $R_L$ 的交点求输出。下文先以忽略沟道长度调制（$\lambda=0$）的一阶平方律给出闭式解，再定量分析表 2.1 沟道长度调制（$\lambda_n=0.1\ \mathrm{V}^{-1}$、$\lambda_p=0.2\ \mathrm{V}^{-1}$）在双饱和区引入的显著正斜率。

### 1. 建模假设、截止区与基准支路（$\lambda=0$ 基线）

假设 $V_{in}$ 为高于 NMOS 阈值的恒定直流偏置，$V_{in}>V_{THN}=0.7\ \mathrm{V}$，从而 $a=V_{in}-V_{THN}>0$（若 $V_{in}\le V_{THN}$，则 $M_1$ 截止，$V_{out}\equiv0$）。采用标准 CMOS 衬底接法——NMOS 源极与衬底接地（$V_{SB1}=0$，$V_{THN}=0.7\ \mathrm{V}$），PMOS 源极与衬底接 $V_{DD}$（$V_{BS2}=V_{BS3}=0$，$|V_{THP}|=0.8\ \mathrm{V}$）——故无体效应。令 $v=V_{DS1}$、$u=V_{SG2}-|V_{THP}|$、$I=I_{D1}=|I_{D2}|$、$\beta_1=\mu_n C_{ox}(W/L)_1$、$\beta_{2,3}=\mu_p C_{ox}(W/L)_{2,3}$。

当 $0\le V_{DD}\le |V_{THP}|=0.8\ \mathrm{V}$ 时，导通的 $M_1$ 使其漏极处于地电位且无电流。两只 PMOS 的 $V_{SG}=V_{DD}\le|V_{THP}|$，均保持截止，$R_L$ 将输出置于零电位。

刚超过 $0.8\ \mathrm{V}$ 时，$M_1$ 的 $v<a$（线性区），而二极管连接的 $M_2$ 导通即饱和。在 $\lambda=0$ 基线下，
$$
I=\beta_1(av-v^2/2)=\frac{\beta_2}{2}u^2,\qquad
V_{DD}=|V_{THP}|+v+u .
$$

令 $v$ 从 $0$ 到 $a$ 即可参数化该上升段。由 $g_{m2}=\beta_2u$ 与 $g_{ds1}=\beta_1(a-v)$ 得 $dI/dV_{DD}=(1/g_{m2}+1/g_{ds1})^{-1}$：在导通起点 $u=0$ 和饱和边界 $v=a$ 处斜率均为零。刚导通时 $v$ 是 $u$ 的二阶小量，故 $I\approx\beta_2(V_{DD}-|V_{THP}|)^2/2$。

在 $v=a$ 时 $M_1$ 进入饱和，$\lambda=0$ 下的基准电流恒定：
$$
I_{\rm sat}=\frac{\beta_1a^2}{2},\quad
u_s=\sqrt{\frac{2I_{\rm sat}}{\beta_2}},\quad
V_{DD,1}=|V_{THP}|+a+u_s .
$$
当 $V_{DD}\ge V_{DD,1}$ 且 $\lambda=0$ 时，有 $u=u_s$、$v=V_{DD}-|V_{THP}|-u_s$。

### 2. 输出支路、$M_3$ 饱和余量与 $\lambda=0$ 平台

$M_3$ 的过驱动电压同样为 $u$。令 $w=V_{SD3}=V_{DD}-V_{out}$，$\lambda=0$ 下的输出节点方程为
$$
\frac{V_{out}}{R_L}
=\begin{cases}
\beta_3u^2/2,& w\ge u,\\
\beta_3(uw-w^2/2),& 0\le w<u,
\end{cases}\qquad w=V_{DD}-V_{out}.
$$

先试取饱和解 $V_{out}=R_L(\beta_3/\beta_2)I$ 并核对 $V_{DD}-V_{out}\ge u$。若不成立，则解线性区二次方程，取 $0\le w<u$ 内的较小根：
$$
B=1+R_L\beta_3 u,\qquad
w=\frac{2V_{DD}}{B+\sqrt{B^2-2R_L\beta_3 V_{DD}}},\qquad
V_{out}=V_{DD}-w .
$$

两个工作区的电流式在 $w=u$ 重合，切换条件为 $R_L(\beta_3/\beta_2)I=|V_{THP}|+v$。$M_3$ 在线性区时，即使 $M_1$ 已饱和固定了 $u$，输出仍随电源升高。在 $\lambda=0$ 下，只有 $M_1$ 与 $M_3$ 均饱和后输出才进入平台：
$$
V_{\max}=R_L\frac{\beta_3}{\beta_2}I_{\rm sat},\qquad
V_{DD,\rm flat}=\max\{V_{DD,1},\,V_{\max}+u_s\}.
$$
若 $V_{DD,\rm flat}>3\ \mathrm{V}$，则 $0\text{–}3\ \mathrm{V}$ 扫描内未达平台。

### 3. 沟道长度调制的影响（表 2.1 $\lambda\ne0$）

计入表 2.1 Level 1 SPICE 参数（$\lambda_n=0.1\ \mathrm{V}^{-1}$、$\lambda_p=0.2\ \mathrm{V}^{-1}$）后，各管电流均乘以 $(1+\lambda V_{DS})$（PMOS 为 $(1+\lambda_p V_{SD})$）。在双饱和区（$V_{DD}>V_{DD,\rm flat}$）有
$$
I=\frac{\beta_1}{2}a^2(1+\lambda_n v)=\frac{\beta_2}{2}u^2[1+\lambda_p(|V_{THP}|+u)],\qquad
\frac{V_{out}}{R_L}=\frac{\beta_3}{\beta_2}I\frac{1+\lambda_p(V_{DD}-V_{out})}{1+\lambda_p(|V_{THP}|+u)}.
$$
由于 $v=V_{DD}-|V_{THP}|-u$ 与 $V_{SD3}=V_{DD}-V_{out}$ 均随 $V_{DD}$ 增大，而 $u$ 变化很小，基准电流 $I$ 与 PMOS 镜像因子同时随 $V_{DD}$ 增大，因此双饱和区 $V_{out}$ 并不平坦，而是呈现明显的正斜率上升。

### 4. 核算示例并画图

示例取 $V_{in}=1.0\ \mathrm{V}$、$(W/L)_1=10$、$(W/L)_2=(W/L)_3=20$，并取表 2.1 完整 Level 1 工艺参数对应的 $\mu_nC_{ox}=134\ \mu\mathrm{A/V^2}$ 与 $\mu_pC_{ox}=38.4\ \mu\mathrm{A/V^2}$。于是 $a=0.300\ \mathrm{V}$、$\beta_1=1.340\ \mathrm{mA/V^2}$、$\beta_2=\beta_3=0.768\ \mathrm{mA/V^2}$。

在 $\lambda=0$ 下：$I_{\rm sat}=60.30\ \mu\mathrm{A}$、$u_s=0.39627\ \mathrm{V}$、$V_{DD,1}=1.49627\ \mathrm{V}$。
- $R_L=10\ \mathrm{k}\Omega$ 时，$V_{out}\le0.6030\ \mathrm{V}<|V_{THP}|$，导通期间 $M_3$ 始终饱和，$\lambda=0$ 平台始于 $1.49627\ \mathrm{V}$。
- $R_L=30\ \mathrm{k}\Omega$ 时，$M_3$ 于 $v\approx0.08567\ \mathrm{V}$（$V_{DD}\approx1.16295\ \mathrm{V}$）进入线性区，并于 $V_{DD}=1.8090\ \mathrm{V}+0.39627\ \mathrm{V}=2.20527\ \mathrm{V}$ 恢复饱和（平台 $1.8090\ \mathrm{V}$）。在 $V_{DD}=1.800\ \mathrm{V}$ 处，$u=u_s$、$B\approx10.130$、$w\approx0.24716\ \mathrm{V}<u$，得 $V_{out}\approx1.55284\ \mathrm{V}$。

计入表 2.1 的 $\lambda_n=0.1\ \mathrm{V}^{-1}$ 与 $\lambda_p=0.2\ \mathrm{V}^{-1}$ 后，$M_1$ 略早饱和（$V_{DD,1}\approx1.462\ \mathrm{V}$），双饱和区 $V_{out}$ 显著上斜：至 $V_{DD}=3.0\ \mathrm{V}$ 时，$R_L=10\ \mathrm{k}\Omega$ 较 $\lambda=0$ 平台高约 $+37\%$，$R_L=30\ \mathrm{k}\Omega$ 高约 $+13.5\%$。下表电压单位均为 V：

| $V_{DD}$ (V) | $10\ \mathrm{k}\Omega$（$\lambda=0$） | $10\ \mathrm{k}\Omega$（表 2.1 $\lambda$） | $30\ \mathrm{k}\Omega$（$\lambda=0$） | $30\ \mathrm{k}\Omega$（表 2.1 $\lambda$） |
|---|---:|---:|---:|---:|
| 0.8000 | 0 | 0 | 0 | 0 |
| 1.0000 | 0.1119 | 0.1252 | 0.3358 | 0.3607 |
| 1.4963 | 0.6030 | 0.5965 | 1.3084 | 1.2890 |
| 1.8000 | 0.6030 | 0.6403 | 1.5528 | 1.5292 |
| 2.2053 | 0.6030 | 0.7007 | 1.8090 | 1.7598 |
| 2.4000 | 0.6030 | 0.7306 | 1.8090 | 1.8303 |
| 3.0000 | 0.6030 | 0.8259 | 1.8090 | 2.0537 |

![两种负载下的电源到输出电压转移曲线](/q/R233/solution-transfer.zh.svg)

**常见错误：** 在 $M_3$ 处于线性区时直接套用饱和镜像比例，或在计入表 2.1 的 $\lambda$ 时仍把高 $V_{DD}$ 段画成严格水平平台。务必先核对 $V_{SD3}\ge u$，并说明是否忽略 $\lambda$。
