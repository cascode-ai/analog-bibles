# 详细解答 - R162


**模型与参数假设：** 采用第四章手算模型，尾电流源理想，输入管工作在饱和区平方律，并在输入管方程中忽略沟道长度调制。题面未给出漏端负载或偏置电位，因此表 2.1 的 \(\lambda=0.1\ \mathrm{V^{-1}}\) 不纳入本手算。由 \(U_O=350\ \mathrm{cm^2/(V\,s)}\)、\(t_{ox}=9\times10^{-9}\ \mathrm m\) 得 \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\)，从而 \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\)；手算取 \(134\ \mu\mathrm{A/V^2}\)。

### 1. 求电流差与适用范围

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

### 2. 用平衡跨导归一化斜率

令 $K=4I_{SS}/\beta$，对第 1 步的结果应用乘积求导法则。

$$
\begin{aligned}
G_m &= \frac{\partial\Delta I_D}{\partial\Delta V}
     = \frac{\beta}{2}\left(\sqrt{K-\Delta V^2}
       -\frac{\Delta V^2}{\sqrt{K-\Delta V^2}}\right)\\
    &= \frac{\beta}{2}\frac{K-2\Delta V^2}{\sqrt{K-\Delta V^2}},
       \qquad K=\frac{4I_{SS}}{\beta}.
\end{aligned}
$$

平衡时每个器件承载 $I_{SS}/2$，过驱动电压为 $V_{ov}=\sqrt{I_{SS}/\beta}$。因此 $K=4V_{ov}^2$，$G_{m0}=G_m(0)=(\beta/2)\sqrt K=\beta V_{ov}$。令 $x=\Delta V/V_{ov}$，约去公因子 $\beta V_{ov}$，得到

$$
\frac{G_m}{G_{m0}}=\frac{2-x^2}{\sqrt{4-x^2}},
\qquad |x|<\sqrt2.
$$

比值只取决于 $x^2$，所以差分输入的两种极性对应同样的降幅。当 $|x|=\sqrt2$ 时，斜率降为零，电流差达到电流完全转向单侧时的恒定值。

### 3. 求两个相对降幅对应的输入

令 $r=G_m/G_{m0}$ 为剩余比例，$u=x^2$。下降 10% 对应 $r=0.90$，下降 90% 对应 $r=0.10$。工作区要求 $0\le u<2$，故 $2-u>0$。对 $2-u=r\sqrt{4-u}$ 两边平方后求解，得到

$$
\begin{aligned}
(2-u)^2 &= r^2(4-u),\\
u^2-(4-r^2)u+4(1-r^2)&=0,\\
u &= \frac{4-r^2\pm r\sqrt{8+r^2}}2.
\end{aligned}
$$

当 $0<r<1$ 时，取加号所得的根大于 2。取减号所得的根处于两管均导通的范围内，并满足平方前的方程。$r=0.90$ 时，得到 $u\approx0.2593$、$|x|\approx0.5092$。$r=0.10$ 时，得到 $u\approx1.8535$、$|x|\approx1.3614$。代回未平方的跨导比值，分别得到 0.90 和 0.10。

### 4. 将归一化幅值换算成电压

当 $W/L=25/0.5$ 时，$\beta=(134\ \mu\mathrm{A/V^2})(50)=6.7\ \mathrm{mA/V^2}$。取 $I_{SS}=1\ \mathrm{mA}$，得到

$$
\begin{aligned}
V_{ov}&=\sqrt{\frac{1\ \mathrm{mA}}{6.7\ \mathrm{mA/V^2}}}\approx0.3863\ \mathrm V,\\
|\Delta V|_{10\%}&=|x|_{10\%}V_{ov}\approx(0.5092)(0.3863\ \mathrm V)\approx0.197\ \mathrm V,\\
|\Delta V|_{90\%}&=|x|_{90\%}V_{ov}\approx(1.3614)(0.3863\ \mathrm V)\approx0.526\ \mathrm V.
\end{aligned}
$$

当 $W/L=50/0.5$ 时，$\beta$ 加倍至 $13.4\ \mathrm{mA/V^2}$，得到 $V_{ov}\approx0.2732\ \mathrm V$，使用相同的 $|x|$ 即可换算。两种尺寸下，电流完全转向单侧的输入幅值均为各自的 $\sqrt2 V_{ov}$。

| $W/L$ | 下降 10% 的幅值（V） | 下降 90% 的幅值（V） | 电流完全转向单侧的幅值（V） |
|---|---:|---:|---:|
| $25/0.5$ | 0.197 | 0.526 | 0.546 |
| $50/0.5$ | 0.139 | 0.372 | 0.386 |

两种尺寸的两个下降点都在电流完全转向单侧之前。尾电流恒定时，$W/L$ 减半会使 $V_{ov}$ 增至原来的 $\sqrt2$ 倍，因此达到任一相对降幅所需的输入幅值也增至原来的 $\sqrt2$ 倍。每组输入可取正负两种符号，幅值如表所示。
