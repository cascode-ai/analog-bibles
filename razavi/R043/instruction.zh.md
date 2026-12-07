对于一个工作在饱和区、$W=50\ \mu\mathrm{m}$、$L=0.5\ \mu\mathrm{m}$ 的 NMOS 器件，计算其所有电容。假设源/漏区的最小（横向）尺寸为 $1.5\ \mu\mathrm{m}$，并且器件按图 2.33(b) 所示方式折叠。若漏极电流为 $1\ \mathrm{mA}$，其 $f_T$ 是多少？

### 教材共用条件

除非另有说明，本章习题使用表 2.1 的器件数据，必要时取 $V_{DD}=3\ \mathrm{V}$。

| 参数 | NMOS（表 2.1） | 含义 |
| --- | --- | --- |
| LEVEL | 1 | SPICE 模型级别 |
| VTO | $0.7\ \mathrm{V}$ | $V_{SB}=0$ 时的阈值电压 |
| GAMMA | $0.45\ \mathrm{V}^{1/2}$ | 体效应系数 |
| PHI | $0.9\ \mathrm{V}$ | $2\Phi_F$ |
| NSUB | $9\times10^{14}\ \mathrm{cm}^{-3}$ | 衬底掺杂浓度 |
| LD | $0.08\times10^{-6}\ \mathrm{m}$ | 源／漏侧向扩散长度 |
| UO | $350\ \mathrm{cm}^2/(\mathrm{V}\cdot\mathrm{s})$ | 沟道迁移率 |
| LAMBDA | $0.1\ \mathrm{V}^{-1}$ | 沟道长度调制系数 |
| TOX | $9\times10^{-9}\ \mathrm{m}$ | 栅氧化层厚度 |
| PB | $0.9\ \mathrm{V}$ | 源／漏结内建电势 |
| CJ | $0.56\times10^{-3}\ \mathrm{F/m}^2$ | 源／漏结底面单位面积电容 |
| CJSW | $0.35\times10^{-11}\ \mathrm{F/m}$ | 源／漏结侧壁单位长度电容 |
| MJ | $0.45$ | CJ 公式中的指数 |
| MJSW | $0.2$ | CJSW 公式中的指数 |
| CGDO | $0.4\times10^{-9}\ \mathrm{F/m}$ | 单位宽度的栅漏交叠电容 |
| JS | $1.0\times10^{-8}\ \mathrm{A/m}^2$ | 源／漏单位面积漏电流 |
