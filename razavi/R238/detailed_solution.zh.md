# 详细步骤 - R238

**思路：** 假设四只 NMOS 管均工作在饱和区且衬底接地。当 $M_3$ 的漏极处于 $V_X$ 时，输出支路是基准支路的精确复制，因此即使存在沟道长度调制（channel-length modulation），也有 $I_{out} = I_{REF} = 100\ \mu\mathrm{A}$（题干中的「$300\ \mu\mathrm{A}$」系教材已知印刷笔误，见第 1 步说明）。将 $M_3$ 漏极电压提高 $1\ \mathrm{V}$ 时，用 $\Delta V/R_{out}$ 估算电流变化，其中 $R_{out}$ 是共源共栅结构 $M_3$–$M_2$ 的输出电阻（output resistance）。下文推导计入 $M_3$ 体效应的 $R_{out}$，由表 2.1 换算工艺参数并确定允许的 $V_B$ 偏置范围，最后用大信号平方律方程核验 $1\ \mathrm{V}$ 阶跃。

### 第 1 步 — 标称电流与教材勘误说明

$M_3$（$60/0.5$，栅极接 $V_b$）叠在 $M_2$（$20/0.5$，栅极接 X）之上，以相同的器件尺寸和栅极电压镜像 $M_0$（$60/0.5$）叠在 $M_1$（$20/0.5$）之上的结构。当 $M_3$ 的漏极处于 $V_X$（即 $M_0$ 的漏极电压）时，两条支路满足完全相同的方程，因此 $V_B = V_A$，且

$$I_{out,\mathrm{nom}} = I_{REF} = 100\ \mu\mathrm{A},$$

不存在沟道长度调制误差，因为每个器件的 $V_{DS}$ 都与其对应器件相同。由于决定电流镜像比的是 $(W/L)_1=(W/L)_2=20/0.5$（$1:1$ 镜像，而 $60/0.5$ 宽长比属于串联在支路中的共源共栅管 $M_0,M_3$，不会把电流放大 $3$ 倍），原书题干中的「相对于 $300\ \mu\mathrm{A}$」属于已知印刷笔误，真实标称电流应为 $100\ \mu\mathrm{A}$。

### 第 2 步 — 共源共栅结构的输出电阻

$V_X$ 和 $V_b$ 不随输出变化，因此两个栅极都是交流地。$M_2$（$v_{gs2} = 0$）等效为从 B 接到地的 $r_{O2}$；$M_3$ 的 $v_{gs3} = -v_B$，且由于衬底接地，$v_{bs3} = -v_B$。在 $M_3$ 的漏极 D 加测试电压 $v_t$，驱动电流 $i_t$ 流入漏极。

<!-- diagram: diagram-01.cir -->

$i_t$ 全部流过 $r_{O2}$，因此 $v_B = i_tr_{O2}$，而流过 $M_3$ 的电流为

$$i_t = g_{m3}(-v_B) + g_{mb3}(-v_B) + \frac{v_t - v_B}{r_{O3}} = -(g_{m3} + g_{mb3})r_{O2}i_t + \frac{v_t - i_tr_{O2}}{r_{O3}} .$$

两边乘以 $r_{O3}$，并合并 $i_t$ 项：

$$
\begin{aligned}
i_tr_{O3} &= -(g_{m3} + g_{mb3})r_{O3}r_{O2}i_t + v_t - i_tr_{O2},\\
v_t &= i_t\left[r_{O3} + r_{O2} + (g_{m3} + g_{mb3})r_{O3}r_{O2}\right] ,
\end{aligned}
$$

$$R_{out} = \frac{v_t}{i_t} = \left[1 + (g_{m3} + g_{mb3})r_{O3}\right]r_{O2} + r_{O3} .$$

B 点电压升高时，$v_{gs3}$ 和 $v_{bs3}$ 都下降，从而抑制电流的增加。

### 第 3 步 — 工艺参数换算、标称 $V_B$ 范围与小信号估算

由表 2.1 的 `UO` $=350\ \mathrm{cm^2/(V\cdot s)}=0.035\ \mathrm{m^2/(V\cdot s)}$ 和 `TOX` $=9\times10^{-9}\ \mathrm{m}$（取 $\varepsilon_{ox}=3.9\,\varepsilon_0\approx3.453\times10^{-11}\ \mathrm{F/m}$）换算 $\mu_n C_{ox}$：

$$
C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}\approx3.837\ \mathrm{mF/m^2},\qquad
\mu_n C_{ox}\approx(0.035\ \mathrm{m^2/V/s})(3.837\ \mathrm{mF/m^2})\approx134.3\ \mu\mathrm{A/V^2}.
$$

