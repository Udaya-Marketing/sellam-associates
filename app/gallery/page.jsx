import { featuredGalleryNumbers, galleryImages } from "../galleryImages";

export const metadata = {
  title: "Gallery | Sellam Associates",
  description: "Photos from Sellam Associates team gatherings, training sessions and meetings in Namakkal."
};

export default function GalleryPage() {
  const remainingImages = galleryImages.filter(({ number }) => !featuredGalleryNumbers.includes(number));

  return (
    <main className="inner-page">
      <section className="page-hero compact-hero gallery-page-hero">
        <div className="page-hero-content">
          <p className="eyebrow"><span></span> Inside Sellam Associates</p>
          <h1>People. Learning.<br /><em>Community.</em></h1>
          <p>A look at our team gatherings, training sessions and work with the local community.</p>
          <a className="button button-ghost" href="/#gallery">Back to home <span>↑</span></a>
        </div>
      </section>

      <section className="section gallery-page-section">
        <div className="gallery-page-heading">
          <div>
            <p className="section-kicker">More Moments</p>
            <h2>Our team in action.</h2>
          </div>
          <p>Explore more moments from our advisor training and team events.</p>
        </div>
        <div className="gallery-page-grid">
          {remainingImages.map(({ number, alt }) => (
            <figure className="gallery-page-card" key={number}>
              <img src={`/assets/whatsapp-${number}.jpeg`} alt={alt} loading="lazy" />
              <figcaption>{alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
