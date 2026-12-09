import { site } from "@/content/site.config";
import { isSet } from "@/lib/site";
import { Button } from "./Button";
import { GoogleG, Stars } from "./BrandIcons";
import { ReviewTrack } from "./ReviewTrack";

/*
  Google reviews: rating badge + featured review (maroon, 2 columns) + cards.
  On phones the cards become a swipeable carousel with arrows (ReviewTrack).
  Renders nothing until real reviews exist in site.config.ts.
*/
export function Reviews({ soft = true }: { soft?: boolean }) {
  const list = site.reviews;
  if (list.length === 0) return null;
  const [featured, ...rest] = list;

  return (
    <section className={`section ${soft ? "bg-bg-soft" : ""}`} id="reviews">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8" data-reveal>
          <div>
            <p className="eyebrow">Reviews</p>
            <h2 className="h2 mt-4">What Tampa Bay says about us.</h2>
          </div>
          <div className="card flex items-center gap-4 px-5 py-4">
            <GoogleG size={38} />
            <strong className="text-[2.5rem] leading-none font-extrabold text-ink">{site.rating.value.toFixed(1)}</strong>
            <span>
              <Stars className="text-lg" />
              <span className="block text-[13.5px] font-semibold text-muted">Based on {site.rating.count} Google reviews</span>
            </span>
          </div>
        </div>

        <ReviewTrack count={list.length}>
          <figure className="card flex w-[86%] shrink-0 snap-center flex-col gap-4 border-maroon !bg-maroon p-7 text-[#f6e4df] md:w-auto md:col-span-2">
            <Stars className="text-[17px]" />
            <blockquote className="flex-1 text-lg leading-relaxed lg:text-[19px]">&ldquo;{featured.text}&rdquo;</blockquote>
            <figcaption className="flex items-center gap-3 border-t border-white/20 pt-4">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-white font-extrabold text-maroon">{featured.name[0]}</span>
              <span>
                <strong className="block text-white">{featured.name}</strong>
                <span className="text-[13px] text-[#e7c9c2]">{featured.source} review</span>
              </span>
            </figcaption>
          </figure>
          {rest.map((r) => (
            <figure key={r.name} className="card flex w-[86%] shrink-0 snap-center flex-col gap-4 p-7 md:w-auto">
              <Stars className="text-[17px]" />
              <blockquote className="flex-1 text-[15.5px]">&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="flex items-center gap-3 border-t border-line pt-4">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-maroon font-extrabold text-white">{r.name[0]}</span>
                <span>
                  <strong className="block text-ink">{r.name}</strong>
                  <span className="text-[13px] text-muted">{r.source} review</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </ReviewTrack>

        <div className="mt-10 flex flex-wrap justify-center gap-3" data-reveal>
          {isSet(site.social.googleBusiness) && (
            <Button href={site.social.googleBusiness} variant="secondary">
              See all reviews on Google
            </Button>
          )}
          {isSet(site.social.googleReview) && <Button href={site.social.googleReview}>Leave a Review</Button>}
        </div>
      </div>
    </section>
  );
}
