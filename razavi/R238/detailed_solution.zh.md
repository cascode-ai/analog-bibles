# 详细步骤 - R238

**思路：** 当 $M_3$ 的漏极处于 $V_X$ 时，输出支路是基准支路的精确复制，因此即使存在沟道长度调制（channel-length modulation），也有 $I_{out} = I_{REF}$。把该漏极电压提高 1 V，用 $\Delta V/R_{out}$ 估算电流变化，其中 $R_{out}$ 是共源共栅结构 $M_3$–$M_2$ 的输出电阻（output resistance）。推导 $R_{out}$（计入 $M_3$ 的体效应），求出其数值。

### 第 1 步 — 标称电流

$M_3$（60/0.5，栅极接 $V_b$）叠在 $M_2$（20/0.5，栅极接 X）之上，以相同的尺寸和栅极电压镜像 $M_0$ 叠在 $M_1$ 之上的结构。若 $M_3$ 的漏极处于 $V_X$（即 $M_0$ 的漏极电压），两条支路满足完全相同的方程，因此 $V_B = V_A$，且

$$I_{out,nom} = I_{REF} = 100\ \mu\mathrm{A},$$

不存在沟道长度调制误差，因为每个器件的 $V_{DS}$ 都与其对应器件相同。

### 第 2 步 — 共源共栅结构的输出电阻

$V_X$ 和 $V_b$ 不随输出变化，因此两个栅极都是交流地。$M_2$（$v_{gs2} = 0$）只是从 B 接到地的 $r_{O2}$；$M_3$ 的 $v_{gs3} = -v_B$，且由于衬底接地，$v_{bs3} = -v_B$。在 $M_3$ 的漏极 D 加测试电压 $v_t$，驱动电流 $i_t$ 流入漏极。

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

### 第 3 步 — 估算电流增量

令 $k_i=\mu_n C_{ox}(W/L)_i$，其中 $k_3=k_0=16.08\ \mathrm{mA/V^2}$，$k_2=k_1=5.36\ \mathrm{mA/V^2}$。在标称偏置点，$V_B$ 约为 0.19–0.78 V。用常见的一阶饱和小信号参数，得到

$$
g_{m3}\approx\sqrt{2k_0 I_{REF}}=1.793\ \mathrm{mS},\qquad
r_{O2}\approx r_{O3}\approx\frac{1}{\lambda I_{REF}}=100\ \mathrm{k}\Omega,\qquad
\frac{g_{mb3}}{g_{m3}}=\frac{\gamma}{2\sqrt{2|\phi_F|+V_B}}.
$$

取 $V_B=0.2$ V，则 $g_{mb3}/g_{m3}=0.215$。由测试电路的表达式得 $R_{out}\approx21.98$ MΩ，故 $\Delta I_{out}\approx(1\ \mathrm V)/R_{out}=45.5$ nA，为标称电流的 $0.0455\%$。在 $V_B$ 接近 0.78 V 时，该比值为 0.174，电流增量估计为 47.1 nA。略去 $g_{mb3}$ 时，$R_{out}\approx18.13$ MΩ，增量为 55.1 nA。在 0.2 V 的例子中，B 点仅升高 $r_{O2}\Delta I_{out}\approx4.6$ mV，1 V 的变化主要由共源共栅管承受。

### 第 4 步 — 用平方律验证 1 V 阶跃

对有限阶跃，在饱和电流中保留 $(1+\lambda V_{DS})$ 因子。源极比接地衬底高 $s$ 时，阈值取下式。给定 $V_b$ 后，先由基准支路求 $V_A,V_X$，再由输出支路求 $V_B$。

$$
\begin{aligned}
I_{REF}
 &=\frac{k_1}{2}(V_X-V_{TH}(0))^2(1+\lambda V_A)\\
 &=\frac{k_0}{2}[V_b-V_A-V_{TH}(V_A)]^2[1+\lambda(V_X-V_A)],\\
I_{out}
 &=\frac{k_1}{2}(V_X-V_{TH}(0))^2(1+\lambda V_B)\\
 &=\frac{k_0}{2}[V_b-V_B-V_{TH}(V_B)]^2[1+\lambda(V_X+1\ \mathrm V-V_B)] .
\end{aligned}
$$

$$
V_{TH}(s)=V_{TH}(0)+\gamma\left(\sqrt{2|\phi_F|+s}-\sqrt{2|\phi_F|}\right),\qquad
\Delta I_{out}=I_{REF}\frac{\lambda(V_B-V_A)}{1+\lambda V_A}.
$$

例如 $V_b=1.4$ V 时，联立得 $V_A\approx0.48749$ V、$V_X\approx0.88862$ V、$V_B\approx0.49158$ V。$M_2$ 与 $M_3$ 的漏源电压约为 0.492 V 和 1.397 V，均高于各自约 0.189 V 和 0.1045 V 的过驱动电压。电流增加 39.0 nA。在 $M_1$ 与 $M_0$ 分别到达饱和边界的两个偏置端点复算，得到的增量分别约为 38 和 40 nA。
