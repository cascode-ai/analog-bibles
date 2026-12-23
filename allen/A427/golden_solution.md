# Golden Solution - A427

## Reference answer

$v_{out} = V_{OS} - D(V_{REF} - V_{OS}) = 0.0645\,V_{REF} - 0.9355\,D\,V_{REF}$, with $D = b_0/2 + b_1/4 + b_2/8 + b_3/16 = k/16$ ($k = 0,\ldots,15$): an offset of $+0.0645\,V_{REF}$ ($+1.032\ \mathrm{LSB} \approx +1\ \mathrm{LSB}$) plus a gain reduced by the factor $1 - V_{OS}/V_{REF} = 0.9355$ (gain error $-6.45\% \approx -1/16$).

- The inverting input is held at $v_- = v_+ = V_{OS}$; each closed resistor carries $(V_{REF} - V_{OS})/R_{i+1}$ while open ones carry zero current, so $(V_{OS} - v_{out})/R_0 = (V_{REF} - V_{OS})\sum_{i=0}^{3} b_i/R_{i+1}$. Equivalently, $v_{out} = -D\,V_{REF} + (1 + D)\,V_{OS}$, so $V_{OS}$ is amplified by the code-dependent noise gain $1 + D$.
- Code 0000: $v_{out} = +0.0645\,V_{REF}$ ($+1.03\ \mathrm{LSB}$, opposite in sign to the ideal negative output); code 0001: $+0.0060\,V_{REF}$; code 1000: $-0.4033\,V_{REF}$; code 1111: $-0.8125\,V_{REF}$ (ideal $-0.9375\,V_{REF}$). Every step is $-0.9355\ \mathrm{LSB}$; in $\mathrm{LSB} = V_{REF}/16$ units, $v_{out}/\mathrm{LSB} = 1.032 - 0.9355k \approx -(29k - 32)/31$ (using $0.0645 \approx 2/31$).
- The transfer curve remains a linear, monotonic staircase; the total error $(1 + D)V_{OS}$ grows linearly from $+1.03\ \mathrm{LSB}$ at 0000 to $+2.00\ \mathrm{LSB}$ at 1111 ($(31/16)V_{OS} = 0.1250\,V_{REF}$ to four decimals, or $1.9995\ \mathrm{LSB}$; exact $2\ \mathrm{LSB}$ for $V_{OS} = \frac{2}{31}V_{REF}$).

![4-bit DAC staircase with VOS = 0.0645 VREF compared with the ideal staircase](/q/A427/solution-curves.svg)

## Grading notes

+2: linear, monotonic staircase transfer curve across codes 0000–1111 with offset $\approx +0.0645\,V_{REF}$ ($\approx +1\ \mathrm{LSB}$) at 0000 and slope reduced to $\approx 0.9355$ of ideal (gain error $\approx -6.45\% \approx -1/16$), i.e. $v_{out} = V_{OS} - D(V_{REF} - V_{OS})$, full scale $\approx -0.8125\,V_{REF}$ (values within $\pm 3\%$; plotting $-v_{out}$ is also acceptable if the inverting sign is explicitly noted). +1: correct offset and gain reduction with a slip in one value, or the sign convention left unclear. 0: a pure constant offset of $V_{OS}$ with no gain change (code-dependent noise gain missed), or a constant offset of $31V_{OS}/16$ from treating open switches as grounded. −2 (asserted as fact): nonlinearity or nonmonotonicity claimed, a gain increase, or no effect of $V_{OS}$.
