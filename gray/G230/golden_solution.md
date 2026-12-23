# Golden Solution - G230

## Reference answer

$t_r \approx 2.20\,T_0 \approx 3.0\ \mathrm{ns}$ (equivalently $0.35/f_{-3\mathrm{dB}}$ with $f_{-3\mathrm{dB}} = 1/(2\pi T_0) \approx 118\ \mathrm{MHz}$; an exact three-pole, one-zero calculation gives $t_r = 2.41\ \mathrm{ns} \approx 2.4\ \mathrm{ns}$).

- **Gain and zero-value time constants:** $g_{m1} = g_{m2} = 1.94\ \mathrm{mA/V}$ ($1/g_m = 516\ \Omega$), $r_{o1} = r_{o2} = \infty$ ($\lambda = 0$), and $g_{mb2} = 0$ ($\gamma = 0$), so $A_0 = -g_{m1}R_L = -38.7$. With $C_{gs} = 74.7\ \mathrm{fF}$ and $C_{gd} = 14\ \mathrm{fF}$, the zero-value time constant sum is $T_0 = 1.35\ \mathrm{ns}$ ($C_{gs1}R_S = 0.747\ \mathrm{ns}$, $C_{gd1}(2R_S + 1/g_{m2}) = 0.287\ \mathrm{ns}$, $C_{gd2}R_L = 0.280\ \mathrm{ns}$, and $C_{gs2}/g_{m2} = 0.039\ \mathrm{ns}$).
- **Output waveform (1-mV step):** $v_o(t) \approx -38.7\ \mathrm{mV}\,(1 - e^{-t/1.35\ \mathrm{ns}})$ — an inverted step settling within $1\%$ of $-38.7\ \mathrm{mV}$ in $6.2\ \mathrm{ns}$ (single-pole) or $5.1\ \mathrm{ns}$ (exact), i.e., within $\approx 6\text{–}7\ \mathrm{ns}$. On the requested $0\text{–}300\ \mathrm{ns}$ axis it appears as an almost instantaneous step down to $-38.7\ \mathrm{mV}$ and remains flat thereafter.

![Output voltage for a 1-mV step input over 0 to 300 ns, appearing as an almost instantaneous step down to −38.7 mV within ≈ 6–7 ns](/q/G230/solution-waveform.svg)

## Grading notes

+2: $t_r \approx 2.4\text{–}3.3\ \mathrm{ns}$ (covering both the exact $2.41\ \mathrm{ns}$ and ZVTC $2.97\ \mathrm{ns}$ estimates) and a sketch of an inverted step settling to $\approx -38.7\ \mathrm{mV}$ within $\approx 6\text{–}10\ \mathrm{ns}$ and remaining flat out to $300\ \mathrm{ns}$. +1: qualitatively correct inverted fast-settling waveform with $t_r$ slightly off (within $\pm 30\%$ of the $2.4\text{–}3.0\ \mathrm{ns}$ range, i.e., $\approx 1.7\text{–}3.9\ \mathrm{ns}$), or correct $t_r$ and inverted fast-settling shape with the final value left unspecified. 0: $t_r$ right but the waveform wrong (e.g., still rising noticeably over tens or hundreds of ns), or the waveform right (correct polarity, final value, and $\sim 6\text{–}10\ \mathrm{ns}$ settling timescale) with $t_r$ omitted or off by more than $\pm 30\%$ without a conceptual definition error. −2 (asserted as fact): non-inverting final value, final value off by a large factor, $t_r$ comparable to the plain CS stage ($\approx 15\ \mathrm{ns}$) presented as the cascode's, or $T_0$ ($\approx 1.35\ \mathrm{ns}$, omitting the $2.2$ factor) or $1/f_{-3\mathrm{dB}}$ ($\approx 8.5\ \mathrm{ns}$, omitting the $0.35$ factor) stated directly as the 10–90% rise time.
