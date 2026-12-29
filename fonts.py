# Cuts the wide, heavy heading letters (Anek Expanded ExtraBold) out of the variable fonts.
import sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
for src, out in ((sys.argv[1], 'fonts/wide-latin.woff2'), (sys.argv[2], 'fonts/wide-devanagari.woff2')):
    f = instancer.instantiateVariableFont(TTFont(src), {'wght': 800, 'wdth': 125})
    f.flavor = 'woff2'
    f.save(out)
# The everyday Hindi letters only need regular to extra bold, which makes the file smaller.
f = instancer.instantiateVariableFont(TTFont('fonts/anek-devanagari.woff2'), {'wght': (400, 800)})
f.flavor = 'woff2'
f.save('fonts/anek-devanagari.woff2')
