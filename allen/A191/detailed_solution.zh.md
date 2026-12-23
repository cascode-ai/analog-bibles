# 详细步骤 - A191

M1 与 M2 共用同一个栅源电压，在饱和区电流按 $W/L$ 成比例，由此确定宽长比设计。小信号电阻由输入端的二极管连接和输出端的 $r_{ds2}$ 决定。求大信号增益时要保留 $(1+\lambda v_{DS})$ 因子，校核两管仍工作在饱和区，并注意 M1 的漏极电压随信号变化，而 M2 的漏极电压保持固定。

### 第 1 步 — 设计 $W_2/L_2$

信号电流 $i_{in}$ 流入 M1 节点，而该节点的理想直流电流源 $I_1$ 固定，因此 $i_{D1}=I_1+i_{in}$；同样，$i_{out}$ 流入 M2 的漏极节点，故 $i_{D2}=I_2+i_{out}$，即 $i_{out}$ 是 $i_{D2}$ 相对 $I_2$ 的变化量。两管均工作在饱和区且 $v_{GS}$ 相等，忽略沟道长度调制（$\lambda$）时按平方律得：

$$
\frac{i_{D2}}{i_{D1}}=\frac{W_2/L_2}{W_1/L_1}=10
\quad\Rightarrow\quad
\frac{W_2}{L_2}=10
$$

（例如 $10\ \mu\mathrm{m}/1\ \mu\mathrm{m}$）。

### 第 2 步 — 输入电阻与输出电阻

