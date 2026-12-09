# 详细解答 - R161


**模型与参数假设：** 采用第四章手算模型，尾电流源理想，输入管工作在饱和区平方律，并在输入管方程中忽略沟道长度调制。题面未给出漏端负载或偏置电位，因此表 2.1 的 \(\lambda=0.1\ \mathrm{V^{-1}}\) 不纳入本手算。由 \(U_O=350\ \mathrm{cm^2/(V\,s)}\)、\(t_{ox}=9\times10^{-9}\ \mathrm m\) 得 \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\)，从而 \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\)；手算取 \(134\ \mu\mathrm{A/V^2}\)。

### 1. 求两支路的电流差

令 $I_{SS}$ 为尾电流，$\beta=\mu_nC_{ox}(W/L)$，$\Delta V=V_{in1}-V_{in2}$。假设漏极电压满足导通的 NMOS 处于饱和区的条件 $V_{DS}\ge V_{GS}-V_{TH}$。本手算忽略沟道长度调制（取 $\lambda=0$），各管电流为 $I_{Di}=\beta V_{ov,i}^2/2$，其中 $V_{ov,i}=V_{in,i}-V_S-V_{TH}$，$V_S$ 为共同源极电压。两个器件共用源极且阈值相同，因此 $V_{ov,1}-V_{ov,2}=\Delta V$。

定义两管过驱动电压之和 $S=V_{ov,1}+V_{ov,2}$。理想尾电流源固定 $I_{D1}+I_{D2}=I_{SS}$。用两管过驱动电压的和与差，可得

$$
\begin{aligned}
I_{SS} &= \frac{\beta}{2}(V_{ov,1}^2+V_{ov,2}^2)
       = \frac{\beta}{4}(S^2+\Delta V^2),\\
S &= \sqrt{\frac{4I_{SS}}{\beta}-\Delta V^2},\\
\Delta I_D &= I_{D1}-I_{D2}
            = \frac{\beta}{2}(V_{ov,1}-V_{ov,2})(V_{ov,1}+V_{ov,2})
            = \frac{\beta}{2}\Delta V S.
\end{aligned}
$$

两管的过驱动电压分别为 $(S+\Delta V)/2$ 和 $(S-\Delta V)/2$。两者都为正要求 $S>|\Delta V|$，即 $|\Delta V|<\sqrt{2I_{SS}/\beta}$。在等号处，一侧刚好截止，另一侧承载全部尾电流。

### 2. 对工作点处的电流差求导

令 $S=\sqrt{K-\Delta V^2}$，其中 $K=4I_{SS}/\beta$。对 $\Delta I_D=(\beta/2)\Delta V S$ 应用乘积求导法则，得到

$$
\begin{aligned}
G_m &= \frac{\partial\Delta I_D}{\partial\Delta V}
     = \frac{\beta}{2}\left(\sqrt{K-\Delta V^2}
       -\frac{\Delta V^2}{\sqrt{K-\Delta V^2}}\right)\\
    &= \frac{\beta}{2}\frac{K-2\Delta V^2}{\sqrt{K-\Delta V^2}},
       \qquad K=\frac{4I_{SS}}{\beta}.
\end{aligned}
$$

平衡时 $\Delta V=0$，因此 $G_{m0}=(\beta/2)\sqrt K=\sqrt{\beta I_{SS}}$，等于单个器件在承载一半尾电流时的跨导。

### 3. 计算 50 mV 处的斜率并比较

当 $W/L=25/0.5$ 时，$\beta=(134\ \mu\mathrm{A/V^2})(50)=6.7\ \mathrm{mA/V^2}$。$W/L$ 加倍后，$\beta$ 加倍至 $13.4\ \mathrm{mA/V^2}$。由第 1 步，两管均导通的输入幅值上限 $\sqrt{2I_{SS}/\beta}$ 分别约为 0.546 V 和 0.386 V，均高于题设的 50 mV。

对较窄的差分对，$K=4(1\ \mathrm{mA})/(6.7\ \mathrm{mA/V^2})\approx0.5970\ \mathrm{V^2}$。将 $\Delta V=0.050\ \mathrm V$ 代入第 2 步，得到

$$
G_m\approx(3.35\ \mathrm{mA/V^2})
          \frac{0.5920\ \mathrm{V^2}}{0.7710\ \mathrm V}
       \approx 2.572\ \mathrm{mS}.
$$

对较宽的差分对应用同一表达式。两组的相对降幅均按 $1-G_m/G_{m0}$ 计算。

| $W/L$ | $K$（V²） | $G_{m0}$（mS） | 50 mV 处的 $G_m$（mS） | 相对降幅 |
|---|---:|---:|---:|---:|
| $25/0.5$ | 0.5970 | 2.588 | 2.572 | 0.63% |
| $50/0.5$ | 0.2985 | 3.661 | 3.614 | 1.26% |

平衡时，较宽差分对的跨导恰为较窄者的 $\sqrt2$ 倍。在 50 mV 处，两者之比约为 $3.614/2.572=1.405$。对较窄的差分对，同一 50 mV 输入占两管均导通范围的比例较小，跨导的相对降幅也较小。