按教材常用约数取 $\mu_n C_{ox}=134\ \mu\mathrm{A/V^2}$（保留 $134.3\ \mu\mathrm{A/V^2}$ 时 $g_{m3}$ 仅变化 $0.1\%$），得 $k_i=\mu_n C_{ox}(W/L)_i$：$k_3=k_0=134\ \mu\mathrm{A/V^2}\times120=16.08\ \mathrm{mA/V^2}$，$k_2=k_1=134\ \mu\mathrm{A/V^2}\times40=5.36\ \mathrm{mA/V^2}$。

由全饱和条件确定 $I_{REF}=100\ \mu\mathrm{A}$ 下的标称 $V_B=V_A$ 允许范围：
- 标称过驱动电压为 $V_{ov1,2}\approx\sqrt{2I_{REF}/k_1}\approx0.193\ \mathrm{V}$、$V_{ov0,3}\approx\sqrt{2I_{REF}/k_0}\approx0.112\ \mathrm{V}$，故 $V_X\approx V_{TH0}+V_{ov1}\approx0.893\ \mathrm{V}$。
- $M_1,M_2$ 饱和要求 $V_B=V_A\ge V_{ov1}\approx0.193\ \mathrm{V}$。
- $V_{D3}=V_X$ 时 $M_0,M_3$ 饱和要求 $V_{DS0}=V_X-V_A\ge V_{ov0}$，即 $V_B=V_A\le V_X-V_{ov0}\approx0.782\ \mathrm{V}$。

因此在标称偏置点，$V_B$ 约为 $0.19\text{–}0.78\ \mathrm{V}$。用常见的一阶饱和小信号参数，得到

$$
g_{m3}\approx\sqrt{2k_0 I_{REF}}=1.793\ \mathrm{mS},\qquad
r_{O2}\approx r_{O3}\approx\frac{1}{\lambda I_{REF}}=100\ \mathrm{k}\Omega,\qquad
\frac{g_{mb3}}{g_{m3}}=\frac{\gamma}{2\sqrt{2|\phi_F|+V_B}}.
$$

取 $V_B=0.2\ \mathrm{V}$，则 $g_{mb3}/g_{m3}=0.215$，$R_{out}\approx21.98\ \mathrm{M}\Omega$，故 $\Delta I_{out}\approx(1\ \mathrm{V})/R_{out}=45.5\ \mathrm{nA}$（为 $100\ \mu\mathrm{A}$ 标称电流的 $0.0455\%$）。在 $V_B$ 接近 $0.78\ \mathrm{V}$ 时，该比值为 $0.174$，$R_{out}\approx21.25\ \mathrm{M}\Omega$，电流增量约为 $47.1\ \mathrm{nA}$。略去 $g_{mb3}$ 时，$R_{out}\approx18.13\ \mathrm{M}\Omega$，增量为 $55.1\ \mathrm{nA}$。在 $0.2\ \mathrm{V}$ 的例子中，B 点仅升高 $r_{O2}\Delta I_{out}\approx4.6\ \mathrm{mV}$，$1\ \mathrm{V}$ 的变化几乎全部由共源共栅管承受。

### 第 4 步 — 用平方律验证 $1\ \mathrm{V}$ 阶跃

对有限阶跃，在饱和电流中保留 $(1+\lambda V_{DS})$ 因子。源极比接地衬底高 $s$ 时，阈值取下式。给定 $V_b$ 后，先由基准支路求 $V_A,V_X$，再由输出支路求 $V_B$：

$$
\begin{aligned}
I_{REF}
 &=\frac{k_1}{2}(V_X-V_{TH}(0))^2(1+\lambda V_A)\\
 &=\frac{k_0}{2}[V_b-V_A-V_{TH}(V_A)]^2[1+\lambda(V_X-V_A)],\\
I_{out}
 &=\frac{k_1}{2}(V_X-V_{TH}(0))^2(1+\lambda V_B)\\
 &=\frac{k_0}{2}[V_b-V_B-V_{TH}(V_B)]^2[1+\lambda(V_X+1\ \mathrm{V}-V_B)] .
\end{aligned}
$$

$$
V_{TH}(s)=V_{TH}(0)+\gamma\left(\sqrt{2|\phi_F|+s}-\sqrt{2|\phi_F|}\right),\qquad
\Delta I_{out}=I_{REF}\frac{\lambda(V_B-V_A)}{1+\lambda V_A}.
$$

例如 $V_b=1.4\ \mathrm{V}$ 时，联立得 $V_A\approx0.48749\ \mathrm{V}$、$V_X\approx0.88862\ \mathrm{V}$、$V_B\approx0.49158\ \mathrm{V}$。$M_2$ 与 $M_3$ 的漏源电压约为 $0.492\ \mathrm{V}$ 和 $1.397\ \mathrm{V}$，均高于各自约 $0.189\ \mathrm{V}$ 和 $0.1045\ \mathrm{V}$ 的过驱动电压。电流增加 $39.0\ \mathrm{nA}$。在 $M_1$ 与 $M_0$ 分别到达饱和边界的两个偏置端点复算，得到的增量分别约为 $38\ \mathrm{nA}$ 和 $40\ \mathrm{nA}$。
