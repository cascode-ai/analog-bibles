# 详细步骤 - R176

**思路：** （1）增益由半边电路（half circuit）求出：$M_1$ 驱动二极管负载 $1/g_{m3}$，并与 $r_{O1}$ 和 $r_{O3}$ 并联。（2）最小输入共模电平由 0.4 V 的尾电流源电压余度、$M_1$ 的过驱动电压及其受体效应影响的阈值叠加而成。（3）对于摆幅，比较输入器件保持饱和所规定的界限与二极管负载在 0 到 $I_{SS}$ 的电流范围内实际能达到的范围；取较紧的那个限制。

### 第 1 步 — 小信号参数

按常规 CMOS 衬底接法，NMOS 衬底接地，PMOS 衬底接 $V_{DD}$（故 $M_{3,4}$ 的 $V_{BS3,4}=0$，$|V_{THP}|=0.8\ \mathrm{V}$）。先将表 2.1 中的栅氧化层厚度 $t_{ox}=9\ \mathrm{nm}$ 与迁移率 $\mu_n=350\ \mathrm{cm^2/(V\cdot s)}=0.035\ \mathrm{m^2/(V\cdot s)}$、$\mu_p=100\ \mathrm{cm^2/(V\cdot s)}=0.010\ \mathrm{m^2/(V\cdot s)}$ 换算为工艺跨导参数：

$$
C_{ox} = \frac{\varepsilon_{ox}}{t_{ox}} = \frac{3.9\varepsilon_0}{t_{ox}} = \frac{3.9(8.854\times 10^{-12}\ \mathrm{F/m})}{9\times 10^{-9}\ \mathrm{m}} \approx 3.84\times 10^{-3}\ \mathrm{F/m^2} = 3.84\ \mathrm{fF/\mu m^2},
$$

$$
\mu_n C_{ox} \approx 134\ \mu\mathrm{A/V^2}, \qquad \mu_p C_{ox} \approx 38.4\ \mu\mathrm{A/V^2}.
$$

令 $\beta_n=\mu_nC_{ox}(W/L)_1$、$\beta_p=\mu_pC_{ox}(W/L)_3$。直流采用饱和区平方律 $I_D=\beta V_{ov}^2/2$，因此 $V_{ov}=\sqrt{2I_D/\beta}$、$g_m=\sqrt{2\beta I_D}$。小信号模型用 $r_O\approx1/(\lambda I_D)$ 计入沟道长度调制；由于表 2.1 未限定 $\lambda$ 的参考沟道长度，本文对给定尺寸直接采用 $\lambda_n=0.1\ \mathrm{V^{-1}}$ 与 $\lambda_p=0.2\ \mathrm{V^{-1}}$（若对 $L_{3,4}=1\ \mu\mathrm{m}$ 按 $\lambda\propto 1/L$ 折算取 $\lambda_p=0.1\ \mathrm{V^{-1}}$，则 $r_{O3}=20\ \mathrm{k}\Omega$，对应 $|A_v|\approx 2.47\ \mathrm{V/V}$）。电流和过驱动电压均取幅值。

平衡时每边流过 $I_{SS}/2 = 0.5$ mA。

输入器件（$\mu_nC_{ox}(W/L) = (134\ \mu\mathrm{A/V^2})(100) = 13.4\ \mathrm{mA/V^2}$）：

$$g_{m1} = \sqrt{2(13.4\ \mathrm{mA/V^2})(0.5\ \mathrm{mA})} = 3.66\ \mathrm{mS}, \qquad r_{O1} = \frac{1}{\lambda_nI_D} = \frac{1}{(0.1\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})} = 20\ \mathrm{k}\Omega .$$

PMOS 负载（$\beta_p = \mu_pC_{ox}(W/L) = (38.4\ \mu\mathrm{A/V^2})(50/1) = 1.92\ \mathrm{mA/V^2}$）：

$$g_{m3} = \sqrt{2(1.92\ \mathrm{mA/V^2})(0.5\ \mathrm{mA})} = 1.386\ \mathrm{mS}\ \ \left(\frac{1}{g_{m3}} = 722\ \Omega\right), \qquad r_{O3} = \frac{1}{(0.2\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})} = 10\ \mathrm{k}\Omega .$$

### 第 2 步 — 差分电压增益

令 $v_{in}$ 为两输入端之差。纯差模激励下两支小信号电流反相，公共源节点 $P$ 为交流地，故输入管的源体电压没有小信号变化。设 $X$ 点总的小信号负载电导为 $G_X$，KCL 给出 $G_Xv_X+g_{m1}v_{in}/2=0$。又有 $v_Y=-v_X$，所以 $A_v=(v_X-v_Y)/v_{in}=-g_{m1}/G_X$。本题 $G_X=g_{m3}+1/r_{O1}+1/r_{O3}$。

尾节点处于交流地时，每一半都是共源级（common-source stage），负载为二极管 $M_3$（$1/g_{m3}\parallel r_{O3}$）以及 $r_{O1}$：

$$
\begin{aligned}
|A_v| &= g_{m1}\left(\frac{1}{g_{m3}}\parallel r_{O1}\parallel r_{O3}\right) = \frac{g_{m1}}{g_{m3} + 1/r_{O1} + 1/r_{O3}}\\
&= \frac{3.66\ \mathrm{mS}}{1.386\ \mathrm{mS} + 0.05\ \mathrm{mS} + 0.1\ \mathrm{mS}} = \frac{3.66}{1.536} = 2.38 .
\end{aligned}
$$

