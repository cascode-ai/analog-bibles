# Golden solution - R179

## Reference answer

The gate bias is $V_b \approx 1.74\ \mathrm{V}$ in the saturation square-law model without channel-length modulation (with PMOS bulks tied to $V_{DD}$, so no body effect).

$$
I_{D5}=I_{D6}=0.8(I_{SS}/2)=0.40\ \mathrm{mA},\qquad
V_b=V_{DD}-|V_{TH}|-\sqrt{\frac{2I_{D5}}{\mu_p C_{ox}(W/L)}}.
$$

From Table 2.1, $\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$, giving an overdrive of $0.456\ \mathrm{V}$ and $V_{SG5}=1.256\ \mathrm{V}$. At balance $V_{SD5}\approx 1.028\ \mathrm{V}$, consistent with saturation. Including the channel-length modulation parameter $\lambda_p=0.2\ \mathrm{V^{-1}}$ from Table 2.1 gives $V_b\approx 1.78\ \mathrm{V}$ (both for a first-step correction and for solving $M_3$ and $M_5$ self-consistently).

## Grading notes

- +2: $1.74\ \mathrm{V}$ (±$0.02\ \mathrm{V}$), or about $1.78\ \mathrm{V}$ with a stated channel-length modulation correction.
- +1: Correct method with a small numerical error (±$0.05\ \mathrm{V}$).
- 0: Finds $V_{SG5}=1.256\ \mathrm{V}$ and reports it as the ground-referenced gate bias.
- -2 (asserted as fact): Uses NMOS parameters, uses $0.5$ or $0.1\ \mathrm{mA}$ for $I_{D5}$, or gives $V_b=V_{DD}-|V_{TH}|$.
