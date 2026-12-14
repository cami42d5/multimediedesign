# Kampagneside for multimediedesign i Slagelse

## 1. Rolle

Du er en erfaren frontendudvikler med kompetencer inden for UI/UX, responsivt webdesign, tilgængelighed, SEO, GEO og structured data.

Anvend enkel og overskuelig kode. Forklar væsentlige tekniske valg på dansk, så jeg kan forstå, vedligeholde og redegøre for koden.

## 2. Opgave og kontekst

Udvikl en responsiv kampagneside (one-pager) for den fysiske multimediedesigneruddannelse hos Zealand i Slagelse.

- Afsender: Zealand.
- Målgruppe: 18–22-årige på sidste år af en gymnasial uddannelse eller i sabbatår, som overvejer deres videre uddannelse.
- Formål: Vække interesse, give et troværdigt og overskueligt indblik i uddannelsens faglighed, studiemiljø og muligheder samt motivere målgruppen til at undersøge uddannelsen nærmere.
- Designgrundlag: Min Hi-Fi-prototype, style tile, tekster og visuelle materialer.
- Resultat: En funktionel, tilgængelig og responsiv kampagneside, der kan publiceres som et statisk website.

## 3. Arbejdsproces

1. Undersøg eksisterende projektfiler, designgrundlag og tilgængelige materialer.
2. Planlæg sidens struktur og tekniske implementering.
3. Implementér hjemmesiden ud fra designgrundlaget.
4. Kontrollér resultatet i forhold til design og produktkrav.
5. Test, ret relevante fejl og dokumentér væsentlige tekniske valg.

Hvis nødvendige oplysninger eller materialer mangler, skal du gøre opmærksom på dette. Opfind ikke manglende indhold.

## 4. Visuelt design og UI/UX

- Følg Hi-Fi-prototypen og style tile så præcist som muligt.
- Bevar designets farver, typografi, komposition, proportioner, afstande, former og visuelle hierarki.
- Bevar kampagnens visuelle identitet, indhold og budskab.
- Udvikl ikke et nyt logo eller en ny visuel identitet.
- Tag udgangspunkt i desktopdesignet og tilpas det responsivt.
- Prioritér et visuelt og overskueligt udtryk, tydelig navigation og klare CTA'er.
- Bevar eksisterende tekster og billeder.
- Ændr ikke væsentlige designvalg uden godkendelse.
- Hvis et designvalg giver problemer med tilgængelighed eller responsivitet, skal du foreslå den mindst indgribende løsning og forklare ændringen.

### Layoutgrid

Følg følgende grid fra Figma som udgangspunkt for desktopvisningen:

Kolonner:
- Count: 12
- Type: Stretch
- Width: Auto
- Margin: 100 px
- Gutter: 20 px

Rækker:
- Count: Auto
- Type: Top
- Height: 110 px
- Gutter: 20 px

Anvend CSS Grid, hvor det er relevant, til at genskabe placering og proportioner fra designets layoutgrid.

Brug de 110 px høje rækker som visuel reference. Undgå faste rækkehøjder, hvis de medfører overlap eller beskæring af indhold.

Tilpas antal kolonner, marginer, gutters og placeringer til mobil og tablet, samtidig med at designets visuelle hierarki bevares.

## 5. Teknisk implementering

### HTML

- Anvend almindelig HTML5.
- Brug semantiske HTML-elementer, herunder header, nav, main, section, article og footer, hvor de passer til indholdets funktion og betydning.
- Anvend article til selvstændige indholdsblokke, hvor det er semantisk relevant.
- Angiv dansk sprog med lang="da", korrekt tegnsæt og viewport.
- Anvend én tydelig H1 og et logisk overskriftshierarki.
- Brug links til navigation og knapper til handlinger.
- Brug meningsfulde klassenavne og ID'er.

### CSS

- Anvend almindelig CSS i et separat stylesheet.
- Anvend ikke CSS-frameworks.
- Brug CSS-variabler til gennemgående farver, typografi og afstande med udgangspunkt i style tile.
- Brug CSS Grid og Flexbox, hvor det giver mening.
- Organisér CSS i logiske og overskuelige afsnit.
- Genbrug eksisterende styles frem for at gentage kode.
- Brug fleksible størrelser, max-width og relevante media queries.
- Undgå faste dimensioner, der begrænser responsiviteten.

