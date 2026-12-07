# Reference answer - R027

## Reference answer

The supplied data do not determine unique waveforms. With $i_C=C_1\,d(V_X-V_S)/dt$, a channel-only floating island requires

$$I_X+i_C=0\quad(\mathrm X),\qquad I_X+i_C=I_1\quad(\mathrm S),$$

which is inconsistent for $I_1\ne0$. The given initial voltage fixes $V_X-V_S=3\,\mathrm V$, not either absolute node voltage. Grounded-body junctions, parasitic capacitances and current-source compliance must complete the model.

The figures show only a conditioned initial example: $V_b=1.5\,\mathrm V$, $I_1=0.1\,\mathrm{mA}$, $\beta=\mu_nC_{ox}(W/L)=1\,\mathrm{mA/V^2}$, $C_1=1\,\mathrm{pF}$, $C_{px}=C_{ps}=20\,\mathrm{fF}$, the given body effect and $\lambda=0.1\,\mathrm{V^{-1}}$. A compliant, pre-switch steady state at 3 V capacitor voltage gives $(V_X,V_S)=(3.334657,0.334657)\,\mathrm V$. In this example $V_X$ falls and $I_X=I_{ch}$ rises until $V_S=0$ at 0.139117 ns. The optional X-to-ground capacitance sits outside the conductive drain-current probe.

Beyond this boundary, source–body conduction can limit the fall of $V_S$, or the current sink can lose compliance. If the source is nearly held and $M_1$ stays on, $C_1$ discharges through the channel, pulling $V_X$ down. A moving source requires the coupled node equations. The later waveform depends on the junction and sink characteristics.

![Voltage transient](/q/R027/solution-voltage.svg)

![Current transient](/q/R027/solution-current.svg)

## Grading notes

- +2 for showing the ideal KCL inconsistency when $I_1\ne0$, identifying 3 V as the voltage across $C_1$, and explaining why a return path or compliance model is needed for unique waveforms. An illustrative completion may use any consistent parameters and clearly state its assumptions.
- +1 for identifying the missing return path while omitting a key condition.
- 0 for mixing the ideal and completed models.
- −2 for asserting a universal ramp, clamp level or terminal current.
