所有电容都必须增大到原来的 4 倍。
- $kT/C$ 噪声：$\overline{v_n^2} = kT/C$，因此 $v_{n,rms} = \sqrt{kT/C}$（对于开关电容放大器，当所有电容按同一因子缩放时，总输出 $kT/C$ 类噪声按 $\overline{v_{n,out}^2} \propto kT/C$ 缩放）。
- 要使 $v_{n,rms}$ 减半，须使 $\overline{v_n^2}$ 减小到原来的 $1/4$，因此 $C \times 4$（采样电容、反馈电容和负载电容均同比例增大）。各电容的比值保持不变，因而闭环增益（closed-loop gain）和反馈系数（feedback factor）也保持不变。

## 评分说明

- +2：得出所有电容增大到原来的 4 倍（$C \times 4$），并由 $\overline{v_n^2} = kT/C$（或 $v_{n,rms} = \sqrt{kT/C}$）以及均方根噪声电压减半的要求推导得出。
- +1：得出正确的 $C \times 4$ 缩放倍数，但推导薄弱或不完整。
- 0：明确写出正确的 $kT/C$ 关系（$\overline{v_n^2} = kT/C$ 或 $v_{n,rms} = \sqrt{kT/C}$）且缩放方向正确（增大电容），但在求解缩放倍数时出现代数或算术失误（例如得到 $C \times 2$ 或 $C \times \sqrt{2}$）。
- -2（作为事实断言）：在未给出正确 $kT/C$ 关系的情况下直接断言 $C \times 2$ 或 $C \times \sqrt{2}$（例如将均方根噪声电压误当作 $\propto 1/C$，噪声模型错误），或断言应减小电容（例如 $C / 2$ 或 $C / 4$）。
