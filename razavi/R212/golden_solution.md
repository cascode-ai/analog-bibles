# Golden Solution - R212

## Reference answer

### Common-mode bias

Using the deep-triode approximation $R_{on}\approx1/(k_p a_p)$ where $a_p=V_{DD}-V_P-|V_{THP}|$ is the PMOS overdrive and $k_p=\mu_p C_{ox}(W/L)=3.84\ \mathrm{mA/V^2}$ gives $V_P\approx2.070$ V. The saturated input device adds $V_{THN}+\sqrt{I_{D5}/k_n}$, where $k_n=\mu_n C_{ox}(W/L)=13.4\ \mathrm{mA/V^2}$.

$$
V_{in,CM}=V_{DD}-|V_{THP}|-\frac{1}{k_pR_{on}}
+V_{THN}+\sqrt{I_{D5}/k_n}\approx2.8084\ \mathrm V.
$$

### Output sweep

To sweep $V_{in1}$ and $V_{in2}$ differentially over the full $0$ to $V_{DD}=3$ V range, use the complementary sweep $V_{in2}=V_{DD}-V_{in1}$, which holds the input common mode at the midpoint $V_{DD}/2=1.5$ V (rather than the 2.808 V bias of Part 1). Both outputs stay near 3 V through the middle, including the steering interval near 1.5 V. On the left, $V_{out2}$ starts near 2.105 V and has one-sided values of 2.153 V and 2.898 V at $V_{in1}\approx0.1474$ V. At the exact boundary $\lambda=0$ leaves the voltage in this interval undetermined. The other output is the mirror image, with its boundary near 2.8526 V.

![Output voltages over the full sweep and a close-up of current steering](/q/R212/solution-outputs.svg)

## Grading notes

The two parts have equal weight on the -2 to +2 scale.

- +2: Common mode 2.78–2.83 V and two mirrored curves near 3 V in the middle, with only millivolt changes near balance and large drops toward 2.1 V near the ends.
- +1: Correct bias, with either the middle or the end behavior of the sweep right and the other missing or misplaced (outside the -2 case); or a correct sweep with a minor arithmetic or rounding slip in the bias using the right model.
- 0: Only one of the two parts is correct (outside the +1 and -2 cases), for example a correct bias with a missing or generic fixed-load differential-pair sketch, or a correct sweep with the bias missing or miscomputed without a model error.
- -2 (asserted as fact): Bias from an incorrect model or wrong gate-voltage interpretation, or rail-to-rail switching at balance.
