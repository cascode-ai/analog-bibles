# 详细步骤 - A439

在低频下，唯一的非理想因素是运放有限的直流增益。先在运放反相输入端将梯形网络化为诺顿等效（Norton equivalent），再求出由此引起的电流-电压转换相对增益误差，并要求最坏情况码字处的绝对误差不超过 $0.5\ \mathrm{LSB}$。

### 第 1 步 — 运放低频增益

当 $s\to0$ 时，

$$
A_0=A_{vd}(0)=\frac{10^6\ \mathrm{rad/s}}{100\ \mathrm{rad/s}}=10^4 .
$$

### 第 2 步 — 求和节点处梯形网络的诺顿等效

由于理想电流沉的输出电阻无穷大（无论接入梯形网络还是接地均等效为开路），从反相输入端 $v_-$ 看进梯形网络的电阻与数字码字无关。从最左端节点 $N$ 算起，节点 $N$ 接地的端接电阻 $R$ 与通向节点 $N-1$ 的横向电阻 $R$ 串联，因此从节点 $N-1$ 向左看为 $R+R=2R$，与节点 $N-1$ 接地的纵向电阻 $2R$ 并联后得 $2R\parallel2R=R$。向运放方向逐级递推，每个节点 $k\in\{1,\dots,N-1\}$ 向左（远离运放一侧）看去均为 $2R$，因此节点 1 的对地电阻为 $2R\parallel2R=R$。再加上节点 1 与 $v_-$ 之间的串联电阻 $R$，得到诺顿等效电阻：

$$
R_S=R+(2R\parallel2R)=R+R=2R .
$$

为求 $v_-=0$ 时的诺顿短路电流 $i_\Sigma$（从 $v_-$ 抽出），注意到在节点 1 处通向 $v_-=0$ 的电阻为 $R$，与向上和向左对地的等效电阻 $2R\parallel2R=R$ 相等，故 $S_1$ 从 $v_-$ 抽取电流 $I/2$；每远离运放一级，到达 $v_-$ 的分流比例减半（等价地由互易定理，在 $v_-$ 施加测试电压 $v_t$ 时每级分压减半，节点 $k$ 电压为 $v_k=2^{-k}v_t$，$k=1,\dots,N$）。叠加所有 $N$ 个开关得

$$
i_\Sigma=I\sum_{i=1}^{N} b_i 2^{-i}
$$

（从求和节点抽出），与 $R_S=2R$ 并联。

<!-- diagram: diagram-01.cir -->

等效电路为：节点 $v_-$ 上接电流源 $i_\Sigma$，把电流从该节点抽到地；$R_S=2R$ 从 $v_-$ 接地；反馈电阻 $R$ 接在 $v_-$ 与 $v_{OUT}$ 之间；运放输出 $v_{OUT}=-A_0v_-$。

### 第 3 步 — 有限 $A_0$ 引起的增益误差

在 $v_-$ 处列 KCL，并利用 $v_-=-v_{OUT}/A_0$：

$$
\frac{v_{OUT}-v_-}{R}=i_\Sigma+\frac{v_-}{2R}
\;\Longrightarrow\;
v_{OUT}\left(1+\frac{1}{A_0}+\frac{1}{2A_0}\right)=Ri_\Sigma
\;\Longrightarrow\;
v_{OUT}=\frac{Ri_\Sigma}{1+\dfrac{1}{A_0\beta}},\qquad
\beta=\frac{R_S}{R_S+R}=\frac{2}{3}.
$$

理想输出为 $v_{OUT,\mathrm{ideal}}=Ri_\Sigma$，环路增益为 $A_0\beta=10^4\times\tfrac{2}{3}=\tfrac{20000}{3}\approx6667$，因此实际输出比理想值偏低的相对误差（与码字无关）为

$$
\varepsilon=\frac{v_{OUT,\mathrm{ideal}}-v_{OUT}}{v_{OUT,\mathrm{ideal}}}=1-\frac{1}{1+\dfrac{1}{A_0\beta}}=\frac{1}{1+A_0\beta}=\frac{3}{20003}\approx1.50\times10^{-4}.
$$

### 第 4 步 — 最坏情况码字与最大 $N$

由于 $\varepsilon$ 与码字无关，绝对误差 $\varepsilon\,v_{OUT,\mathrm{ideal}}$ 在全 1（满量程）码字处最大，此时 $v_{OUT,\mathrm{ideal}}=RI(1-2^{-N})$。由 $1\ \mathrm{LSB}=RI/2^N$，最坏情况处以 LSB 计的误差为 $\varepsilon(2^N-1)$，要求误差在 $\pm0.5\ \mathrm{LSB}$ 以内，即

$$
\varepsilon\left(2^N-1\right)\le0.5
\quad\Longrightarrow\quad
2^N\le1+\frac{0.5}{\varepsilon}=1+\frac{1+A_0\beta}{2}=1+\frac{20003}{6}\approx3334.8
$$

（等价于 $2^{N+1}\le3+A_0\beta=\tfrac{20009}{3}\approx6670$）。用未舍入的 $\varepsilon=3/20003$ 计算满量程误差 $\varepsilon(2^N-1)$：

| $N$ | 满量程处误差 |
|---|---|
| 11 | $2047\times\dfrac{3}{20003}\approx0.31\ \mathrm{LSB}$（$0.307\ \mathrm{LSB}$） |
| 12 | $4095\times\dfrac{3}{20003}\approx0.61\ \mathrm{LSB}$（$0.614\ \mathrm{LSB}$） |

因此该转换器最多只能分辨 $N=11$ 位；若忽略梯形网络（$\beta=1$），环路增益会被高估 50%，从而误判为允许 $N=12$。
