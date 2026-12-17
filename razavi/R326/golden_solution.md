# Golden Solution - R326

## Reference answer

The cascade of $N$ non-interacting stages has overall transfer function $H(s) = \dfrac{A_0^N}{(1 + s/\omega_p)^N}$, so its frequency-response magnitude is $|H(j\omega)| = \dfrac{|A_0|^N}{[1 + (\omega/\omega_p)^2]^{N/2}}$.

- Setting $|H(j\omega_{-3\mathrm{dB}})| = |H(0)|/\sqrt{2} = |A_0|^N/\sqrt{2}$ gives $[1 + (\omega_{-3\mathrm{dB}}/\omega_p)^2]^{N/2} = 2^{1/2}$.
- Raising both positive sides to the power $2/N$ yields $1 + (\omega_{-3\mathrm{dB}}/\omega_p)^2 = 2^{1/N} = \sqrt[N]{2}$, hence $\omega_{-3\mathrm{dB}} = \sqrt{\sqrt[N]{2} - 1}\;\omega_p$.
- Checks: $N = 1$ gives $\omega_p$; $N = 2$ gives $0.644\,\omega_p$; $N = 3$ gives $0.510\,\omega_p$; for large $N$, $\omega_{-3\mathrm{dB}} \approx \omega_p\sqrt{(\ln 2)/N} \approx 0.833\,\omega_p/\sqrt{N}$.

## Grading notes

+2: product of $N$ identical one-pole responses, magnitude set to $1/\sqrt{2}$ of the dc value, and correct algebra to $\omega_p\sqrt{2^{1/N} - 1}$. +1: correct with a minor gap (e.g., the $2/N$ power step not shown) or a slip corrected later. 0: correct setup but the algebra not completed. −2 (asserted as fact): bandwidth claimed to be $\omega_p/N$ or $\omega_p/\sqrt{N}$ exactly, phase used instead of magnitude, or the magnitude condition set to $1/2$ of the dc gain.
