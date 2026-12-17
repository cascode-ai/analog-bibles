# 标准答案 - A032

## 参考答案

$f_{\max} \approx 1.59$ MHz（$1.587$ MHz），$f_{\min} \approx 0.70$ MHz（$0.699$ MHz）。

- 比例关系：$f_{-3\mathrm{dB}} = 1/(2\pi RC)$，版图几何尺寸固定（$R = N R_\square$，$C = A_C C_A$），故 $f_{-3\mathrm{dB}} = f_{\mathrm{nom}}(R_{\mathrm{nom}}/R)(C_{\mathrm{nom}}/C)$，其中 $f_{\mathrm{nom}} = 1$ MHz，$R \in [0.7, 1.3]R_{\mathrm{nom}}$（$\pm 30\%$），$C \in [0.9, 1.1]C_{\mathrm{nom}}$（$\pm 10\%$）。
- 最高 $-3$ dB 频率（两者均取下限，$R = 0.7R_{\mathrm{nom}}$，$C = 0.9C_{\mathrm{nom}}$）：$f_{\max} = 1\ \mathrm{MHz}/(0.7\times 0.9) = 1\ \mathrm{MHz}/0.63 = 1.587\ \mathrm{MHz} \approx 1.59$ MHz。
- 最低 $-3$ dB 频率（两者均取上限，$R = 1.3R_{\mathrm{nom}}$，$C = 1.1C_{\mathrm{nom}}$）：$f_{\min} = 1\ \mathrm{MHz}/(1.3\times 1.1) = 1\ \mathrm{MHz}/1.43 = 0.699\ \mathrm{MHz} \approx 0.70$ MHz。

## 评分说明

+2：得出 1.59 MHz（$\pm 2\%$）和 0.70 MHz（$\pm 2\%$），并指明对应的最坏容差组合（两者均取下限 / 两者均取上限）。+1：容差组合正确但有一处算术笔误，或仅给出 1.6 MHz 和 0.7 MHz 而未说明由哪组容差极值产生。0：仅计入单个元件的容差（例如仅计电阻得出 $\approx 1.43$ 和 $0.77$ MHz），或推理方向正确但将容差线性相加（按 $\pm 40\%$ 得出 $\approx 1.67$ 和 $0.71$ MHz，或 $1.4$ 和 $0.6$ MHz）。−2（作为事实断言）：将最高频率归因于 $R$、$C$ 取上限，或认为两者容差相互抵消（两个极值均约 1 MHz）。
