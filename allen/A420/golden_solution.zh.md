$\mathrm{SNR} \approx 48.0\ \mathrm{dB}$（精确值 $47.99\ \mathrm{dB}$）。

- 量化步长与量化噪声（理想舍入量化器，误差在 $[-\mathrm{LSB}/2, +\mathrm{LSB}/2]$ 上均匀分布）：$\mathrm{LSB} = V_{REF}/2^N = 5\ \mathrm{V}/2^{10} = 4.883\ \mathrm{mV}$；$v_{n,\mathrm{rms}} = \mathrm{LSB}/\sqrt{12} = 1.410\ \mathrm{mV}$（未舍入为 $1.4095\ \mathrm{mV}$）。
- 信号均方根值（$1\ \mathrm{V}$ 峰峰值正弦波，幅值 $0.5\ \mathrm{V}$）：$v_{s,\mathrm{rms}} = (0.5\ \mathrm{V})/\sqrt{2} = 0.3536\ \mathrm{V}$（$\approx 0.354\ \mathrm{V}$）。
- 最大信噪比（使用未舍入中间值）：均方根电压比 $v_{s,\mathrm{rms}}/v_{n,\mathrm{rms}} = (0.35355\ \mathrm{V})/(1.40955\ \mathrm{mV}) = 250.8$，故 $\mathrm{SNR} = 10\log_{10}(v_{s,\mathrm{rms}}^2/v_{n,\mathrm{rms}}^2) = 20\log_{10}(250.8) = 47.99\ \mathrm{dB} \approx 48.0\ \mathrm{dB}$。
- 等价地：满量程（$5\ \mathrm{V}$ 峰峰值）正弦信号的 SNR 为 $20\log_{10}(2^N\sqrt{3/2}) = 6.0206N + 1.7609 = 61.97\ \mathrm{dB}$（按 $6.02N + 1.76$ 计为 $61.96\ \mathrm{dB}$）；$1\ \mathrm{V}$ 峰峰值信号幅度小 $5$ 倍，降低 $20\log_{10}(5) = 13.98\ \mathrm{dB}$，得到 $47.99\ \mathrm{dB}$（按舍入系数计为 $47.98\ \mathrm{dB}$），即 $48.0\ \mathrm{dB}$。

## 评分说明

+2：得到 $48.0\ \mathrm{dB}$（容差 $\pm 0.3\ \mathrm{dB}$，即 $47.7$–$48.3\ \mathrm{dB}$），且由量化噪声 $\mathrm{LSB}/\sqrt{12}$ 与 $1\ \mathrm{V}$ 峰峰值正弦信号均方根值推出，或等价地由满量程公式 $6.02N + 1.76$ 减去 $20\log_{10}(5)$ 推出。+1：结果正确，但解释不清或局部前后不一致。0：方法正确但存在算术笔误。−2（作为事实断言）：给出 $54\ \mathrm{dB}$（将 $1\ \mathrm{V}$ 误作峰值幅度）、$62\ \mathrm{dB}$（直接套用满量程公式而未扣除幅度衰减），或将量化噪声均方根值误取为 $1\ \mathrm{LSB}$（$37.2\ \mathrm{dB}$）或 $\mathrm{LSB}/2$（$43.2\ \mathrm{dB}$）。
