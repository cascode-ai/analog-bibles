# 详细步骤 - A121

输入器件是 p 沟道的 M1；n 沟道的 M2 栅极接直流电压，是只提供输出电导的电流沉。因此在任何工作区增益都是 $A_v = -g_{m1}/(g_{ds1} + g_{ds2})$。随电流变化的是 $g_{m1}$ 与 $I_D$ 的关系：强反型（strong inversion）时为平方根关系，弱反型时为线性关系。由各自的大信号模型求出 $g_m$ 和 $g_{ds}$，再代入三个电流。

### 第 1 步 — 增益表达式

M1 的源极接 $V_{DD}$（交流地），因此 $v_{sg1} = -v_{in}$、$v_{sd1} = -v_{out}$，其流入输出节点的小信号漏极电流为 $i_{d1} = g_{m1}v_{sg1} + g_{ds1}v_{sd1} = -g_{m1}v_{in} - g_{ds1}v_{out}$。M2 的源极接地、栅极接直流电压 $V_{GG1}$，故 $v_{gs2} = 0$，其流出输出节点的小信号漏极电流为 $i_{d2} = g_{ds2}v_{out}$。由输出节点 KCL（$i_{d1} = i_{d2}$）得

$$
-g_{m1}v_{in} = (g_{ds1} + g_{ds2})v_{out}
\quad\Rightarrow\quad
A_v = -\frac{g_{m1}}{g_{ds1} + g_{ds2}} .
$$

### 第 2 步 — 输出电导

强反型和弱反型模型都含有沟道长度调制因子 $(1 + \lambda v_{DS})$（对 p 沟道管 M1 用 $v_{SD}$ 与 $\lambda_P$，对 n 沟道管 M2 用 $v_{DS}$ 与 $\lambda_N$）。在固定栅源电压下对漏源电压求偏导，在任一工作区均有

$$
g_{ds} = \frac{\partial i_D}{\partial v_{DS}} = \frac{\lambda I_D}{1 + \lambda V_{DS}} \approx \lambda I_D ,
$$

其中由于题未给出直流漏源电压（$V_{SD1}$、$V_{DS2}$），采用 $\lambda V_{DS} \ll 1$ 近似。将两管相加得

$$
g_{ds1} + g_{ds2} \approx (\lambda_P + \lambda_N)I_D = (0.05 + 0.04)\ \mathrm{V^{-1}}\,I_D = (0.09\ \mathrm{V^{-1}})\,I_D .
$$

### 第 3 步 — 强反型：$5\ \mu\mathrm{A}$ 和 $100\ \mu\mathrm{A}$

