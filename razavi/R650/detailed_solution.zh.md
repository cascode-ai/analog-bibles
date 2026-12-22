# 详细步骤 - R650

**思路。** 鉴相器（PD）的输出由携带相位误差的直流（缓变）部分，以及位于输入频率及其谐波处的高频分量组成。锁定时 VCO 需要一个稳定的控制电压，即一个必须经过环路滤波器传来的直流电平。高通滤波器恰好阻断了这个直流部分，却恰好让不需要的高频部分通过；线性化相位域模型也证实环路无法保持锁定，并阐明了实际有界鉴相器如何进入周跳状态。

### 第 1 步 — 环路中的信号

VCO 满足 $\omega_{out} = \omega_0 + K_{VCO}V_{cont}$，其中 $\omega_0$ 是其自由振荡频率（在 $V_{cont} = 0$ 时，或在滤波器的直流参考电平处）。鉴相器输出 $V_{PD}$ 包含：

- 一个**直流或缓变分量** $K_{PD}\Delta\phi$，它与相位误差 $\Delta\phi = \phi_{in} - \phi_{out}$ 成正比：这是有用的信息；
- **高频分量**，即位于输入频率或其谐波处的脉冲或纹波（对于异或鉴相器，是一个位于 $2\omega_{in}$ 的脉冲串，其占空比反映 $\Delta\phi$）：这是不需要的副产物。

### 第 2 步 — 锁定时 VCO 需要什么

锁定时（平均而言）$\omega_{out} = \omega_{in}$，这需要一个**恒定**的控制电压

$$V_{cont} = \frac{\omega_{in} - \omega_0}{K_{VCO}} ,$$

除非恰好 $\omega_{in} = \omega_0$，否则这是一个非零的直流电平。它唯一的来源是经过滤波器的鉴相器输出，因此滤波器必须让直流通过：鉴相器会稳定在某个相位误差上，使其平均输出恰好提供这一电平。

### 第 3 步 — 高通滤波器对直流的作用

高通滤波器的直流增益为零；以一阶高通滤波器为例，

$$H_{HPF}(s) = \frac{s}{s + \omega_H}, \qquad H_{HPF}(0) = 0.$$

在时域中，该滤波器满足 $\frac{dV_{cont}}{dt} + \omega_H V_{cont} = \frac{dV_{PD}}{dt}$。在 $[0, T]$ 上积分并除以 $T$，得到

$$\omega_H\,\frac{1}{T}\int_0^T V_{cont}(t)\,dt = \frac{V_{PD}(T) - V_{PD}(0) - \bigl(V_{cont}(T) - V_{cont}(0)\bigr)}{T} \xrightarrow{T \to \infty} 0$$

对**任意有界**的实际鉴相器波形 $V_{PD}(t)$ 均成立。因此，$V_{cont}$ 的长期平均值 $\overline{V_{cont}}$ 被钳定在滤波器的直流参考电平上（这里为 $0$），VCO 的**平均**频率保持在 $\omega_0$。恒定的鉴相器输出阶跃只会产生一个以时间常数 $1/\omega_H$ 衰减的暂态 $V_{cont}$ 校正。只要 $\omega_{in} \ne \omega_0$，环路就无法维持 $\omega_{out} = \omega_{in}$，因此既不能锁定，也不能跟踪输入频率。

### 第 4 步 — 由环路传递函数得到同样的结论

在线性化相位域模型中（围绕锁定点取 $V_{PD} = K_{PD}\Delta\phi$），VCO 是一个积分器，$\phi_{out}(s)/V_{cont}(s) = K_{VCO}/s$。采用高通滤波器时，环路增益为

$$G(s) = K_{PD}\cdot\frac{s}{s + \omega_H}\cdot\frac{K_{VCO}}{s} = \frac{K_{PD}K_{VCO}}{s + \omega_H}.$$

滤波器在原点处的零点**抵消了 VCO 的积分器**，使原本的 I 型环路退化为直流增益有限（$G(0) = K_{PD}K_{VCO}/\omega_H$）的 0 型环路。定义小信号频率偏移 $\Delta\omega_{in}(t) = \omega_{in}(t) - \omega_0 = d\phi_{in}/dt$ 与 $\Delta\omega_{out}(t) = \omega_{out}(t) - \omega_0 = d\phi_{out}/dt$，则闭环频率传递函数等于相位传递函数：

$$\frac{\Delta\omega_{out}(s)}{\Delta\omega_{in}(s)} = \frac{\phi_{out}(s)}{\phi_{in}(s)} = \frac{G(s)}{1 + G(s)} = \frac{K_{PD}K_{VCO}}{s + \omega_H + K_{PD}K_{VCO}} .$$

对于输入频率阶跃 $\Delta\omega$，线性化模型在稳态（$s \to 0$）给出

