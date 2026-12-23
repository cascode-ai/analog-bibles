$G_m$ 必须增大到原来的 4 倍。
- 只有 $kT/C$ 噪声时，要使均方根（rms）噪声电压减半需要 $C \times 4$（$v_{n,rms} = \sqrt{kT/C}$，故 $\overline{v_n^2} = kT/C$ 须减小到原来的 $1/4$）。
- 只有当 $G_m$ 按同一因子增大时，小信号时间常数 $\tau \propto C/G_m$ 才能保持不变：$G_m \times 4$。

## 评分说明

- +2：得出 $G_m \times 4$，并由 $kT/C$ 噪声要求（$v_{n,rms} \propto \sqrt{kT/C}$）推导出 $C \times 4$。
- +1：得出 $G_m \times 4$，但直接断言 $C \times 4$ 而未加以推导。
- 0：正确写出 $v_{n,rms} = \sqrt{kT/C}$（或 $\overline{v_n^2} = kT/C$）但在求解缩放因子时出现算术失误（例如得到 $C \times 2$），随后将 $G_m$ 按同一因子缩放；或由 $kT/C$ 噪声正确推导出 $C \times 4$，但未完成 $G_m$ 缩放的求解。
- -2（作为事实断言）：断言 $G_m$ 不变或减小；或在未给出正确 $kT/C$ 关系的情况下直接断言 $C \times 2$ 从而 $G_m \times 2$（将噪声电压误当作 $\propto 1/C$，噪声模型错误）。
