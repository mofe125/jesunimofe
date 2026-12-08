import PageLayout from "../components/layout/PageLayout";
import { Music, Calendar, ExternalLink } from "lucide-react";
import { assetUrl } from "@/lib/assetUrl";
import { Reveal } from "@/components/Reveal";
import coverArt from "@/assets/no-safer-place-cover.png.asset.json";
import bookCover from "@/assets/there-are-angels-amongst-us-cover.png.asset.json";
import authorPortrait from "@/assets/author-portrait.jpeg.asset.json";
import imgCoverDisplay from "@/assets/listening-party-cover-display.jpg.asset.json";
import imgGuests from "@/assets/listening-party-guests.jpg.asset.json";
import imgMic from "@/assets/release-1789907517976.jpg.asset.json";
import imgCrowd from "@/assets/release-1789907001718.jpg.asset.json";
import imgSmiles from "@/assets/release-1789907518383.jpg.asset.json";
import imgSeated from "@/assets/release-1789907517941.jpg.asset.json";
import imgDuet from "@/assets/release-1789907001175.jpg.asset.json";

const gallery = [
  { src: assetUrl(imgMic), caption: "Performing No Safer Place than This at the listening party" },
  { src: assetUrl(imgCoverDisplay), caption: "The single cover on display at the listening party" },
  { src: assetUrl(imgSeated), caption: "An intimate moment at the listening party" },
  { src: assetUrl(imgDuet), caption: "Sharing the story behind the song" },
  { src: assetUrl(imgCrowd), caption: "Guests on their feet at the listening party" },
  { src: assetUrl(imgGuests), caption: "Guests capturing the moment" },
  { src: assetUrl(imgSmiles), caption: "Joy all around, September 19th, 2026" },
];