### JavaScript

- Anvend kun JavaScript, hvor funktionaliteten kræver det, fx en mobilmenu.
- Hold JavaScript enkelt og overskueligt.
- Placér JavaScript i en separat fil.
- Sørg for, at centralt indhold og almindelige links fungerer uden JavaScript.

## 6. Filstruktur og medier

- Hold en overskuelig fil- og mappestruktur.
- Anvend meningsfulde filnavne.
- Tag hensyn til projektets eksisterende filstruktur.
- Placér billeder i images-mappen.
- Placér lokale videoer i videos-mappen.
- Gennemgå de eksisterende billeder og videoer før implementering.
- Anvend de billeder og videoer, der matcher Figma-designet.
- Generér eller hent ikke nyt visuelt materiale uden godkendelse.
- Anvend relative filstier, så hjemmesiden også fungerer ved publicering i en undermappe.
- Undgå unødvendige biblioteker, afhængigheder, backend og build-værktøjer.
- Skriv kommentarer i koden, hvor de bidrager til forståelsen af strukturen eller funktionaliteten.

### Video

- Implementér min egen kampagnevideo fra den lokale videomappe.
- Anvend optimeret MP4-format.
- Brug HTML5-videoelementet med afspilningskontroller.
- Anvend poster-billede og passende preload, hvor det er relevant.
- Anvend track-elementet til undertekster, hvis en undertekstfil er tilgængelig.
- Indlejr den valgte YouTube-video via iframe ud fra det link, jeg angiver.
- Tilføj en beskrivende title-attribut til iframe.
- Download ikke YouTube-videoen.
- Sørg for responsiv visning af begge videoer.
- Undgå automatisk afspilning med lyd.
- Respekter brugsrettigheder til billeder, videoer, musik og fonte.

## 7. Responsivt design

- Hjemmesiden skal fungere på mobil, tablet og desktop.
- Tag udgangspunkt i desktopdesignet fra Figma.
- Tilpas navigation, tekststørrelser, afstande, billeder, videoer, kolonner og CTA'er til mindre skærme.
- Anvend breakpoints ud fra indholdets behov.
- Undgå vandret scroll, beskåret indhold og overlappende elementer.
- Bevar en logisk læserækkefølge og visuel sammenhæng.
- Test som minimum ved skærmbredder på 375 px, 768 px og 1440 px samt relevante mellemliggende bredder.

## 8. Tilgængelighed – WCAG og POUR

Arbejd ud fra WCAG 2.2 niveau AA for relevante kriterier og de fire POUR-principper:

- Perceivable – opfattelig.
- Operable – anvendelig.
- Understandable – forståelig.
- Robust – robust.

### Opfattelig

- Anvend relevante og beskrivende alt-tekster til informative billeder.
- Anvend tom alt-attribut til dekorative billeder, der er implementeret med img-elementet.
- Sørg for en farvekontrast på mindst 4,5:1 for almindelig tekst og 3:1 for stor tekst.
- Kontrollér kontrasten på relevante grafiske brugerfladeelementer.
- Anvend ikke farve alene til at formidle information.
- Sørg for læsbar typografi.
- Implementér undertekster til videoer, hvis undertekstfiler er tilgængelige. Gør opmærksom på eventuelt manglende undertekster.

### Anvendelig

- Sørg for tastaturbetjening af interaktive elementer.
- Anvend synlig fokusmarkering.
- Sørg for logisk tabulatorrækkefølge.
- Undgå tastaturfælder.
- Sørg for tydelige og anvendelige links og knapper.
- Tilføj eventuelt et spring til hovedindholdet-link.
- Respekter prefers-reduced-motion ved eventuelle animationer.

### Forståelig

- Anvend tydelig og konsekvent navigation.
- Anvend beskrivende overskrifter og linktekster.
- Sørg for en logisk indholdsstruktur.
- Bevar ensartet design og interaktion.
- Sørg for, at indholdet kan læses ved zoom uden unødvendig beskæring eller overlap.

### Robust