在小信号等效电路中，理想直流电流源 $I_1$ 与 $I_2$ 视为开路。输入端看到二极管连接的 M1，其小信号输入电阻为 $R_{in}=1/(g_{m1}+g_{ds1})\approx1/g_{m1}$。在 $I_{D1}=I_1=100\ \mu\mathrm{A}$ 下，按标准平方律公式 $g_m=\sqrt{2K'_N(W/L)I_D}$ 与 $g_{ds}\approx\lambda I_D$ 得：

$$
g_{m1}=\sqrt{2(110\ \mu\mathrm{A/V^2})(1)(100\ \mu\mathrm{A})}=148.3\ \mu\mathrm{S},\qquad
R_{in}\approx\frac{1}{g_{m1}}=6.74\ \mathrm{k\Omega}
$$

（并联计入 $g_{ds1}\approx\lambda I_{D1}=4.00\ \mu\mathrm{S}$ 时为 $6.56\ \mathrm{k\Omega}$）。求输出电阻时令输入信号电流源 $i_{in}=0$（开路），此时没有小信号电流流入 M1，故 $v_{gs1}=v_{gs2}=0$、$g_{m2}v_{gs2}=0$。在 $I_{D2}=10I_1=1\ \mathrm{mA}$ 下从输出端看进 M2 的漏极得：

$$
R_{out}=r_{ds2}\approx\frac{1}{\lambda I_{D2}}=\frac{1}{(0.04\ \mathrm{V^{-1}})(1\ \mathrm{mA})}=25\ \mathrm{k\Omega}.
$$

注：若改为直接对含沟道长度调制的漏极电流方程 $i_D=\frac{K'_N W}{2L}(v_{GS}-V_T)^2(1+\lambda v_{DS})$ 在第 3 步静态工作点 $V_{GS1}=V_{DS1}=V_{DS2}=1.998\ \mathrm{V}$ 处求偏导，则有 $g_{m1}=2I_{D1}/(V_{GS1}-V_T)=154.1\ \mu\mathrm{S}$、$g_{ds1}=\lambda I_{D1}/(1+\lambda V_{DS1})=3.70\ \mu\mathrm{S}$，对应 $R_{in}=1/(g_{m1}+g_{ds1})=6.34\ \mathrm{k\Omega}$（或 $1/g_{m1}=6.49\ \mathrm{k\Omega}$）、$R_{out}=(1+\lambda V_{DS2})/(\lambda I_{D2})=27.0\ \mathrm{k\Omega}$。

### 第 3 步 — 计入沟道长度调制的静态工作点

由于 M1 为二极管连接（$V_{T}=0.7\ \mathrm{V}>0$，故只要 $V_{GS1}>V_T$ 必有 $V_{DS1}=V_{GS1}>V_{GS1}-V_T$），M1 必然工作在饱和区。取 $\beta_1/2=K'_N(W_1/L_1)/2=55\ \mu\mathrm{A/V^2}$，M1 在 $I_{D1}=100\ \mu\mathrm{A}$ 下满足：

$$
(55\ \mu\mathrm{A/V^2})(V_{GS1}-0.7)^2(1+0.04V_{GS1})=100\ \mu\mathrm{A}
\quad\Rightarrow\quad V_{GS1}=1.9976\ \mathrm{V}\approx2.00\ \mathrm{V}.
$$

输出端保持在该直流电压，因此 $V_{DS2}=V_{DS1}=1.9976\ \mathrm{V}>V_{GS2}-V_T=1.298\ \mathrm{V}$，M2 也处于饱和区，且两个 $(1+\lambda v_{DS})$ 因子相等，M2 恰好流过 $I_{D2}=10\times100\ \mu\mathrm{A}=1\ \mathrm{mA}=I_2$（$i_{out}=0$）。

### 第 4 步 — $i_{in}=50\ \mu\mathrm{A}$ 时的实际增益

当 $i_{in}=+50\ \mu\mathrm{A}$ 时，M1 流过 $i_{D1}=150\ \mu\mathrm{A}$。其二极管电压及自身的 $(1+\lambda V_{DS1})$ 因子随之增大；解同一饱和方程得：

$$
(55\ \mu\mathrm{A/V^2})(V_{GS1}-0.7)^2(1+0.04V_{GS1})=150\ \mu\mathrm{A}
\quad\Rightarrow\quad V_{GS1}=V_{DS1}=2.2809\ \mathrm{V}\approx2.28\ \mathrm{V}.
$$

校核 M2 在固定漏压 $V_{DS2}=1.9976\ \mathrm{V}$ 下仍工作在饱和区：

$$
V_{GS2}-V_T=2.2809\ \mathrm{V}-0.7\ \mathrm{V}=1.581\ \mathrm{V}<V_{DS2}=1.998\ \mathrm{V},
$$

故 M2 仍有 $0.42\ \mathrm{V}$ 的饱和裕量。由于两管共用同一 $v_{GS}$，M2 的漏极电流可直接代入未舍入中间值计算，也可等价地由 $(1+\lambda v_{DS})$ 比值求出：

$$
i_{D2}=10(55\ \mu\mathrm{A/V^2})(2.2809-0.7)^2\left[1+0.04(1.9976)\right]
=10\,i_{D1}\frac{1+\lambda V_{DS2}}{1+\lambda V_{DS1}}=1.4844\ \mathrm{mA}.
$$

于是实际电流增益为：

$$
A_i=\frac{i_{out}}{i_{in}}=\frac{\Delta i_{D2}}{\Delta i_{D1}}=\frac{1.4844\ \mathrm{mA}-1\ \mathrm{mA}}{50\ \mu\mathrm{A}}=\frac{484.4\ \mu\mathrm{A}}{50\ \mu\mathrm{A}}=9.69.
$$

增益低于 10，是因为 M1 电流的一部分增量被其不断增大的 $(1+\lambda V_{DS1})$ 因子吸收，而 $V_{DS2}$ 固定的 M2 没有这一部分。在 $i_{in}=0$ 附近的小信号极限下，按含沟道长度调制静态工作点偏导（$g_{m1}=154.1\ \mu\mathrm{S}$、$g_{m2}=10g_{m1}$、$g_{ds1}=3.70\ \mu\mathrm{S}$）得 $A_{i,\mathrm{ss}}=g_{m2}/(g_{m1}+g_{ds1})=9.77$（若用第 2 步的近似参数则为 $9.74$）。对 $i_{in}=-50\ \mu\mathrm{A}$（$i_{D1}=50\ \mu\mathrm{A}$、$V_{GS1}=1.6239\ \mathrm{V}$、$i_{D2}=0.5070\ \mathrm{mA}$），大信号增益为 $9.86$。不计沟道长度调制时增益恰好为 10。因此 $i_{in}=50\ \mu\mathrm{A}$ 时的实际增益约为 9.7。
