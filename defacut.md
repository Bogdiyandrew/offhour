implementare video // DE FILMAT PENTRU HERO 

index la site tot ce trebuie


logo de verificat 

DE FACUT IN LIMBA ENGLEZA SI PLUS DE TESTAT CU VPN SI PLUS DE luat cumva datele de la cel care intra sa vada din ce locatie vine astfel incat sa il redirectioneze pe en

linkul offhour.ro în bio pe Instagram și TikTok;
(termeni si conditii)


DONE in alte tari ce fac cu avansul daca eu trimit catre alte tari (termeni si conditii)

---- Prețul mutat în lib/site.ts, ca să îl schimbi dintr-un singur loc.

----- O pagină separată de produs (offhour.ro/nightfall-edition) are sens abia când ai 2-3 modele. Atunci fiecare primește pagina lui, URL-ul lui și locul lui în sitemap. 






index la site tot ce trebuie
---- Prețul mutat în lib/site.ts, ca să îl schimbi dintr-un singur loc.



cand iau alt ceas clasic de facut poze in acelasi mod ca pe custom RED 

in vs code in next js cum as putea sa imi fac un fisier de notite si sa pun culori gen red etc sa iasa in evidenta ca sa imi gestionez importanta datelor











Un detaliu bun de observat în SiteLink.tsx: folosești usePathname() din next/navigation. Când vei trece pe next-intl, vei înlocui atât Link, cât și usePathname cu cele din @/i18n/navigation — acolo usePathname() returnează automat "/" chiar și când ești pe offhour.ro/en, deci scroll-ul lin către #colectie și #top va continua să meargă identic și pe varianta în engleză.


(Notă: pentru ca pagina 404 localizată să se încarce automat și când cineva intră pe o rută complet inexistentă gen /ceas sau /en/ceas, adaugă și un fișier mic app/[locale]/[...rest]/page.tsx cu o singură linie: import { notFound } from "next/navigation"; export default function CatchAllPage() { notFound(); }.)