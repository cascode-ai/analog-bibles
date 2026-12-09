# 参考答案 - R179

## 参考答案

采用忽略沟道长度调制的饱和区平方律（按常规令 PMOS 衬底接 $V_{DD}$，无体效应），栅极偏置为 $V_b \approx 1.74\ \mathrm{V}$。

$$
I_{D5}=I_{D6}=0.8(I_{SS}/2)=0.40\ \mathrm{mA},\qquad
V_b=V_{DD}-|V_{TH}|-\sqrt{\frac{2I_{D5}}{\mu_p C_{ox}(W/L)}}.
$$

由表 2.1 换算得 $\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$，过驱动电压为 $0.456\ \mathrm{V}$，故 $V_{SG5}=1.256\ \mathrm{V}$。平衡时 $V_{SD5}\approx 1.028\ \mathrm{V}$，满足饱和条件。按表 2.1 给出的 $\lambda_p=0.2\ \mathrm{V^{-1}}$ 计入沟道长度调制修正，一次近似与联立 $M_3$、$M_5$ 自洽求解均给出 $V_b\approx 1.78\ \mathrm{V}$。

## 评分说明

- +2：$1.74\ \mathrm{V}$（±$0.02\ \mathrm{V}$），或说明沟道长度调制修正并得出约 $1.78\ \mathrm{V}$。
- +1：方法正确，只有小的数值误差（±$0.05\ \mathrm{V}$）。
- 0：求得 $V_{SG5}=1.256\ \mathrm{V}$，并将其当作对地栅极偏置。
- -2（当作确定结论时）：使用 NMOS 参数，将 $I_{D5}$ 取为 $0.5$ 或 $0.1\ \mathrm{mA}$，或给出 $V_b=V_{DD}-|V_{TH}|$。
