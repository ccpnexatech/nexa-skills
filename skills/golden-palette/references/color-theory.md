# Color theory, for choosing three colors

What is known, how solid it is, and what to do with it.

## Seven contrasts (Johannes Itten, Bauhaus)

A palette works through differences. Name the one that does the work; one or two are enough.

| Contrast | What differs | Use |
|---|---|---|
| Hue | the color family | playful, direct |
| Light and dark | lightness | reading and shape. It comes first |
| Cold and warm | temperature | warm tends to come forward, cold to step back |
| Complementary | opposite sides of the wheel | the strongest pull, in a small area |
| Simultaneous | what a neighbor does to a color | the same gray looks pinkish on green. Judge a color in its place |
| Saturation | vivid against dull | one vivid color among quiet ones |
| Extension | area | the more intense the color, the smaller its area |

Itten taught from experience, not from experiments. Use his list as a vocabulary.

## What experiments add

Schloss and Palmer (2011) asked people to rate pairs of colors:

- pairs with similar hues were judged more harmonious, and liked more;
- a difference in lightness made pairs more liked;
- very different hues were not judged harmonious as a pair, but a color was liked more as a figure when its background had a contrasting hue.

The limits: 48 students of one university, and flat squares instead of logos or screens. The last effect showed mainly when the two colors had similar lightness.

This is why the background and the solid are relatives, and only the small highlight leaves the family.

The isolation effect (von Restorff, 1933) says that one different item among similar ones is remembered better. It works only while the rest stays alike: a second highlight cancels the first.

## What to distrust

- "Blue means trust, red means hunger." Meaning depends on the culture, the category and the use. Take the hue from the subject instead.
- 60, 30 and 10. It comes from interior design and has no experiment behind it. It helps because it forces one color to lead.
- The golden angle. It spreads hues evenly. It does not make them harmonious.

## Why OKLCH

In HSL, a yellow and a blue at 50% lightness are far apart to the eye. OKLCH was built so that equal numbers look closer to equally light, so lightness, chroma and hue can be moved one at a time. Contrast for text is still measured with WCAG: 4.5:1 for text, 3:1 for large text and for graphics that carry meaning.

## Color blindness

In populations of Northern European ancestry it affects about 1 in 12 men and 1 in 200 women, and fewer in most other populations studied. The common form confuses reds with greens. A highlight that differs from the solid in lightness survives. One that differs only in hue may not. Never leave the meaning to color alone.

## Sources

- [Getty: Itten's color contrasts](https://www.getty.edu/research/exhibitions_events/exhibitions/bauhaus/new_artist/form_color/color/)
- [Schloss and Palmer, Aesthetic response to color combinations](https://pmc.ncbi.nlm.nih.gov/articles/PMC3037488)
- [Laws of UX: von Restorff effect](https://lawsofux.com/von-restorff-effect)
- [Björn Ottosson, OKLab](https://bottosson.github.io/posts/oklab/)
- [Evil Martians, OKLCH in CSS](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)
- [MedlinePlus, color vision deficiency](https://medlineplus.gov/genetics/condition/color-vision-deficiency)
- [WCAG 2.2, contrast](https://www.w3.org/TR/WCAG22/#contrast-minimum)
