# 参考答案 - R155

平衡时每个晶体管承载 $I_{SS}/2=0.5\ \mathrm{mA}$。两只 NMOS 均处于饱和区且 $\lambda=0$，令 $\beta=\mu_nC_{ox}(W/L)=13.4\ \mathrm{mA/V^2}$，$V_{ov}=V_{GS}-V_{TH}$。由饱和区平方律得

$$
\frac{I_{SS}}{2}=\frac{\beta}{2}V_{ov}^2
\quad\Longrightarrow\quad
V_{ov}=\sqrt{\frac{I_{SS}}{\beta}}\approx 0.273\ \mathrm{V}.
$$

## 评分说明

- +2 分，结果为 0.273 V，误差在 $\pm3\%$ 以内。
- +1 分，计算有误，误差在 $\pm10\%$ 以内。
- 0 分，公式正确，计算误差超出该范围。
- −2 分，将以下错误用法所得结果当作正确结论：每只器件均承载全部 1 mA（得 0.386 V）、漏掉平方律的 $1/2$（得 0.193 V），或误用 $\mu_nC_{ox}$。
