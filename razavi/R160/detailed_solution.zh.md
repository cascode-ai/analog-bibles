# 详细解答 - R160


**模型与参数假设：** 采用第四章手算模型，尾电流源理想，输入管工作在饱和区平方律，并在输入管方程中忽略沟道长度调制。题面未给出漏端负载或偏置电位，因此表 2.1 的 \(\lambda=0.1\ \mathrm{V^{-1}}\) 不纳入本手算。由 \(U_O=350\ \mathrm{cm^2/(V\,s)}\)、\(t_{ox}=9\times10^{-9}\ \mathrm m\) 得 \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\)，从而 \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\)；手算取 \(134\ \mu\mathrm{A/V^2}\)。

### 1. 在尾电流固定时求电流差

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

### 2. 核对工作区并计算支路电流

当 $W/L=25/0.5$ 时，$\beta=(134\ \mu\mathrm{A/V^2})(50)=6.7\ \mathrm{mA/V^2}$，电流完全转向单侧的输入幅值为 $\sqrt{2I_{SS}/\beta}\approx0.546\ \mathrm V$。器件宽度加倍后，$\beta$ 加倍至 $13.4\ \mathrm{mA/V^2}$，此幅值降为 $0.386\ \mathrm V$。两者均高于题设的 $0.050\ \mathrm V$，所以两种尺寸下均为两个器件导通。

将 $W/L=25/0.5$ 的参数代入第 1 步，得到

$$
\begin{aligned}
S &=\sqrt{\frac{4(1\ \mathrm{mA})}{6.7\ \mathrm{mA/V^2}}-(0.050\ \mathrm V)^2}
    \approx 0.7710\ \mathrm V,\\
\Delta I_D&=\frac{6.7\ \mathrm{mA/V^2}}2(0.050\ \mathrm V)S
    \approx0.12915\ \mathrm{mA}.
\end{aligned}
$$

将电流之和与电流差相加或相减，得到 $I_{D1}=(I_{SS}+\Delta I_D)/2$ 和 $I_{D2}=(I_{SS}-\Delta I_D)/2$。第一组的结果为 $(1\pm0.12915)\ \mathrm{mA}/2$，支路 1 取加号。对 $\beta=13.4\ \mathrm{mA/V^2}$ 使用相同公式，即可比较两种尺寸。

| $W/L$ | $S$（V） | $I_{D1}$（mA） | $I_{D2}$（mA） | $\Delta I_D$（mA） |
|---|---:|---:|---:|---:|
| $25/0.5$ | 0.7710 | 0.5646 | 0.4354 | 0.1292 |
| $50/0.5$ | 0.5441 | 0.5911 | 0.4089 | 0.1823 |

两种尺寸下，输入电压较高的支路 1 都承载较大的电流，两支路的电流相加均为 $1\ \mathrm{mA}$。

### 3. 比较两种尺寸的电流差

两组电流差之比为 $0.1292/0.1823\approx0.709$。当 $|\Delta V|\ll\sqrt{2I_{SS}/\beta}$ 时，可在第 1 步的根号内取 $\Delta V^2\approx0$，得到 $\Delta I_D\approx G_{m0}\Delta V$，其中 $G_{m0}=\sqrt{\beta I_{SS}}$。因此，$\beta$ 减半后，电流差约为原来的 $1/\sqrt2$。估算的相对误差 $|G_{m0}\Delta V/\Delta I_D-1|$ 在 $25/0.5$ 时约为 0.21%，在 $50/0.5$ 时约为 0.42%。