const NewReleases = () => {
  return (
    <PageLayout>
      {/* Book launch */}
      <section className="relative overflow-hidden bg-cream-50 py-16 md:py-24">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="text-center md:text-left order-2 md:order-1">
              <Reveal>
                <p className="uppercase tracking-[0.3em] text-xs md:text-sm text-clay mb-5">
                  Book Launch
                </p>
              </Reveal>
              <Reveal delay={120}>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.08] text-earthy-dark mb-6">
                  There Are Angels Amongst Us
                </h1>
              </Reveal>
              <Reveal delay={240}>
                <div className="text-justify text-muted-foreground text-lg leading-relaxed max-w-xl mx-auto md:mx-0 mb-8 space-y-4">
                  <p>Some seasons ask more of you than you feel you have.</p>
                  <p>
                    There Are Angels Amongst Us is an invitation to look beyond the ordinary and
                    recognise God in everyday life: in the pit and the wilderness, at the brook
                    and the wedding feast, in the voice that tells you to rest, and in the person
                    who carries your cross for a while.
                  </p>
                  <p>
                    Through the stories of those who stood before God afraid, unqualified and
                    unsure, you'll find a God who does not wait for you to be ready. He meets you there.
                  </p>
                  <p>Open the first page. Faith sees what others cannot.</p>
                </div>
              </Reveal>
              <Reveal delay={360}>
                <p className="text-xs uppercase tracking-[0.25em] text-earthy/70 mb-4">
                  by Jesunimofe Henry-Adelegan
                </p>
              </Reveal>
              <Reveal delay={420}>
                <p className="flex items-center justify-center md:justify-start gap-2 text-sm text-earthy/80 mb-8">
                  <Calendar size={16} />
                  Official release — January 23, 2027
                </p>
              </Reveal>
              <Reveal delay={480}>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                  <a
                    href="https://selar.com/8290030719"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium transition-all duration-300 hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20"
                  >
                    Get your copy
                    <ExternalLink size={16} />
                  </a>
                  <a
                    href="https://selar.com/926642l275"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium transition-all duration-300 hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20"
                  >
                    Buy physical book
                    <ExternalLink size={16} />
                  </a>
                  <a
                    href="https://selar.com/6v79o171i3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium transition-all duration-300 hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20"
                  >
                    Get the soft copy
                    <ExternalLink size={16} />
                  </a>
                  <a
                    href="https://meet.google.com/zzs-kpbg-sap"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-primary text-primary px-6 py-3 rounded-md font-medium transition-all duration-300 hover:bg-primary/10 hover:-translate-y-0.5"
                  >
                    RSVP for the online launch
                    <ExternalLink size={16} />
                  </a>
                </div>
              </Reveal>
            </div>
            <Reveal delay={300} variant="scale" className="order-1 md:order-2 flex justify-center">
              <div className="animate-float">
                <img
                  src={assetUrl(bookCover)}
                  alt="There Are Angels Amongst Us book cover"
                  className="w-full max-w-[260px] md:max-w-sm rounded-md shadow-2xl shadow-black/30"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* About the author */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-cream-100 to-sand/50">
        <div className="container-custom">
          <div className="grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] gap-12 md:gap-16 items-center">
            <Reveal
              variant="scale"
              className="flex justify-center md:justify-start"
            >
              <img
                src={assetUrl(authorPortrait)}
                alt="Portrait of Jesunimofe Henry-Adelegan"
                loading="lazy"
                className="relative w-full max-w-[300px] md:max-w-[340px] aspect-[4/5] object-cover rounded-lg shadow-2xl shadow-black/25"
              />
            </Reveal>

            <div className="text-center md:text-left">
              <Reveal delay={150}>
                <p className="uppercase tracking-[0.3em] text-xs md:text-sm text-clay mb-5">
                  About the Author
                </p>
              </Reveal>
              <Reveal delay={270}>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-earthy-dark mb-6">
                  Jesunimofe <span className="italic font-normal text-clay">Henry-Adelegan</span>
                </h2>
              </Reveal>
              <Reveal delay={390}>
                <p className="text-justify text-muted-foreground text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
                  Jesunimofe is a writer with over a decade of experience exploring social,
                  political, and Christian themes through her writing. She has contributed to
                  the advancement of Christian knowledge through her blog, The King's Writer,
                  where she shares reflections and insights on faith and the Christian experience.
                  With the publication of There Are Angels Amongst Us, Jesunimofe formally steps into
                  the literary world as an author, bringing together her passion for faith,
                  storytelling, and the written word.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Hero */}
      <section className="bg-gradient-to-br from-earthy-dark via-earthy to-clay text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
            <div className="text-center md:text-left order-2 md:order-1">
              <Reveal>
                <p className="uppercase tracking-[0.3em] text-sm text-white/80 mb-4">
                  New Releases
                </p>
              </Reveal>
              <Reveal delay={120}>
                <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                  No Safer Place <span className="italic text-ochre">than This</span>
                </h2>
              </Reveal>
              <Reveal delay={240}>
                <p className="flex items-center justify-center md:justify-start gap-2 text-white/90 text-lg">
                  <Calendar size={20} />
                  Debut single — out October 3rd, 2026
                </p>
              </Reveal>
            </div>
            <Reveal
              delay={300}
              variant="scale"
              className="order-1 md:order-2 flex justify-center md:justify-end"
            >
              <img
                src={assetUrl(coverArt)}
                alt="No Safer Place than This single cover"
                className="w-full max-w-sm md:max-w-md rounded-lg shadow-2xl shadow-black/30"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* About the single */}
      <section className="py-16 md:py-20">
        <div className="container-custom max-w-3xl text-center">
          <Reveal variant="scale">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
              <Music size={28} />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="section-title">The Debut Single</h2>
          </Reveal>
          <Reveal delay={240}>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              "No Safer Place than This" is Jesunimofe's debut single, a heartfelt song
              about finding rest, belonging, and peace. First shared with family, friends,
              and supporters at an intimate listening party on September 19th, 2026, the
              single arrives on all major streaming platforms on October 3rd, 2026.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <a
              href="https://ditto.fm/no-safer-place-than-this"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium transition-all duration-300 hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20"
            >
              Follow to be notified when released
              <ExternalLink size={16} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Listening party gallery */}
      <section className="py-16 md:py-20 bg-muted">
        <div className="container-custom">
          <div className="text-center mb-10">
            <Reveal>
              <h2 className="section-title">The Listening Party</h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="text-base text-muted-foreground max-w-2xl mx-auto">
                Moments from the first-ever hearing of "No Safer Place than This" — September 19th, 2026.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {gallery.map((item, index) => (
              <Reveal
                key={index}
                delay={120 + index * 90}
                className={index === 0 ? "sm:col-span-2 lg:col-span-2" : ""}
              >
                <figure className="group relative overflow-hidden rounded-lg aspect-[3/2] h-full transition-transform duration-500 hover:-translate-y-1">
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 flex items-end p-4">
                    <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.caption}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </PageLayout>
  );
};

export default NewReleases;
