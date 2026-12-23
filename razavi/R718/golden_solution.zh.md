$M \approx 1.85\ \mathrm{nH}$。

- 镜像法（image theory）：对于 $h = 5\ \mathrm{mm}$、$d = 1\ \mathrm{mm}$、$\ell = 4\ \mathrm{mm}$，理想导电地平面使每根导线的返回电流路径等效为位于地平面下方深度 $h$ 处、承载相反电流的镜像导线。单位长度互感为 $M' = \frac{\mu_0}{2\pi}\ln\frac{\sqrt{d^2 + (2h)^2}}{d} = \frac{\mu_0}{4\pi}\ln\!\left[1 + \left(\frac{2h}{d}\right)^2\right]$，其中 $\mu_0/(4\pi) = 0.1\ \mathrm{nH/mm}$。
- $M' = 0.1\ln(1 + 10^2)\ \mathrm{nH/mm} = 0.1\ln(101)\ \mathrm{nH/mm} \approx 0.4615\ \mathrm{nH/mm}$。
- $M = M'\ell = (0.1\ \mathrm{nH/mm})\ln(101) \times 4\ \mathrm{mm} \approx 1.846\ \mathrm{nH} \approx 1.85\ \mathrm{nH}$（采用 $2h \gg d$ 近似 $M' \approx 0.2\ln(2h/d)\ \mathrm{nH/mm}$ 时为 $1.84\ \mathrm{nH}$）。

## 评分说明

+2：$1.85\ \mathrm{nH}$（$\pm 5\%$），由地平面上方双导线公式 $M' = 0.1\ln[1 + (2h/d)^2]\ \mathrm{nH/mm}$（$1.846\ \mathrm{nH} \approx 1.85\ \mathrm{nH}$）或其 $2h \gg d$ 近似式 $M' \approx 0.2\ln(2h/d)\ \mathrm{nH/mm}$（$1.842\ \mathrm{nH} \approx 1.84\ \mathrm{nH}$）得出。

+1：公式正确但存在轻微算术疏漏。

0：无视题目忽略端部效应的要求而采用含镜像返回的有限长（Neumann 型）计算（$\approx 0.89\ \mathrm{nH} \approx 0.9\ \mathrm{nH}$），或仅算出正确的单位长度互感（$0.46\ \mathrm{nH/mm}$）而忘记乘以 $4\ \mathrm{mm}$ 长度。

-2（当作正确结论给出）：忽略地平面而直接用自由空间公式作答；将 $h$ 与 $d$ 互换（得到 $M' = 0.1\ln[1 + (2d/h)^2] \approx 0.0148\ \mathrm{nH/mm}$，$M \approx 0.059\ \mathrm{nH}$）或把比值 $2h/d$ 取倒数（得到 $M' = 0.1\ln[1 + (d/(2h))^2] \approx 0.0010\ \mathrm{nH/mm}$，$M \approx 0.0040\ \mathrm{nH}$）；或误用自感公式计算互感。
