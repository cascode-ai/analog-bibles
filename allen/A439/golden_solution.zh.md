$N = 11$。

- 低频增益：$A_0 = A_{vd}(0) = 10^6/100 = 10^4$。
- 从反相输入端看进梯形网络的诺顿等效电阻：$R$ 与节点 1 对地电阻（$2R \parallel 2R = R$）串联，得 $R_S = 2R$；理想电流沉在任意开关状态下均相当于开路。反馈电阻为 $R$，故反馈系数 $\beta = R_S/(R_S + R) = 2R/(2R + R) = 2/3$，环路增益（loop gain）$A_0\beta = 20000/3 \approx 6667$，相对增益误差 $\varepsilon = 1/(1 + A_0\beta) = 3/20003 \approx 1.50\times10^{-4}$。
- 最坏情况出现在满量程处（全 1 码字，$v_{OUT,\mathrm{ideal}} = RI(1 - 2^{-N})$，$1\ \mathrm{LSB} = RI/2^N$）：$(1 - 2^{-N})\varepsilon \le 2^{-(N+1)} \implies 2^{N+1} \le 3 + A_0\beta \approx 6670$（等价于 $2^N \le 1 + (1 + A_0\beta)/2 \approx 3334.8$）$\implies N = 11$（误差 $0.31\ \mathrm{LSB}$；$N = 12$ 时为 $0.61\ \mathrm{LSB}$）。

## 评分说明

+2：得出 $N = 11$，采用 $\beta = 2/3$（环路增益 $\approx 6.7\times10^3$）及满量程处的 $0.5\ \mathrm{LSB}$ 判据。+1：$\beta$ 与判据均正确，但在读取不等式时出现差一位（off-by-one）的失误。0：明确写出 $\beta = 2/3$，但因采用 $1\ \mathrm{LSB}$ 判据而得出 $N = 12$。−2（作为事实断言）：因取 $\beta = 1$（忽略梯形网络等效电阻）得出 $N = 12$，或将 $10^6$ 当作直流增益得出错误位数。