p 沟道输入管 M1 在强反型饱和区满足 $i_{D1} = \frac{K'_P W_1}{2L_1}(v_{SG1} - |V_{TP}|)^2(1 + \lambda_P v_{SD1})$。对 $v_{SG1}$ 求偏导并应用 $\lambda_P V_{SD1} \ll 1$，得

$$
g_{m1} = \frac{\partial i_{D1}}{\partial v_{SG1}}
= K'_P\frac{W_1}{L_1}(V_{SG1} - |V_{TP}|)(1 + \lambda_P V_{SD1})
= \sqrt{2K'_P\frac{W_1}{L_1}I_D(1 + \lambda_P V_{SD1})}
\approx \sqrt{2K'_P\frac{W_1}{L_1}I_D} .
$$

代入 $K'_P(W_1/L_1) = (50\ \mu\mathrm{A/V^2})(2) = 100\ \mu\mathrm{A/V^2}$，在 $I_D = 5\ \mu\mathrm{A}$ 时：

$$
g_{m1} = \sqrt{2(100\ \mu\mathrm{A/V^2})(5\ \mu\mathrm{A})} = \sqrt{1000}\ \mu\mathrm{S} \approx 31.62\ \mu\mathrm{S},
\qquad
g_{ds1} + g_{ds2} = (0.09\ \mathrm{V^{-1}})(5\ \mu\mathrm{A}) = 0.45\ \mu\mathrm{S},
$$

$$
A_v = -\frac{31.62\ \mu\mathrm{S}}{0.45\ \mu\mathrm{S}} \approx -70.3\ \mathrm{V/V}.
$$

一般地，$A_v = -\sqrt{2K'_P(W_1/L_1)}\,/\left[(\lambda_P + \lambda_N)\sqrt{I_D}\right] \propto 1/\sqrt{I_D}$。在 $I_D = 100\ \mu\mathrm{A}$ 时：

$$
g_{m1} = \sqrt{2(100\ \mu\mathrm{A/V^2})(100\ \mu\mathrm{A})} = 100\sqrt{2}\ \mu\mathrm{S} \approx 141.4\ \mu\mathrm{S},
\qquad
g_{ds1} + g_{ds2} = (0.09\ \mathrm{V^{-1}})(100\ \mu\mathrm{A}) = 9\ \mu\mathrm{S},
$$

$$
A_v = -\frac{141.4\ \mu\mathrm{S}}{9\ \mu\mathrm{S}} \approx -15.7\ \mathrm{V/V}.
$$

### 第 4 步 — 弱反型：$0.1\ \mu\mathrm{A}$

p 沟道管 M1 在弱反型区满足 $i_{D1} = \frac{W_1}{L_1}I_{D0}\exp\!\left(\frac{v_{SG1}}{n_p\,kT/q}\right)(1 + \lambda_P v_{SD1})$。分别对 $v_{SG1}$ 和 $v_{SD1}$ 求偏导：

$$
g_{m1} = \frac{\partial i_{D1}}{\partial v_{SG1}}
= \frac{1}{n_p\,kT/q}\cdot\frac{W_1}{L_1}I_{D0}\exp\!\left(\frac{V_{SG1}}{n_p\,kT/q}\right)(1 + \lambda_P V_{SD1})
= \frac{I_D}{n_p\,kT/q}
= \frac{0.1\ \mu\mathrm{A}}{2.5(26\ \mathrm{mV})} \approx 1.54\ \mu\mathrm{S},
$$

$$
g_{ds1} = \frac{\partial i_{D1}}{\partial v_{SD1}}
= \frac{W_1}{L_1}I_{D0}\exp\!\left(\frac{V_{SG1}}{n_p\,kT/q}\right)\lambda_P
= \frac{\lambda_P I_D}{1 + \lambda_P V_{SD1}} \approx \lambda_P I_D .
$$

同理对 n 沟道管 M2 有 $g_{ds2} = \partial i_{D2}/\partial v_{DS2} \approx \lambda_N I_D$，故 $g_{ds1} + g_{ds2} \approx (0.09\ \mathrm{V^{-1}})(0.1\ \mu\mathrm{A}) = 9\ \mathrm{nS}$。因此

$$
A_v = -\frac{I_D/[n_p(kT/q)]}{(\lambda_P + \lambda_N)I_D}
= -\frac{1}{n_p(kT/q)(\lambda_P + \lambda_N)}
= -\frac{1}{(2.5)(0.026\ \mathrm{V})(0.09\ \mathrm{V^{-1}})} \approx -171\ \mathrm{V/V}.
$$

电流相消：在弱反型区，电流减小时增益不再增大。若在 $0.1\ \mu\mathrm{A}$ 时套用强反型平方律公式，会错误地得到约 $-497\ \mathrm{V/V}$。

### 第 5 步 — 汇总

| $I_D$ | 工作区 | $g_{m1}$ | $g_{ds1} + g_{ds2}$ | $A_v$ |
|---|---|---|---|---|
| $0.1\ \mu\mathrm{A}$ | 弱反型 | $1.54\ \mu\mathrm{S}$ | $9\ \mathrm{nS}$ | $-171\ \mathrm{V/V}$ |
| $5\ \mu\mathrm{A}$ | 强反型 | $31.62\ \mu\mathrm{S}$ | $0.45\ \mu\mathrm{S}$ | $-70.3\ \mathrm{V/V}$ |
| $100\ \mu\mathrm{A}$ | 强反型 | $141.4\ \mu\mathrm{S}$ | $9\ \mu\mathrm{S}$ | $-15.7\ \mathrm{V/V}$ |

器件处于强反型时，增益幅值 $|A_v|$ 随 $I_D$ 减小按 $1/\sqrt{I_D}$ 增大；进入弱反型后稳定在 $171\ \mathrm{V/V}$（$A_v \approx -171\ \mathrm{V/V}$），此时 $g_m/I_D$ 达到最大值 $1/[n_p(kT/q)]$。
