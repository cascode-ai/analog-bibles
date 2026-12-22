# Golden Solution - A357

## Reference answer

$e_{eq}^2(1/f) \approx 1.47\times10^{-11}/f$ V²/Hz; $e_{eq}^2(\text{thermal}) \approx 2.42\times10^{-17}$ V²/Hz (4.9 nV/√Hz); $f_c \approx 608$ kHz; rms noise (1 Hz–100 kHz) ≈ 13.1 µV.

- $B_N = 7.36\times10^{-22}$, $B_P = 2.02\times10^{-22}$ V²·m²; $e_{n1}^2 = B_N/(fW_1L_1) = 7.36\times10^{-12}/f$ V²/Hz.
- 1/f: $e_{eq}^2 = 2e_{n1}^2\left[1 + \dfrac{K'_PB_P}{K'_NB_N}\left(\dfrac{L_1}{L_3}\right)^2\right] = 2(7.36\times10^{-12})(1 + 0.125/400)/f = 1.47\times10^{-11}/f$ V²/Hz.
- Thermal: $g_{m1} = \sqrt{2\cdot110\ \mu\cdot100\cdot50\ \mu} = 1.05$ mS, $e_{n1}^2 = 8kT/(3g_{m1}) = 1.05\times10^{-17}$ V²/Hz; $g_{m3} = \sqrt{2\cdot50\ \mu\cdot5\cdot50\ \mu} = 158$ µS; $e_{eq}^2 = 2e_{n1}^2(1 + g_{m3}/g_{m1}) = 2.42\times10^{-17}$ V²/Hz.
- $f_c = 1.47\times10^{-11}/2.42\times10^{-17} \approx 608$ kHz.
- rms: $1.47\times10^{-11}\ln(10^5) = 1.70\times10^{-10}$ V² plus $2.42\times10^{-12}$ V² → $\sqrt{1.72\times10^{-10}} = 13.1$ µV (13.0 µV from 1/f alone).
- Compared with the p-channel-input version ($e_{eq}^2(1/f) \approx 4.13\times10^{-12}/f$ V²/Hz, thermal $\approx 4.16\times10^{-17}$ V²/Hz, rms $\approx 7.2$ µV), the n-channel input has lower thermal noise (higher $g_{m1}$), but about $3.6\times$ the $1/f$ noise power ($B_N/B_P$), raising the in-band rms noise to 13.1 µV.

## Grading notes

- +2: all four results within $\pm 5\%$ ($e_{eq}^2(1/f) \approx 1.47\times10^{-11}/f$ V²/Hz, $e_{eq}^2(\text{thermal}) \approx 2.42\times10^{-17}$ V²/Hz, $f_c \approx 608$ kHz, rms $\approx 13.1$ µV), recognizing that the mirror loads' contribution is negligible for $1/f$ noise and $\approx 15\%$ for thermal noise. Computing rms from $1/f$ noise alone ($13.0$ µV, within $1\%$) is also acceptable for +2.
- +1: one quantity wrong by a minor arithmetic slip, or the mirror-load thermal factor omitted ($e_{eq}^2(\text{thermal}) \approx 2.11\times10^{-17}$ V²/Hz, shifting $f_c$ to $\approx 699$ kHz while rms stays $\approx 13.1$ µV).
- 0: correct method, but two or more independent values wrong.
- −2 (asserted as fact): p-channel noise constants kept for the n-channel input (giving the original $\approx 4.1\times10^{-12}/f$ V²/Hz), rms expressed as a spectral density or the $1/f$ integral taken as density $\times$ bandwidth, or a claim that the n-channel input has lower $1/f$ or lower overall 1 Hz–100 kHz rms noise.
