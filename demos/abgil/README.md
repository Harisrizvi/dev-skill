# Abgil, one day

**Abgil is a made-up brand.** There is no such perfume house and nothing here is for sale. The reservation asks for no name, address or payment, and sends nothing.

[See it live](https://harisrizvi.github.io/dev-skill/demos/abgil/)

It was built to show what the [heat](../../heat/SKILL.md) skill can do. The idea: a perfume is a clock, so the whole site is one day of the same light.

To run it on your own computer, start a small web server in this folder and open the address it gives:

```sh
python3 -m http.server 8000
```

## Licences

The page, its own code and the 3D renders (bottle, ledge, lamp, carved screen) are under the repository's [MIT licence](../../LICENSE). These parts are not. They keep their own licences:

| Part | By | Licence |
| --- | --- | --- |
| `img/dry-*.webp`, from [Mudcracks Paludi 03](https://commons.wikimedia.org/wiki/File:Mudcracks_Paludi_03.jpg) | Syrio | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Cropped and recoloured; our version has the same licence |
| `img/hands-*.webp`, from [A small clay pot being shaped](https://commons.wikimedia.org/wiki/File:A_small_clay_pot_being_shaped_on_a_traditional_potter%E2%80%99s_wheel_in_India_02.jpg) | Gannu03 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Cropped and recoloured; our version has the same licence |
| `img/rain-*.webp`, from [Dark blue clouds and rain](https://commons.wikimedia.org/wiki/File:Dark_blue_clouds_and_rain_around_mountain_valleys_(India,_2017).jpg) | Hari Samynaath | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cropped, cleaned and recoloured |
| Hedvig Letters Serif, Alegreya Sans (`fonts/`, reduced to the letters used) | Their project authors | SIL Open Font License, in [licences](licences) |
| GSAP and ScrollTrigger 3.15.1 (`lib/`) | GreenSock | [GSAP standard licence](https://gsap.com/standard-license) |
| Lenis 1.3.32 (`lib/`) | darkroom.engineering | MIT, in [licences](licences) |

## Not tested yet

A real phone, Safari and Firefox. It was checked in Chromium at seven sizes, by keyboard, with reduced motion and without WebGL.
