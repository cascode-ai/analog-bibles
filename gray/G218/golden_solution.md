# Golden Solution - G218

## Reference answer

$T_0 \approx 14.9$ ns → $f_{-3\text{dB}} \approx 10.7$ MHz (gain −8.22).

- $g_{m1} = 0.612$ mA/V ($1/g_{m1} = 1.63\ \mathrm{k\Omega}$), $g_{m2} = 2.74$ mA/V, $C_{gs} = 74.7$ fF.
- $C_{gs1}$ (gate–source of the unloaded follower): $1/g_{m1} = 1.63\ \mathrm{k\Omega}$ → 0.12 ns.
- $C_{gd1}$ (gate of $M_1$ to output, Miller): $R_A + R_L + G_mR_LR_A$ with $R_A = R_S$ and $G_m = g_{m2}$ (low-frequency transconductance from $M_1$'s gate to the output) → $100 + 3 + 821.6 = 925\ \mathrm{k\Omega}$ → 12.9 ns.
- $C_{sb1}$ and $C_{gs2}$ (node between the transistors to ground): $1/g_{m1} = 1.63\ \mathrm{k\Omega}$ → 0.29 ns and 0.12 ns.
- $C_{gd2}$: ≈ 15 kΩ → 0.21 ns. $C_{db1}$, $C_{db2}$: $R_L$ → 0.6 ns each.
- $T_0 = 14.9$ ns → 10.7 MHz (exact: 11.2 MHz). The Miller-multiplied $C_{gd1}$ with the large $R_S$ dominates.

## Grading notes

- **+2**: $f_{-3\text{dB}} \approx 9.5$–$12\ \mathrm{MHz}$ from the zero-value time-constant sum with all seven non-shorted capacitances included and Miller-multiplied $C_{gd1}$ ($R_{gd1} \approx 925\ \mathrm{k\Omega}$) dominant.
- **+1**: Valid zero-value time-constant setup with $C_{gd1}$ properly Miller-multiplied, but a small time constant is omitted or a minor calculation slip leaves $f_{-3\text{dB}}$ within $\pm 15\%$ ($\approx 9.1$–$12.3\ \mathrm{MHz}$).
- **0**: Overall zero-value time-constant method is right (no −2 device-model or topology error), but $C_{gd1}$ resistance is computed without Miller gain ($R_{gd1} = R_S + R_L = 103\ \mathrm{k\Omega}$ or $R_S = 100\ \mathrm{k\Omega}$, giving $T_0 \approx 3.34$–$3.39\ \mathrm{ns}$ and $f_{-3\text{dB}} \approx 47$–$48\ \mathrm{MHz}$), or the dominant resistance / final frequency is off by more than $15\%$ due to a calculation error (e.g., using $g_{m1}$ instead of $g_{m2}$ in $R_{gd1}$, giving $\approx 27\ \mathrm{MHz}$).
- **−2 (asserted as fact)**: Bipolar-like current gain ($\beta$) or finite gate resistance ($r_\pi$) assumed, $C_{gs1}$ given a resistance of order $R_S$ and made dominant, or a topology/model error (such as treating $M_1$'s drain as ac ground as in circuit (b), giving $\approx 57\ \mathrm{MHz}$, or omitting $C_{gd1}$ altogether, giving $\approx 82\ \mathrm{MHz}$) yielding a bandwidth above $50\ \mathrm{MHz}$.
