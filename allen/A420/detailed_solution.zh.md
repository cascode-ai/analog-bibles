# 详细步骤 - A420

理想 DAC 不引入热噪声、谐波失真或非线性误差（INL 与 DNL 均为零），其唯一误差来源是量化误差，因此信噪量化比即代表可达到的最大信噪比（SNR）。以分贝表示时，$\mathrm{SNR} = 10\log_{10}(P_s / P_n) = 20\log_{10}(v_{s,\mathrm{rms}} / v_{n,\mathrm{rms}})$，其中 $P_s$ 和 $P_n$ 分别为信号功率与量化噪声功率。由于该 $1\ \mathrm{V}$ 峰峰值正弦波只占用了 $5\ \mathrm{V}$ 满量程范围的五分之一，其 SNR 低于教材中的满量程数值。

### 第 1 步 — 量化步长与量化噪声（quantization noise）均方根值

对于满量程范围 $V_{REF} = 5\ \mathrm{V}$、位数 $N = 10$ 的理想 DAC，量化步长（$1\ \mathrm{LSB}$）为

$$
\mathrm{LSB} = \frac{V_{REF}}{2^N} = \frac{5\ \mathrm{V}}{2^{10}} = \frac{5\ \mathrm{V}}{1024} = 4.8828\ \mathrm{mV} \approx 4.883\ \mathrm{mV}.
$$

该 $1\ \mathrm{V}$ 峰峰值正弦波（在 $0$–$5\ \mathrm{V}$ 输出范围内适当施加直流偏置以避免削波）跨越 $1\ \mathrm{V}/\mathrm{LSB} \approx 204.8$ 个量化台阶。由于信号跨越大量量化电平，舍入量化误差 $e$ 可较好地建模为在 $[-\mathrm{LSB}/2, +\mathrm{LSB}/2]$ 上均匀分布、均值为零且与信号不相关的随机变量，其概率密度为 $p(e) = 1/\mathrm{LSB}$。误差的均方值为

$$
v_{n,\mathrm{rms}}^2 = \frac{1}{\mathrm{LSB}}\int_{-\mathrm{LSB}/2}^{+\mathrm{LSB}/2} e^2\,de = \frac{\mathrm{LSB}^2}{12},
$$

因此量化噪声电压的均方根值为

$$
v_{n,\mathrm{rms}} = \frac{\mathrm{LSB}}{\sqrt{12}} = \frac{4.88281\ \mathrm{mV}}{\sqrt{12}} = 1.40955\ \mathrm{mV} \approx 1.410\ \mathrm{mV}.
$$

### 第 2 步 — 信号均方根值

$1\ \mathrm{V}$ 峰峰值正弦信号的峰值幅度为 $A = V_{pp}/2 = 0.5\ \mathrm{V}$（将正弦波置于 $[0, V_{REF}]$ 区间内所需的直流偏置不贡献交流信号功率）：

$$
v_{s,\mathrm{rms}} = \frac{A}{\sqrt{2}} = \frac{0.5\ \mathrm{V}}{\sqrt{2}} = 0.35355\ \mathrm{V} \approx 0.354\ \mathrm{V}.
$$

### 第 3 步 — 最大信噪比

使用未舍入的中间值计算功率比 $P_s/P_n = (v_{s,\mathrm{rms}}/v_{n,\mathrm{rms}})^2$，均方根电压比为

$$
\frac{v_{s,\mathrm{rms}}}{v_{n,\mathrm{rms}}}
= \frac{V_{pp}/(2\sqrt{2})}{(V_{REF}/2^N)/\sqrt{12}}
= \frac{V_{pp}}{V_{REF}}\cdot 2^N\sqrt{\frac{3}{2}}
= \frac{1\ \mathrm{V}}{5\ \mathrm{V}}\cdot 1024\sqrt{1.5}
= \frac{0.35355\ \mathrm{V}}{1.40955\ \mathrm{mV}}
= 250.8.
$$

换算为分贝得

$$
\mathrm{SNR}
= 10\log_{10}\left(\frac{v_{s,\mathrm{rms}}^2}{v_{n,\mathrm{rms}}^2}\right)
= 20\log_{10}\left(\frac{v_{s,\mathrm{rms}}}{v_{n,\mathrm{rms}}}\right)
= 20\log_{10}(250.8)
= 47.99\ \mathrm{dB} \approx 48.0\ \mathrm{dB}.
$$

### 第 4 步 — 用满量程公式验证

满量程正弦波（$V_{pp} = V_{REF} = 5\ \mathrm{V}$）的最大信噪比为

$$
\mathrm{SNR}_{\mathrm{FS}}
= 20\log_{10}\left(2^N\sqrt{\frac{3}{2}}\right)
= 6.0206N + 1.7609
= 61.97\ \mathrm{dB}
$$

（若采用教材常用的两位小数近似式 $6.02(10) + 1.76$，则为 $61.96\ \mathrm{dB}$）。由于实际 $1\ \mathrm{V}$ 峰峰值信号的幅度缩小为满量程的五分之一，其信号功率降低为原来的 $1/25$，对应损失 $20\log_{10}(5) = 13.98\ \mathrm{dB}$：

$$
\mathrm{SNR} = 61.97 - 13.98 = 47.99\ \mathrm{dB} \approx 48.0\ \mathrm{dB}
$$

（按 $6.02N + 1.76$ 计算则为 $61.96 - 13.98 = 47.98\ \mathrm{dB} \approx 48.0\ \mathrm{dB}$）。只用到五分之一的满量程范围，相当于浪费了 $\log_2(5) = 2.32 \approx 2.3$ 位有效分辨率。
