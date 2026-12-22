# Golden Solution - R650

## Reference answer

The information the loop needs is the dc (average) component of the PD output, which a high-pass filter removes; what a high-pass filter does pass is the unwanted high-frequency content.

- The PD output $V_{PD}$ contains a dc (slowly varying) component $K_{PD}\Delta\phi$ proportional to the phase error $\Delta\phi = \phi_{in} - \phi_{out}$, plus high-frequency components (pulses or ripple at the input frequency or its harmonics, e.g., $2\omega_{in}$ for an XOR PD).
- In lock the VCO must run at $\omega_{out} = \omega_{in}$. With $\omega_{out} = \omega_0 + K_{VCO}V_{cont}$ (where $\omega_0$ is the VCO free-running frequency at the filter's dc reference level), lock requires a steady control voltage $V_{cont} = (\omega_{in} - \omega_0)/K_{VCO}$, which must come from the PD through the loop filter.
- A high-pass filter has zero dc gain ($H_{HPF}(0) = 0$). For any bounded physical PD waveform $V_{PD}(t)$, the long-term average of $V_{cont}$ is pinned at the filter's dc reference level (0 here), so the VCO's average frequency remains at $\omega_0$. Unless $\omega_{in} = \omega_0$ exactly, the loop cannot lock or track the input frequency; a constant PD output step produces only a transient $V_{cont}$ correction that decays away.
- Linear-model view: with $H_{HPF}(s) = s/(s + \omega_H)$, the loop gain is $G(s) = K_{PD}\frac{s}{s+\omega_H}\frac{K_{VCO}}{s} = \frac{K_{PD}K_{VCO}}{s + \omega_H}$. The filter's zero at $s = 0$ cancels the VCO's $1/s$ integrator, reducing the dc loop gain to a finite value $G(0) = K_{PD}K_{VCO}/\omega_H$. Even under this idealized linear model (unbounded $V_{PD} = K_{PD}\Delta\phi$), an input frequency step $\Delta\omega$ leaves a nonzero frequency error $\Delta\omega\,\omega_H/(\omega_H + K_{PD}K_{VCO})$, causing $\Delta\phi$ to ramp without bound and proving lock cannot hold. Once $\Delta\phi$ leaves the real PD's finite linear range, the loop slips cycles with bounded $V_{PD}(t)$, so $\overline{V_{cont}} = 0$ and the true average VCO frequency collapses back to $\omega_0$ (full average frequency error $\Delta\omega$).
- At the same time, for $\omega \gg \omega_H$, $|H_{HPF}(j\omega)| \approx 1$, so the high-pass filter passes the unwanted high-frequency PD components straight to $V_{cont}$ and strongly modulates the VCO frequency (large ripple, reference sidebands/spurs, and jitter). Suppressing these components while passing dc is precisely why the filter must be low-pass.

## Grading notes

+2: Both essential points are clearly explained. First, the useful phase-error information is the dc or low-frequency component of the PD output, which a high-pass filter blocks ($H_{HPF}(0) = 0$, or equivalently its zero at $s = 0$ cancels the VCO integrator), so $V_{cont}$ cannot sustain $(\omega_{in} - \omega_0)/K_{VCO}$ and the loop cannot lock or track $\omega_{in} \ne \omega_0$. Second, the high-pass filter passes the undesired high-frequency PD components (e.g., ripple at $\omega_{in}$ or $2\omega_{in}$) straight to the VCO, causing severe frequency modulation, sidebands/spurs, and jitter.

+1: The dc-blocking argument (inability to hold $V_{cont}$ and maintain lock) is well explained without the high-frequency ripple point, or the high-frequency pass-through/ripple point is well explained with only a vague or incomplete mention of the dc component.

0: Mentions only that the PD output contains high-frequency components to be removed (or that an HPF passes ripple), with no mention that the dc/low-frequency component is needed to carry the phase error and set the VCO frequency.

-2 (asserted as fact): Claims that the loop would still lock with a high-pass filter (only with more ripple or a different bandwidth), or claims that the phase-error information is carried by the high-frequency PD components.
