$\Delta\phi = 2\pi\dfrac{\Delta I}{I_{D3}}\dfrac{T_P}{T_{in}} \approx 2\pi\dfrac{\Delta I}{I_P}\dfrac{T_P}{T_{in}}$，相当于时间偏移 $\Delta t = T_P\,\Delta I/I_{D3} \approx T_P\,\Delta I/I_P$。

- 脉冲对齐时（波形 (a)），每个周期内都有净电流 $\Delta I$ 流过 $T_P$ 的时间，因此 $V_{cont}$ 每个周期缓慢上升 $\Delta I\,T_P/C$。这不是稳态。
- 锁定时 $V_{cont}$ 的平均值必须保持不变，因此每个周期的净电荷必须为零。环路会移动相位，使较弱的（DOWN）支路的脉冲提前 $\Delta t$ 开始。
- 于是 DOWN 电流流过 $T_P + \Delta t$ 的时间，而 UP 电流只在重叠时间 $T_P$ 内流动。在波形 (b) 中，净电流先在 $\Delta t$ 内为 $-I_{D3}$，然后在 $T_P$ 内为 $+\Delta I$。
- 电荷平衡：$|I_{D4}|T_P = I_{D3}(T_P + \Delta t)$，因此 $I_{D3}\Delta t = \Delta I\,T_P$，$\Delta t = T_P\,\Delta I/I_{D3}$。相位偏移为 $\Delta\phi = 2\pi\Delta t/T_{in}$。
- DOWN 脉冲由来自压控振荡器（VCO）的反馈边沿启动，因此该边沿比参考边沿超前 $\Delta t$。
- 时间偏移 $\Delta t$ 正比于复位脉冲宽度 $T_P$（而非 $T_{in}$），因此相位偏移 $\Delta\phi$ 正比于 $T_P/T_{in}$。缩短 $T_P$ 可以减小 $\Delta\phi$，但 $T_P$ 必须足够长，以避免死区（dead zone）。
- $V_{cont}$ 在每个周期内仍有周期性的纹波（先下凹 $I_{D3}\Delta t/C$，再斜坡式回升等量的 $\Delta I\,T_P/C$）。

## 评分说明

+2：指出锁定时每个周期的净电荷为零，并得到 $\Delta\phi = 2\pi(\Delta I/I_P)(T_P/T_{in})$，分母取 $I_{D3}$ 或标称值 $I_P$ 均可（改用角度制 $360^\circ$ 表示，或写出时间偏移 $\Delta t = T_P\,\Delta I/I_{D3}$ 并给出乘以 $2\pi/T_{in}$ 的换算均等价）。不要求指明哪路输入超前。波形 (b) 中 $\overline{Q_A}$ 和 $Q_{B\Delta}$ 的边沿先后顺序与电流波形相反（原书如此）；按电流波形（DOWN 支路先导通）推导或指出该图不一致均算正确。+1：电荷平衡推导正确，但最终结果只写到时间偏移 $\Delta t$ 而未换算为相位。0：电荷平衡建立正确（得到 $\Delta t = T_P\,\Delta I/I_{D3}$ 或 $T_P\,\Delta I/I_P$），但时间换算为相位时出现笔误（例如弧度制漏写 $2\pi$，或除以 $T_P$ 而非 $T_{in}$）；或仅给出正确最终结果而缺少推导依据。-2（作为事实断言）：在缺乏有效基于 $T_P$ 的电荷平衡推导下声称相位偏移与 $T_P$ 无关（例如直接断言 $\Delta\phi = 2\pi\,\Delta I/I_P$），声称相位偏移随 $T_{in}$ 增大（或时间偏移正比于 $\Delta I\cdot T_{in}$），或以 PFD 会对齐边沿为由断言偏移为零。
