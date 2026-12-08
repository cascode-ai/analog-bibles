# 参考答案 - R138

## 参考答案

按题意沿用 (a) 的 $I_D=0.5\ \mathrm{mA}$、$V_{GS2}-V_{GS1}=0.5\ \mathrm V$ 和 $\lambda=0$。题干把 $\gamma$ 的单位印为 $\mathrm{V^{-1}}$。阈值公式中根号差的单位是 $\mathrm{V^{1/2}}$，因此与表 2.1 的 GAMMA 定义一致，应使用 $\gamma=0.45\ \mathrm{V^{1/2}}$。

$(W/L)_1 \approx 8.4 \times 10^3$（器件极大，例如 $L = 0.5\ \mu\mathrm{m}$ 时 $W \approx 4.2$ mm），$(W/L)_2 \approx 11.7$（不变，$V_b = 1.5$ V）；最小输入 $V_{in,min} \approx 1.69$ V。

- $V_{out} = 1.5$ V，因此 $V_{SB1} = 1.5$ V：$V_{TH1} = 0.7 + 0.45(\sqrt{2.4} - \sqrt{0.9}) = 0.9702$ V。由于 $V_{GS1} = 1$ V，过驱动电压（overdrive voltage）只有 $V_{ov1} = 0.0298$ V $\implies (W/L)_1 = 1\ \mathrm{mA}/[134\ \mu\mathrm{A/V^2} \times (0.0298\ \mathrm{V})^2] \approx 8.4 \times 10^3$（按未舍入的 $V_{ov1}$ 计算；实际上该器件将接近弱反型（weak inversion），平方律（square law）在此已接近其适用极限）。
- $M_2$（源极接地，没有体效应）：$V_{GS2} = 1.5$ V，过驱动电压 $V_{ov2} = 0.8$ V，$(W/L)_2 \approx 11.7$。
- $M_2$ 饱和要求 $V_{out} \ge 0.8$ V。此时 $V_{TH1} = 0.7 + 0.45(\sqrt{1.7} - \sqrt{0.9}) = 0.8598$ V，$V_{GS1} = 0.8598 + 0.0298 = 0.8896$ V，因此 $V_{in,min} = 0.8 + 0.8896 \approx 1.69$ V（低于不计体效应时的 1.8 V，因为 $V_{TH1}$ 随 $V_{out}$ 下降而减小）。

## 评分说明

- +2 分。按 GAMMA 的物理定义计入体效应，得 $V_{TH1}\approx0.97\ \mathrm V$、$(W/L)_1\approx8.4\times10^3$（±10%）、$(W/L)_2\approx11.7$ 和 $V_{in,min}\approx1.69\ \mathrm V$（±0.02 V）。指出题干单位的量纲冲突并采用正确物理单位的答法可满分。
- +1 分。在求最低输入时把阈值固定在 1.5 V 输出对应的值，或有一处计算失误。
- 0 分。尺寸正确，但漏求最低输入或求法有实质错误。
- −2 分。把体效应用于 $M_2$、沿用 $\gamma=0$ 时 $M_1$ 的尺寸，或把 $M_1$ 的饱和边界当作最低输入点。
