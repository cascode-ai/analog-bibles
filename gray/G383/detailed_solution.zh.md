# 详细步骤 - G383

把对称放大器拆分为差模（DM）半边电路（尾节点为交流地）和共模（CM）半边电路（每一半由两倍尾电阻构成源极负反馈）。由每个半边电路求出开路电压增益、输出电阻和短路跨导，再把端口定义方程与 T 形和 π 形网络对应。

### 第 1 步 — 小信号参数

所有晶体管工作在有源区，且 $|V_{ov}| = 0.1\ \mathrm{V}$、$I_{D1} = I_{D2} = |I_{D3}| = |I_{D4}| = 50\ \mu\mathrm{A}$、$I_{D5} = 100\ \mu\mathrm{A}$，因此

$$
g_{m1}=\frac{2I_{D1}}{|V_{ov}|}=\frac{2(50\ \mu\mathrm A)}{0.1\ \mathrm V}=1\ \mathrm{mA/V},\qquad
r_{o1}=\frac{V_{An}}{I_{D1}}=\frac{10\ \mathrm V}{50\ \mu\mathrm A}=200\ \mathrm{k\Omega},\qquad
r_{o3}=\frac{|V_{Ap}|}{|I_{D3}|}=\frac{20\ \mathrm V}{50\ \mu\mathrm A}=400\ \mathrm{k\Omega},
$$

$$
r_{o5}=\frac{V_{An}}{I_{D5}}=\frac{10\ \mathrm V}{100\ \mu\mathrm A}=100\ \mathrm{k\Omega},\qquad r_{o5h}=2r_{o5}=200\ \mathrm{k\Omega},
$$

其中 $r_{o5h}$ 是每个共模半边电路看到的尾电阻。由于 $V_{\mathrm{BIAS}}$ 和 $V_{cmc}$ 为恒定直流偏置，$M_3$、$M_4$ 与 $M_5$ 的 $v_{gs}=0$，在小信号下分别等效为接至交流地的电阻 $r_{o3}$、$r_{o4}=r_{o3}$ 与 $r_{o5}$。

### 第 2 步 — 差模参数

在差模半边电路（$v_{i1}=v_{id}/2$，$i_{o1}=i_{od}$，尾节点为交流地）中，$M_1$ 是负载为 $r_{o3}$ 的共源级：

$$
\frac{R_{od}}{2}=r_{o1}\parallel r_{o3}=\frac{200\times400}{200+400}\ \mathrm{k\Omega}=\frac{400}{3}\ \mathrm{k\Omega}\approx133\ \mathrm{k\Omega}\quad\left(R_{od}=\frac{800}{3}\ \mathrm{k\Omega}\approx267\ \mathrm{k\Omega}\right),
$$

$$
a_{dm}=-g_{m1}(r_{o1}\parallel r_{o3})=-\frac{400}{3}\approx-133.
$$

当两输出端短接至交流地（$v_{o1}=v_{o2}=0$）时，流入 $v_{o1}$ 的电流全部供给 $M_1$ 的漏极电流，故 $i_{o1}=i_{od}=g_{m1}v_{id}/2$，从而 $G_{md}=g_{m1}/2=0.5\ \mathrm{mA/V}$，且关系 $a_{dm}=-G_{md}R_{od}$ 成立（$-0.5\ \mathrm{mA/V}\times 266.7\ \mathrm{k\Omega}\approx -133$）。

### 第 3 步 — 共模参数

在共模半边电路（$v_{i1}=v_{ic}$，$i_{o1}=i_{oc}$）中，$M_1$ 的源极接退化电阻 $r_{o5h}=2r_{o5}$（忽略体效应，$g_{mb}=0$）：

$$
R_{o(\mathrm{down})}=r_{o1}(1+g_{m1}r_{o5h})+r_{o5h}=200\ \mathrm{k\Omega}(1+200)+200\ \mathrm{k\Omega}=40.4\ \mathrm{M\Omega},
$$

$$
R_{oc}=R_{o(\mathrm{down})}\parallel r_{o3}=40.4\ \mathrm{M\Omega}\parallel 400\ \mathrm{k\Omega}=\frac{20200}{51}\ \mathrm{k\Omega}\approx396\ \mathrm{k\Omega}.
$$

