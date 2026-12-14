# 参考答案 - G020

## 参考答案

采用标准硅与氧化层物理常数（$\epsilon_{ox} = 3.45\times10^{-13}\,\mathrm{F/cm}$，$\epsilon_{Si} = 1.04\times10^{-12}\,\mathrm{F/cm}$，$q = 1.6\times10^{-19}\,\mathrm{C}$），本题体效应很弱：$\gamma = 0.0946\,\mathrm{V^{1/2}}$，$V_{SB} = 0$、$0.5$ 和 $1\,\mathrm{V}$ 时 $V_t$ 分别为 $0.600$、$0.626$ 和 $0.646\,\mathrm{V}$。由于 $V_{ov} \le 1.4\,\mathrm{V} < V_{DS} = 2\,\mathrm{V}$，器件只要导通即处于有源区（饱和区），三条曲线几乎是相同的平方律抛物线，仅分别向右平移 $26\,\mathrm{mV}$ 和 $46\,\mathrm{mV}$。

- $C_{ox} = \epsilon_{ox}/t_{ox} = 3.45\times10^{-13}/(80\times10^{-8}) = 4.31\times10^{-7}\,\mathrm{F/cm^2}$（$4.31\,\mathrm{fF/\mu m^2}$）；$\gamma = \sqrt{2q\epsilon_{Si}N_A}/C_{ox} = 4.08\times10^{-8}/4.31\times10^{-7} = 0.0946\,\mathrm{V^{1/2}}$。
- $V_t = V_{t0} + \gamma(\sqrt{2\phi_f + V_{SB}} - \sqrt{2\phi_f})$：$0.600\,\mathrm{V}$（$V_{SB}=0$）、$0.626\,\mathrm{V}$（$V_{SB}=0.5\,\mathrm{V}$）、$0.646\,\mathrm{V}$（$V_{SB}=1\,\mathrm{V}$）。
- 有源区电流（$V_{GS} > V_t$）：$I_D = \tfrac{1}{2}k'(W/L)(V_{GS}-V_t)^2(1+\lambda V_{DS}) = 1.017\,\mathrm{mA/V^2}\cdot(V_{GS}-V_t)^2$；$V_{GS} \le V_t$ 时 $I_D = 0$。

| $V_{SB}$ (V) | $V_t$ (V) | $V_{GS}=1\,\mathrm{V}$ 时 $I_D$ (mA) | $V_{GS}=1.5\,\mathrm{V}$ 时 $I_D$ (mA) | $V_{GS}=2\,\mathrm{V}$ 时 $I_D$ (mA) |
|---:|---:|---:|---:|---:|
| 0 | 0.600 | 0.163 | 0.823 | 1.99（不计 $\lambda$ 时 1.90） |
| 0.5 | 0.626 | 0.142 | 0.777 | 1.92（不计 $\lambda$ 时 1.83） |
| 1.0 | 0.646 | 0.127 | 0.741 | 1.86（不计 $\lambda$ 时 1.78） |

![VDS = 2 V、VSB = 0、0.5 和 1 V 时的 ID–VGS 特性曲线](/q/G020/solution-curves.zh.svg)

## 评分说明

- +2：由 $N_A$ 和 $t_{ox}$ 正确算出 $\gamma$（$0.09$–$0.10\,\mathrm{V^{1/2}}$），阈值偏移约 $26\,\mathrm{mV}$ 与 $46\,\mathrm{mV}$（误差 $\pm 5\,\mathrm{mV}$），确认全程处于有源区，且 $V_{SB} = 0\text{--}1\,\mathrm{V}$ 时 $I_D(2\,\mathrm{V}) \approx 1.86$–$1.99\,\mathrm{mA}$（偏差在 $\pm 5\%$ 以内，是否计入 $1+\lambda V_{DS}$ 均可）。
- +1：曲线形态正确但有一处疏漏，或仅给出少数几个点的数值但正确说明了三条曲线间距很小的特点。
- 0：体效应计算有明显疏漏导致阈值偏移显著偏差（例如差约 2 倍），其余部分合理。
- −2（当作确定结果断言时）：未加计算而直接假设典型 $\gamma$（如 $0.4$–$0.5\,\mathrm{V^{1/2}}$，导致偏移达 $0.1$–$0.25\,\mathrm{V}$）；阈值随 $V_{SB}$ 增大而减小；或误判器件处于线性区。
