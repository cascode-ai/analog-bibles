# 参考答案 - G401

差模：$\omega \approx 2.0 \times 10^8$ rad/s（≈ 32 MHz）。CMC：$\omega \approx 4.0 \times 10^8$ rad/s（≈ 64 MHz）。

- $g_{m1} = 0.8$ mA/V，$|a_{dm0}| = 88.9 \gg 1$：$\omega_{u,dm} \approx g_{m1}/C_{Ld} = 0.8\ \text{mA/V}/4\ \text{pF} = 2.0 \times 10^8$ rad/s。
- $g_{m5h} = g_{m5}/2 = 0.8$ mA/V，$|a_{cmc0}| \approx 198 \gg 1$：$\omega_{u,cmc} \approx g_{m5h}/C_{Lc} = 0.8\ \text{mA/V}/2\ \text{pF} = 4.0 \times 10^8$ rad/s（精确共源共栅值为 $3.98 \times 10^8$ rad/s）。
- 由于 $g_{m5h} = g_{m1}$ 而 $C_{Ld} = 2C_{Lc}$，CMC 通路的单位增益频率（unity-gain frequency）是差模通路的两倍。

## 评分说明

+2：差模 $2.0 \times 10^8$ rad/s、CMC $4.0 \times 10^8$ rad/s（允许 ±5% 误差），或明确标注单位的对应 Hz 值（≈ 32 MHz 与 ≈ 64 MHz）。+1：其一正确，另一项因明显疏漏出错。0：仅一项正确。−2（将错误结论当作确定结果）：差模与共模互换，计算 CMC 增益时直接使用完整 $g_{m5}$ 搭配单边电容 $C_{Lc}$（未相应将共模总电容加倍为 $2C_{Lc}$），或将极点频率当作单位增益频率。