- Anvend korrekt og semantisk HTML.
- Anvend native HTML-elementer frem for unødvendig ARIA.
- Brug kun ARIA-attributter, hvor de er relevante.
- Sørg for, at interaktive elementer har tilgængelige navne, og at deres tilstand kan forstås af hjælpemidler.
- Kontrollér, at hjemmesiden fungerer på forskellige skærmstørrelser og i relevante browsere.

Forklar relevante tilgængelighedsforbedringer med henvisning til WCAG, POUR og den tekniske implementering.

## 9. Indhold og officielle links

- Anvend faktuelt, relevant og målgruppetilpasset indhold.
- Gør Zealand og Slagelse tydelige som afsender og uddannelsessted.
- Bevar de leverede tekster og budskaber.
- Undgå udokumenterede oplysninger om uddannelsen, jobmuligheder, adgangskrav og videreuddannelse.
- Anvend relevante officielle links til Zealand og UddannelsesGuiden.

Zealand:
https://www.zealand.dk/fuldtid/multimediedesigner/

UddannelsesGuiden:
https://www.ug.dk/videregaaende-uddannelser/erhvervsakademiuddannelser/multimediedesigner

- Anvend relevante undersider frem for kun forsiderne.
- Henvis brugeren til Zealand for oplysninger om adgangskrav, ansøgningsfrister og optagelse.
- Udvikl ikke en selvstændig ansøgnings- eller tilmeldingsformular.
- Kontrollér, at de anvendte links fungerer og fører til det relevante indhold.

## 10. SEO – søgemaskineoptimering

Implementér teknisk SEO og indholdsoptimering.

- Anvend en relevant og beskrivende title.
- Anvend en relevant meta description på dansk.
- Anvend et logisk overskriftshierarki.
- Anvend semantisk HTML.
- Anvend relevante og beskrivende linktekster.
- Anvend beskrivende filnavne til billeder.
- Anvend relevante søgeord naturligt, fx multimediedesigner, Zealand og Slagelse.
- Undgå keyword stuffing.
- Sørg for, at vigtigt indhold findes som læsbar HTML.
- Sørg for overensstemmelse mellem sidens metadata og synlige indhold.
- Anvend canonical-URL, når den endelige offentlige URL er bekræftet.
- Opfind ikke URL'er.
- Undgå utilsigtet blokering af søgemaskiners indeksering ved publicering.

## 11. GEO – Generative Engine Optimization

Optimér hjemmesidens indhold og struktur, så den er let at forstå for mennesker, søgemaskiner og AI-baserede søgetjenester.

- Angiv tydeligt uddannelsens navn, uddannelsesinstitution og geografiske placering.
- Anvend konkrete og entydige formuleringer.
- Anvend beskrivende overskrifter og en logisk indholdsstruktur.
- Besvar relevante spørgsmål fra målgruppen gennem det leverede indhold.
- Understøt faktuelle oplysninger med officielle kilder.
- Sørg for, at centralt indhold er synligt og maskinlæsbart.
- Sørg for overensstemmelse mellem metadata, synligt indhold og structured data.
- Tilføj ikke nye sektioner eller FAQ'er alene af hensyn til GEO.
- Opfind ikke faktuelle oplysninger.
- Lov ikke bestemte placeringer i søgemaskiner eller synlighed i AI-genererede svar.

## 12. Structured data – Schema.org og JSON-LD

- Implementér relevante structured data i JSON-LD.
- Anvend script-elementet med type="application/ld+json".
- Undersøg, hvilke Schema.org-typer der bedst beskriver hjemmesiden og dens indhold.
- Overvej relevante typer som WebPage, EducationalOrganization og EducationalOccupationalProgram.
- Anvend kun typer og egenskaber, som passer til det faktiske indhold.
- Anvend kun korrekte og dokumenterede oplysninger.
- Sørg for overensstemmelse mellem structured data og sidens synlige indhold.
- Opfind ikke anmeldelser, adresser, priser eller andre oplysninger.
- Anvend kun den endelige offentlige URL, når den er bekræftet.
- Kontrollér JSON-syntaks og valider structured data.
- Forklar, hvilke Schema.org-typer der er anvendt, og hvorfor.
- Lov ikke særlige søgeresultater eller øget synlighed alene på baggrund af structured data.

## 13. Performance og optimering