（若采用近似 $R_{o(\mathrm{down})}\approx g_{m1}r_{o1}r_{o5h}=40\ \mathrm{M\Omega}$，所得 $R_{oc}$ 同样约为 $396\ \mathrm{k\Omega}$。）当 $v_{o1}=v_{o2}=0$ 时，在 $M_1$ 源极列 KCL 得 $i_{o1}=i_{d1}=v_s/r_{o5h}=g_{m1}(v_{ic}-v_s)-v_s/r_{o1}$，因此

$$
G_{mc}=\frac{g_{m1}}{1+g_{m1}r_{o5h}+r_{o5h}/r_{o1}}=\frac{1\ \mathrm{mA/V}}{1+200+1}=\frac{1}{202}\ \mathrm{mA/V}\approx4.95\ \mu\mathrm A/\mathrm V\qquad\left(\approx\frac{1}{r_{o5h}}=5\ \mu\mathrm A/\mathrm V\right),
$$

$$
a_{cm}=-G_{mc}R_{oc}=-\frac{100}{51}\approx-1.96\qquad\left(\approx-\frac{R_{oc}}{r_{o5h}}\approx-1.98\text{，若取}\ G_{mc}\approx\frac{1}{r_{o5h}}\right).
$$

### 第 4 步 — T 形网络元件

在 [图 2] 中，向下流入并联支路的电流为 $i_{o1}+i_{o2}=2i_{oc}$。利用 $i_{o1}=i_{oc}+i_{od}$，可得 $v_{o1}=a_{dm}v_{id}/2+a_{cm}v_{ic}+(R_{od}/2)i_{od}+(2R_x+R_{od}/2)i_{oc}$。与定义方程对比，得到并联支路电阻 $R_x=R_{oc}/2-R_{od}/4$：

$$
R_x=\frac{R_{oc}}{2}-\frac{R_{od}}{4}\approx198.0\ \mathrm{k\Omega}-66.7\ \mathrm{k\Omega}\approx131\ \mathrm{k\Omega}.
$$

| T 形网络元件 | 数值 |
|---|---|
| 串联电阻 $R_{od}/2$ | 各 $\approx 133\ \mathrm{k\Omega}$ |
| 串联电源 $a_{dm}v_{id}/2$ | $a_{dm}\approx -133$ |
| 并联支路电阻 $R_{oc}/2-R_{od}/4$ | $\approx 131\ \mathrm{k\Omega}$ |
| 并联支路电源 $a_{cm}v_{ic}$ | $a_{cm}\approx -1.96$（若取 $G_{mc}\approx 1/r_{o5h}$ 则 $\approx -1.98$） |

### 第 5 步 — π 形网络元件

在 [图 3] 中，对 $v_{o1}$ 节点列 KCL 并代入 $v_{o1}=v_{oc}+v_{od}/2$ 与 $v_{o1}-v_{o2}=v_{od}$，得到 $i_{o1}=G_{md}v_{id}+G_{mc}v_{ic}+\left(\frac{1}{2R_{oc}}+\frac{1}{R_b}\right)v_{od}+\frac{v_{oc}}{R_{oc}}$。对比 $v_{od}$ 的系数得 $1/(2R_{oc})+1/R_b=1/R_{od}$，采用未舍入的中间值（$R_{od}\approx 266.7\ \mathrm{k\Omega}$、$2R_{oc}\approx 792.2\ \mathrm{k\Omega}$），桥接电阻为

$$
R_b=R_{od}\parallel(-2R_{oc})\approx266.7\ \mathrm{k\Omega}\parallel(-792.2\ \mathrm{k\Omega})\approx402\ \mathrm{k\Omega}.
$$

| π 形网络元件 | 数值 |
|---|---|
| 并联电阻 $R_{oc}$ | 各 $\approx 396\ \mathrm{k\Omega}$ |
| 并联电源 $G_{mc}v_{ic}$ | $G_{mc}\approx 4.95\ \mu\mathrm{A/V}$（$\approx 5\ \mu\mathrm{A/V}$） |
| 桥接电阻 $R_{od}\parallel(-2R_{oc})$ | $\approx 402\ \mathrm{k\Omega}$ |
| 桥接电源 $G_{md}v_{id}$ | $G_{md}=0.5\ \mathrm{mA/V}$ |

与 $|V_{ov}|=0.2\ \mathrm{V}$、$I_{D5}=200\ \mu\mathrm{A}$ 的偏置相比，将 $|V_{ov}|$ 与偏置电流同时减半使 $g_{m1}$ 和 $G_{md}$ 保持不变，同时使所有 $r_o$、差模增益及全部模型电阻加倍，而共模增益基本不变。
