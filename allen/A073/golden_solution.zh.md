$$\frac{v_{out}}{v_{in}}(j\omega) = \frac{1}{1 + j f / f_{-3\mathrm{dB}}}, \qquad f_{-3\mathrm{dB}} \approx 8.44\ \mathrm{MHz}\quad (r_{ON} \approx 9.43\ \mathrm{k\Omega}).$$

- **工作点与阈值电压：** 2 pF 负载不取直流电流，故 $I_D = 0$、$V_{DS} = 0$（非饱和区），且 $V_{SB} = V_{DC} = 3\ \mathrm{V}$。计入体效应后，$V_T = 0.7 + 0.4(\sqrt{3.7} - \sqrt{0.7}) = 1.135\ \mathrm{V}$。栅极接 $4.5\ \mathrm{V}$ 时，$V_{GS} = 4.5 - 3 = 1.5\ \mathrm{V}$，过驱动电压 $V_{GS} - V_T = 0.365\ \mathrm{V} > 0$（栅极接 $5\ \mathrm{V}$ 时为 $0.865\ \mathrm{V}$）。
- **导通电阻与转折频率：** 使用未舍入中间值（$V_{GS} - V_T = 0.36525\ \mathrm{V}$）计算，
  $$r_{ON} = \frac{1}{K'(W/L)(V_{GS} - V_T)} = \frac{1}{(110\ \mu\mathrm{A/V^2})(2.64)(0.36525\ \mathrm{V})} = 9.43\ \mathrm{k\Omega},$$
  $$f_{-3\mathrm{dB}} = \frac{1}{2\pi r_{ON} C_L} = \frac{1}{2\pi (9.428\ \mathrm{k\Omega})(2\ \mathrm{pF})} = 8.44\ \mathrm{MHz}$$
  （等价地，$20\ \mathrm{MHz} \times 0.36525 / 0.86525 = 8.44\ \mathrm{MHz}$，频率降低为原来的 $1/2.37$）。
- **伯德图：** 幅频特性在 $8.44\ \mathrm{MHz}$ 之前保持 $0\ \mathrm{dB}$ 平坦（在 $8.44\ \mathrm{MHz}$ 处精确为 $-3.0\ \mathrm{dB}$），此后以 $-20\ \mathrm{dB}$/十倍频程下降（$84.4\ \mathrm{MHz}$ 处为 $-20\ \mathrm{dB}$，$169\ \mathrm{MHz}$ 处为 $-26\ \mathrm{dB}$）；渐近线相当于原 $20\ \mathrm{MHz}$ 曲线沿频率轴向左平移 $2.37$ 倍。相频特性从 $0^\circ$ 变化到 $-90^\circ$，在 $8.44\ \mathrm{MHz}$ 处为 $-45^\circ$。

![伯德幅频图：8.44 MHz 以下为 0 dB，转折频率处 −3 dB，之后以 −20 dB/十倍频程下降，84.4 MHz 处为 −20 dB；虚线为原 20 MHz 渐近线](/q/A073/solution-curves.zh.svg)

![伯德相频图：相位从 0° 变到 −90°，在 8.44 MHz 处为 −45°；虚线为原 20 MHz 响应](/q/A073/solution-phase.zh.svg)

## 评分说明

+2：正确写出单极点传递函数 $v_{out}/v_{in} = 1/(1 + j f/f_{-3\mathrm{dB}})$，计入体效应由减小的过驱动电压求得转折频率落在 $8.0$–$8.9\ \mathrm{MHz}$ 范围内（$r_{ON} \approx 9.43\ \mathrm{k\Omega}$），并画出伯德幅频草图（$f_{-3\mathrm{dB}}$ 以下 $0\ \mathrm{dB}$ 平坦，以上按 $-20\ \mathrm{dB}$/十倍频程下降；相频图 $0^\circ \to -90^\circ$、在 $f_{-3\mathrm{dB}}$ 处 $-45^\circ$ 为加分项，不作强制要求）。+1：单极点响应与转折频率正确，但遗漏伯德图或仅作粗略文字描述；或体效应与方法正确但有轻微算术/舍入笔误。0：忽略体效应（取 $V_T = V_{T0} = 0.7\ \mathrm{V}$，按 $0.8/1.3$ 过驱动比缩放得到 $f_{-3\mathrm{dB}} \approx 12.3\ \mathrm{MHz}$，或直接由 $r_{ON} \approx 4.30\ \mathrm{k\Omega}$ 算得 $\approx 18.5\ \mathrm{MHz}$），或算对 $r_{ON}$（$\approx 9.43\ \mathrm{k\Omega}$）但未给出频率响应。−2（作为事实断言）：得出高于 $20\ \mathrm{MHz}$ 的转折频率、认为低频（$0\ \mathrm{dB}$）增益发生变化、给出二阶滚降（$-40\ \mathrm{dB}$/十倍频程），或直接按栅压比 $4.5/5$ 缩放带宽（$18.0\ \mathrm{MHz}$）。
