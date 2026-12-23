# Golden Solution - A420

## Reference answer

$\mathrm{SNR} \approx 48.0\ \mathrm{dB}$ (exact $47.99\ \mathrm{dB}$).

- Step size and quantization noise (ideal rounding quantizer, error uniform on $[-\mathrm{LSB}/2, +\mathrm{LSB}/2]$): $\mathrm{LSB} = V_{REF}/2^N = 5\ \mathrm{V}/2^{10} = 4.883\ \mathrm{mV}$; $v_{n,\mathrm{rms}} = \mathrm{LSB}/\sqrt{12} = 1.410\ \mathrm{mV}$ (unrounded $1.4095\ \mathrm{mV}$).
- Signal rms ($1\ \mathrm{V}$ peak-to-peak sine, amplitude $0.5\ \mathrm{V}$): $v_{s,\mathrm{rms}} = (0.5\ \mathrm{V})/\sqrt{2} = 0.3536\ \mathrm{V}$ ($\approx 0.354\ \mathrm{V}$).
- Maximum SNR (using unrounded intermediates): rms voltage ratio $v_{s,\mathrm{rms}}/v_{n,\mathrm{rms}} = (0.35355\ \mathrm{V})/(1.40955\ \mathrm{mV}) = 250.8$, giving $\mathrm{SNR} = 10\log_{10}(v_{s,\mathrm{rms}}^2/v_{n,\mathrm{rms}}^2) = 20\log_{10}(250.8) = 47.99\ \mathrm{dB} \approx 48.0\ \mathrm{dB}$.
- Equivalently: a full-scale ($5\ \mathrm{V}$ p-p) sine gives $20\log_{10}(2^N\sqrt{3/2}) = 6.0206N + 1.7609 = 61.97\ \mathrm{dB}$ ($61.96\ \mathrm{dB}$ using $6.02N + 1.76$); a $1\ \mathrm{V}$ p-p signal is $20\log_{10}(5) = 13.98\ \mathrm{dB}$ smaller, giving $47.99\ \mathrm{dB}$ ($47.98\ \mathrm{dB}$ with rounded constants), i.e., $48.0\ \mathrm{dB}$.

## Grading notes

+2: $48.0\ \mathrm{dB}$ ($\pm 0.3\ \mathrm{dB}$, i.e., $47.7$–$48.3\ \mathrm{dB}$) obtained either from quantization noise $\mathrm{LSB}/\sqrt{12}$ and the rms value of a $1\ \mathrm{V}$ p-p sine, or equivalently from the full-scale formula $6.02N + 1.76$ reduced by $20\log_{10}(5)$. +1: correct value with an unclear or partly inconsistent explanation. 0: right method with an arithmetic slip. −2 (asserted as fact): $54\ \mathrm{dB}$ ($1\ \mathrm{V}$ treated as peak amplitude), $62\ \mathrm{dB}$ (full-scale formula without the amplitude reduction), or quantization noise rms taken as $1\ \mathrm{LSB}$ ($37.2\ \mathrm{dB}$) or $\mathrm{LSB}/2$ ($43.2\ \mathrm{dB}$).
