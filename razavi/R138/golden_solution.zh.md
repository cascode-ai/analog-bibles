$(W/L)_1 \approx 8.4 \times 10^3$（器件极大，例如 $L = 0.5\ \mu\mathrm{m}$ 时 $W \approx 4.2$ mm），$(W/L)_2 \approx 11.7$（不变，$V_b = 1.5$ V）；最小输入 $V_{in,min} \approx 1.69$ V。

- $V_{out} = 1.5$ V，因此 $V_{SB1} = 1.5$ V：$V_{TH1} = 0.7 + 0.45(\sqrt{2.4} - \sqrt{0.9}) = 0.9702$ V。由于 $V_{GS1} = 1$ V，过驱动电压（overdrive voltage）只有 $V_{ov1} = 0.0298$ V $\implies (W/L)_1 = 1\ \mathrm{mA}/[134\ \mu\mathrm{A/V^2} \times (0.0298\ \mathrm{V})^2] \approx 8.4 \times 10^3$（按未舍入的 $V_{ov1}$ 计算；实际上该器件将接近弱反型（weak inversion），平方律（square law）在此已接近其适用极限）。
- $M_2$（源极接地，没有体效应）：$V_{GS2} = 1.5$ V，过驱动电压 $V_{ov2} = 0.8$ V，$(W/L)_2 \approx 11.7$。
- $M_2$ 饱和要求 $V_{out} \ge 0.8$ V。此时 $V_{TH1} = 0.7 + 0.45(\sqrt{1.7} - \sqrt{0.9}) = 0.8598$ V，$V_{GS1} = 0.8598 + 0.0298 = 0.8896$ V，因此 $V_{in,min} = 0.8 + 0.8896 \approx 1.69$ V（低于不计体效应时的 1.8 V，因为 $V_{TH1}$ 随 $V_{out}$ 下降而减小）。