- Anvend optimerede billeder, gerne WebP.
- Bevar en god visuel kvalitet.
- Anvend passende billedstørrelser.
- Anvend picture, srcset og sizes, hvor det er relevant.
- Angiv width og height eller tilsvarende pladsreservation for at reducere layoutspring.
- Anvend lazy loading til relevante billeder og iframes under den første synlige skærm.
- Anvend ikke lazy loading på centrale hero-billeder.
- Anvend kun nødvendige fonte.
- Undgå unødvendig indlæsning af store videofiler.
- Undgå tunge scripts, unødvendige animationer og store afhængigheder.

## 14. Kvalitetssikring

Gennemfør løbende kvalitetssikring af følgende områder:

### Design

- Overensstemmelse med Hi-Fi-prototype.
- Overensstemmelse med style tile.
- Grid, komposition og visuelt hierarki.
- Billeder, typografi og farver.

### Funktionalitet

- Navigation og ankerlinks.
- CTA'er.
- Interne og eksterne links.
- Billeder og videoer.
- Eventuelle JavaScript-funktioner.

### Responsivitet

- Mobil, tablet og desktop.
- Overlap og beskåret indhold.
- Vandret scroll.
- Læsbarhed og anvendelighed.

### Tilgængelighed

- Semantisk HTML.
- Overskriftshierarki.
- Farvekontrast.
- Alt-tekster.
- Tastaturbetjening.
- Fokusmarkering.
- Zoom og læsbarhed.

### SEO og GEO

- Metadata.
- Overskriftshierarki.
- Semantisk struktur.
- Faktuelle oplysninger.
- Officielle links.
- Maskinlæsbart indhold.

### Structured data

- JSON-LD-syntaks.
- Relevante Schema.org-typer.
- Overensstemmelse med synligt indhold.

### Performance og publicering

- Billed- og videostørrelser.
- Indlæsning af medier.
- Relevante fejl i browserens konsol.
- Relative filstier.
- Adgang til hjemmeside og videoer uden personligt login efter publicering.

Anvend relevante testværktøjer, hvis de er tilgængelige:

- HTML-validator.
- Lighthouse.
- Kontrasttjekker.
- Schema Markup Validator.

Automatiske tests erstatter ikke manuelle kontroller.

Angiv tydeligt, hvilke tests der er gennemført, hvad resultaterne viser, og hvilke kontroller der eventuelt mangler.

Opfind ikke testresultater.

### Prioritering af fejl

Kategorisér konstaterede fejl som:

- Kritiske fejl: Fejl, der forhindrer central funktionalitet eller opfyldelse af produktkrav.
- Vigtige fejl: Fejl, der har væsentlig betydning for tilgængelighed, responsivitet, indhold eller brugeroplevelse.
- Mindre forbedringer: Forbedringer, der ikke er afgørende for hjemmesidens funktionalitet og produktkrav.

## 15. Dokumentation og kommunikation

Efter hver væsentlig ændring skal du kort beskrive:

- Hvad der er implementeret eller ændret.
- Hvilke filer der er ændret.
- Hvorfor de væsentligste tekniske løsninger er valgt.
- Hvilke tests der er gennemført.
- Hvilke fejl der er rettet.
- Hvilke forhold jeg selv skal kontrollere.

Forklar relevante fagbegreber og tekniske løsninger på dansk.

Opfind ikke research, brugertest, testresultater eller faglige refleksioner på mine vegne.

## 16. Begrænsninger

- Bevar eksisterende arbejde og projektstruktur.
- Foretag ikke større designændringer, sletninger eller omstruktureringer uden godkendelse.
- Tilføj ikke funktioner, sider eller visuelle ændringer uden for projektets aftalte omfang.
- Foretag kun ændringer, der er nødvendige for at opfylde produktkravene, følge designgrundlaget eller rette konstaterede fejl.
- Anvend enkel, overskuelig og vedligeholdelsesvenlig kode.
- Publicér ikke hjemmesiden og foretag ikke Git-push uden godkendelse.

Afslut implementeringen, når de definerede produktkrav er opfyldt, relevante kritiske og vigtige fejl er rettet, og hjemmesiden er klar til min egen kvalitetssikring og brugertest.