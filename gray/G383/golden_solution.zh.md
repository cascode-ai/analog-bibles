# 参考答案 - G383

$a_{dm} \approx -133$，$R_{od} \approx 267\ \mathrm{k\Omega}$，$a_{cm} \approx -1.96$（若取 $G_{mc} \approx 1/r_{o5h}$ 则 $\approx -1.98$），$R_{oc} \approx 396\ \mathrm{k\Omega}$，$G_{md} = 0.5\ \mathrm{mA/V}$，$G_{mc} \approx 4.95\ \mu\mathrm{A/V}$（若取 $G_{mc} \approx 1/r_{o5h}$ 则 $\approx 5\ \mu\mathrm{A/V}$）。
- T 形网络：串联电阻 $R_{od}/2 \approx 133\ \mathrm{k\Omega}$（各一个）；串联电压源 $a_{dm}v_{id}/2$，其中 $a_{dm} \approx -133$；并联电阻 $R_{oc}/2 - R_{od}/4 \approx 198.0 - 66.7 \approx 131\ \mathrm{k\Omega}$；并联电压源 $a_{cm}v_{ic}$，其中 $a_{cm} \approx -1.96$（取 $G_{mc} \approx 1/r_{o5h}$ 时 $\approx -1.98$）。
- π 形网络：每个输出端接并联电阻 $R_{oc} \approx 396\ \mathrm{k\Omega}$ 和并联电流源 $G_{mc}v_{ic}$（$G_{mc} \approx 4.95\ \mu\mathrm{A/V}$ 或 $\approx 5\ \mu\mathrm{A/V}$）；跨接电阻 $R_{od}\parallel(-2R_{oc}) \approx 266.7\parallel(-792.2) \approx 402\ \mathrm{k\Omega}$，与跨接电流源 $G_{md}v_{id}$（$G_{md} = 0.5\ \mathrm{mA/V}$）并联。

推导：$g_{m1} = 2I_{D1}/|V_{ov}| = 2(50\ \mu\mathrm{A})/0.1\ \mathrm{V} = 1\ \mathrm{mA/V}$，$r_{o1} = V_{An}/I_{D1} = 10\ \mathrm{V}/50\ \mu\mathrm{A} = 200\ \mathrm{k\Omega}$，$r_{o3} = |V_{Ap}|/|I_{D3}| = 20\ \mathrm{V}/50\ \mu\mathrm{A} = 400\ \mathrm{k\Omega}$，$r_{o5} = V_{An}/I_{D5} = 10\ \mathrm{V}/100\ \mu\mathrm{A} = 100\ \mathrm{k\Omega}$，共模半边电路尾电阻 $r_{o5h} = 2r_{o5} = 200\ \mathrm{k\Omega}$。
- 差模：$R_{od}/2 = r_{o1}\parallel r_{o3} = 400/3\ \mathrm{k\Omega} \approx 133\ \mathrm{k\Omega}$（$R_{od} \approx 267\ \mathrm{k\Omega}$），$a_{dm} = -g_{m1}(r_{o1}\parallel r_{o3}) = -400/3 \approx -133$，$G_{md} = g_{m1}/2 = 0.5\ \mathrm{mA/V}$。
- 共模：$R_{o(\mathrm{down})} = r_{o1}(1 + g_{m1}r_{o5h}) + r_{o5h} = 40.4\ \mathrm{M\Omega}$（$\approx g_{m1}r_{o1}r_{o5h} = 40\ \mathrm{M\Omega}$），$R_{oc} = R_{o(\mathrm{down})}\parallel r_{o3} \approx 396\ \mathrm{k\Omega}$；$G_{mc} = g_{m1}/(1 + g_{m1}r_{o5h} + r_{o5h}/r_{o1}) \approx 4.95\ \mu\mathrm{A/V}$（$\approx 1/r_{o5h} = 5\ \mu\mathrm{A/V}$）；$a_{cm} = -G_{mc}R_{oc} \approx -1.96$（取 $G_{mc} \approx 1/r_{o5h}$ 时 $\approx -R_{oc}/r_{o5h} \approx -1.98$）。

## 评分说明

- +2：$a_{dm} \approx -133$、$R_{od} \approx 267\ \mathrm{k\Omega}$、$a_{cm} \approx -1.95$ 至 $-2.0$、$R_{oc} \approx 390$–$400\ \mathrm{k\Omega}$、$G_{md} = 0.5\ \mathrm{mA/V}$、$G_{mc} \approx 4.95$–$5\ \mu\mathrm{A/V}$，且导出网络元件值（T 形并联电阻 $\approx 131\ \mathrm{k\Omega}$、π 形跨接电阻 $\approx 402\ \mathrm{k\Omega}$）均在 $\pm 5\%$ 以内。
- +1：六个模型参数均正确，但有一项网络元件遗漏或算术疏漏。
- 0：差模部分正确而共模部分错误，或相反。
- -2（将错误结论当作确定结果）：$g_{m1}$ 差 2 倍（例如漏掉 $g_m = 2I_D/|V_{ov}|$ 中的因子 2 得 $0.5\ \mathrm{mA/V}$）、取 $G_{md} = g_{m1}$、计算 $a_{cm}$ 时未计入尾电流源退化电阻，或取 $R_{oc} = r_{o1}\parallel r_{o3}$。