忽略沟道长度调制（channel-length modulation）时，$|A_v| = g_{m1}/g_{m3} = \sqrt{\mu_n(W/L)_1/[\mu_p(W/L)_3]} = 3.66/1.386 = 2.64$。增益较低，是因为二极管负载只有约 $1/g_{m3}$。

### 第 3 步 — 最小输入共模电平

尾电流源需要 $V_P \ge 0.4$ V，而输入器件的栅极比 $P$ 高出 $V_{GS1} = V_{TH1} + V_{ov1}$：

$$V_{ov1} = \sqrt{\frac{2(0.5\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}} = 0.273\ \mathrm{V}.$$

由于 NMOS 衬底接地，有 $V_{SB1} = V_P = 0.4$ V：

$$
V_{TH1}(V_{SB1})=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB1}}-\sqrt{2|\phi_F|}\right),
$$

$$
V_{TH1}(0.4\ \mathrm V)
=0.7\ \mathrm V+(0.45\ \mathrm{V}^{1/2})\left(\sqrt{1.3\ \mathrm V}-\sqrt{0.9\ \mathrm V}\right)
\approx0.786\ \mathrm V.
$$

因此

$$V_{in,CM,min} = V_P + V_{ov1} + V_{TH1} =(0.4+0.273+0.786)\ \mathrm V\approx1.46\ \mathrm V.$$

（不考虑体效应时：$0.4 + 0.273 + 0.7 = 1.37$ V。）

### 第 4 步 — 检查输入管的饱和条件

保持第 3 步求得的 $V_{in,CM}$，先假设导通的输入管均饱和，再用输出电压验证。到其中一管刚好截止为止，尾电流由两管分担，因此
$$
V_{ov1}=\sqrt{2I_{D1}/\beta_n},\qquad V_{ov2}=\sqrt{2I_{D2}/\beta_n},
\qquad V_{ov1}^2+V_{ov2}^2=2I_{SS}/\beta_n .
$$

两输入管共用 $V_P$ 和相同的阈值。对两管的栅压关系 $V_{in,k}=V_P+V_{TH1}(V_P)+V_{ovk}$ 取平均，得到
$$
V_P+V_{TH1}(V_P)=V_{in,CM}-\frac{V_{ov1}+V_{ov2}}{2}.
$$

两支过驱动电压的平方和固定，电流从平衡逐步转向一侧时，过驱动电压之和下降。上式左侧随 $V_P$ 单调上升，因此尾节点电压从 0.4 V 逐步上升。载流较大的一侧同时有更高的过驱动电压，故饱和所需的最低漏压 $V_P+V_{ov}$ 在刚完全转向时最高。

设 $M_1$ 承担全部尾电流。此时 $V_{ov2}=0$，$V_{ov1}=\sqrt{2I_{SS}/\beta_n}=0.386\ \mathrm V$，也等于刚完全转向时的输入电压差。代入上式与第 3 步的体效应公式，得到
$$
V_P+V_{TH1}(V_P)
\approx 1.459\ \mathrm V-\frac{0.386\ \mathrm V}{2},
\qquad V_P\approx0.467\ \mathrm V .
$$

由 $V_{DS}\ge V_{ov}$，导通管所需的漏压为 $V_X\ge V_P+V_{ov1}\approx0.853\ \mathrm V$。平衡时，相应的下限为 $0.4+0.273=0.673\ \mathrm V$。

### 第 5 步 — 二极管连接负载与输出摆幅

PMOS 导通时，由于栅漏短接，$V_{SD}=V_{SG}\ge V_{ov}$，满足饱和条件。将 $I_D=\beta_p V_{ov}^2/2$ 代入 $V_{\mathrm{out}}=V_{DD}-|V_{THP}|-V_{ov}$，得
$$
V_{\mathrm{out}}=V_{DD}-|V_{THP}|-\sqrt{\frac{2I_D}{\beta_p}} .
$$

- $I_D=I_{SS}$ 时，$V_{\mathrm{out}}=2.20\ \mathrm V-\sqrt{2(1.0\ \mathrm{mA})/(1.92\ \mathrm{mA/V^2})}\approx1.18\ \mathrm V$。
- $I_D\to0^+$ 时，输出趋于 $V_{DD}-|V_{THP}|=2.20\ \mathrm V$。这是负载从导通趋于截止时的极限。
- 平衡时，$I_D=I_{SS}/2$，同式给出静态输出共模电压约 1.48 V。

最低可达的输出 1.18 V 高于第 4 步的最高饱和下限 0.853 V，因此在到达完全转向之前，导通的输入管满足饱和条件，尾电流源也有至少 0.4 V 的余量。每端峰峰值为 $2.20-1.18\approx1.02\ \mathrm V$。电流转向方向互换时，两端电压互换，因此差分输出峰值为 $\pm1.02\ \mathrm V$，峰峰值约为 $2.04\ \mathrm V$。

**常见错误：** 使用电流源负载的增益公式 $g_{m1}(r_{O1}\parallel r_{O3}) \approx 24$。二极管连接的负载只呈现 $1/g_{m3} \approx 0.72$ kΩ，因此增益约为 2.4。

**常见错误：** 把 $V_{DD}$ 或输入管的饱和下限当作摆幅端点。应沿用第 5 步的二极管连接关系，按 $I_D\to0^+$ 和 $I_D=I_{SS}$ 分别求两端。

**常见错误：** 计算最小共模电平时漏掉 0.4 V 的尾电流源电压余度（只得到 $V_{GS1} \approx 1.0$ V），或者忽略了 $V_{TH1}$ 的体效应，而体效应使其升高 86 mV。
