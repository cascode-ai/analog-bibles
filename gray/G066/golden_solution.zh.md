# 参考答案 - G066

当 $I_{C2}=1\ \mathrm{mA}$ 时，从公共集电极看入的小信号输出电阻在 $I_{\text{BIAS}}=1\ \mathrm{mA}$ 时为 $65.0\ \mathrm{k\Omega}$，在 $I_{\text{BIAS}}=0$ 时为 $86.7\ \mathrm{k\Omega}$。

### 与 $I_{\text{BIAS}}$ 的关系

采用正向放大区的混合 $\pi$ 模型，保留两个 $r_o$，忽略 $r_b$ 和 $r_\mu$。$Q_1$ 的基极为交流地，$Q_2$ 的发射极接地，理想偏置电流源在小信号电路中开路。$Q_1$ 的发射极电流流入偏置电流源和 $Q_2$ 的基极，因此

$$
I_{C1}=\frac{\beta_F}{\beta_F+1}
\left(I_{\text{BIAS}}+\frac{I_{C2}}{\beta_F}\right).
$$

对每个晶体管，$g_m=I_C/V_T$、$r_\pi=\beta_0/g_m$、$r_o=V_A/I_C$。设 $v_x$ 为公共集电极的测试电压，$v$ 为 $Q_1$ 发射极（即 $Q_2$ 基极）的电压。由该节点的电流方程和流入两个集电极的总电流 $i_x$ 可得

$$
\begin{aligned}
\frac{v_x-v}{r_{o1}}&=\left(g_{m1}+\frac{1}{r_{\pi1}}+\frac{1}{r_{\pi2}}\right)v,\\
i_x&=\frac{v_x}{r_{o2}}+\left(g_{m2}+\frac{1}{r_{\pi1}}+\frac{1}{r_{\pi2}}\right)v.
\end{aligned}
$$

令 $n=I_{C2}/I_{C1}=r_{\pi1}/r_{\pi2}=r_{o1}/r_{o2}$，消去 $v$ 得 $r_o^c=v_x/i_x$ 为

$$
r_o^c=r_{o2}\,\Big\|\,r_{o2}\frac{n(n+\beta_0+1+\beta_0V_T/V_A)}{(\beta_0+1)n+1},
$$

其中 $\|$ 表示并联。第二项计入了经 $r_{o1}$ 耦合来的信号在 $Q_2$ 中引起的响应。

### 两个指定偏置点

由 $r_{o2}=130\ \mathrm V/(1\ \mathrm{mA})=130\ \mathrm{k\Omega}$ 和 $\beta_0V_T/V_A=0.0400$，代入上式得

| $I_{\text{BIAS}}$ | $I_{C1}$ | $n$ | 与 $r_{o2}$ 并联的等效电阻 | $r_o^c$ |
|---|---:|---:|---:|---:|
| $1\ \mathrm{mA}$ | $1.00\ \mathrm{mA}$ | $1$ | $130\ \mathrm{k\Omega}$ | $65.0\ \mathrm{k\Omega}$ |
| $0$ | $4.98\ \mathrm{\mu A}$ | $201$ | $260\ \mathrm{k\Omega}$ | $86.7\ \mathrm{k\Omega}$ |

## 评分说明

- +2：两个数值分别在 $65\ \mathrm{k\Omega}$ 和 $87\ \mathrm{k\Omega}$ 的 ±4% 范围内，且给出正确的通式，或正确描述 $r_o^c$ 随 $I_{\text{BIAS}}$ 的变化。固定 $I_{C2}$ 时，$r_o^c$ 从偏置电流为零时的约 $\tfrac23r_{o2}$ 降到 $I_{C1}=I_{C2}$ 时的约 $r_{o1}\|r_{o2}$。$r_{o1}$ 随 $I_{C1}$ 增大而减小。
- +1：两个数值均正确，但仅粗略描述一般关系，或一个数值正确，另一个有小误差。
- 0：两个数值中只有一个正确，且未达到 +1 的条件。
- −2：将以下任一结果断言为正确：因忽略经 $r_{o1}$ 的耦合而得出两个偏置点均为 $r_o^c=r_{o2}=130\ \mathrm{k\Omega}$，在偏置电流为零时用 $r_{o1}\approx26\ \mathrm{M\Omega}$ 得出 $r_o^c=r_{o1}\|r_{o2}\approx129\ \mathrm{k\Omega}$，或把 $Q_1$ 的基极视为开路而算出的数值。