$$\Delta\omega_{out} = \frac{K_{PD}K_{VCO}}{\omega_H + K_{PD}K_{VCO}}\,\Delta\omega, \qquad \Delta\omega_{err} = \Delta\omega - \Delta\omega_{out} = \frac{\omega_H}{\omega_H + K_{PD}K_{VCO}}\,\Delta\omega \ne 0 .$$

这里非零的 $\Delta\omega_{out}$ 并不与第 3 步矛盾：它只是假设**无界**线性鉴相器的产物——在线性模型中，$\Delta\phi(t)$ 无限线性斜坡增长，高通滤波器对无限增长的斜坡 $V_{PD}(t) = K_{PD}\Delta\phi(t)$ 求微分化出一个恒定的 $V_{cont}(\infty) = K_{PD}\Delta\omega/(\omega_H + K_{PD}K_{VCO})$。正因为即使在线性模型下仍存在非零频率误差且相位误差无限增长，这反证了锁定状态不可能存在。在实际 PLL 中，$\Delta\phi(t)$ 很快超出鉴相器的有限线性范围并发生折返（**周跳 / cycle slipping**）；由于实际 $V_{PD}(t)$ 始终有界，第 3 步的结论成立，迫使 $\overline{V_{cont}} = 0$，VCO 的真实长期平均频率回落到 $\omega_0$（平均频率误差为完整的 $\Delta\omega$）。

即使恰好 $\omega_{in} = \omega_0$ 而仅存在较小的输入相位阶跃 $\Delta\phi_{in}$，该 0 型环路也会留下永久静态相位误差 $\Delta\phi_{err}(\infty) = \frac{\omega_H}{\omega_H + K_{PD}K_{VCO}}\Delta\phi_{in}$，同时 $V_{cont}(t)$ 以闭环时间常数 $1/(\omega_H + K_{PD}K_{VCO})$ 衰减回 $0$。相比之下，若采用单位直流增益的低通滤波器 $H_{LPF}(s) = \omega_L/(s + \omega_L)$，环路增益 $G_{LPF}(s) = \frac{K_{PD}K_{VCO}\omega_L}{s(s+\omega_L)}$ 保留了 VCO 积分器（直流环路增益为无穷大），对锁定范围内的 $\Delta\omega$ 稳态频率误差为零，仅需有限静态相位误差 $\Delta\phi(\infty) = \Delta\omega/(K_{PD}K_{VCO})$。

### 第 5 步 — 高通滤波器对高频分量的作用

环路滤波器的第二个任务是抑制鉴相器的高频分量。当 $\omega \gg \omega_H$（例如 $\omega_{in}$ 或 $2\omega_{in}$）时，$|H_{HPF}(j\omega)| \approx 1$，高通滤波器几乎不加衰减地将这些分量直接送到 $V_{cont}$，使 VCO 频率在输入频率或其谐波处受到强烈调制；即使 $\omega_{in} = \omega_0$，也会产生很大的纹波、参考边带（杂散）和抖动。即便把转折频率选得很高（$\omega_H \gg 2\omega_{in}$）也无法挽救环路，因为这只会对直流和低频造成更严重的衰减，依然阻断所需的直流控制电压。

### 结果

高通滤波器不能代替低通滤波器，因为：

1. **它阻断了有用信号。** 相位误差信息是鉴相器输出的直流（平均）分量 $K_{PD}\Delta\phi$。锁定时 VCO 需要稳定的控制电压 $(\omega_{in} - \omega_0)/K_{VCO}$，它必须经过滤波器传来。高通滤波器的直流增益为零，对任意有界鉴相器波形都会将 $\overline{V_{cont}}$ 钳定在参考电平上，使 VCO 平均频率停留在 $\omega_0$。从线性环路模型来看，滤波器在 $s = 0$ 处的零点抵消了 VCO 积分器，使直流环路增益有限并在模型中留下非零频率误差 $\Delta\omega\,\omega_H/(\omega_H + K_{PD}K_{VCO})$，将 $\Delta\phi$ 推离鉴相器线性区进入周跳，因此环路既不能锁定，也不能跟踪。
2. **它让不需要的信号通过。** 鉴相器的高频分量（位于 $\omega_{in}$ 或 $2\omega_{in}$ 处的纹波）不经衰减地到达 $V_{cont}$，调制 VCO 频率，产生很大的纹波、边带（杂散）和抖动。

**常见错误。** 只论证“鉴相器输出含有必须滤除的高频分量”。这只说明了为什么需要滤波器，而没有说明为什么必须是**低通**滤波器：高通滤波器所滤除的直流分量，正是锁定时决定 VCO 频率的量。

**常见错误。** 认为采用高通滤波器时环路仍能锁定，只是纹波更大或带宽不同。没有直流通路，VCO 的平均频率就无法离开 $\omega_0$，因此只要 $\omega_{in} \ne \omega_0$ 环路就会失锁。

**常见错误。** 认为相位信息由鉴相器的高频分量携带。那些只是副产物；相位误差体现在平均值中。
