// Illustrerade platshållare för projektbilder. Ersätts automatiskt när en riktig bild finns.
export function Mock({ slug }: { slug: string }) {
  switch (slug) {
    case "safari":
      return (
        <div className="screen m-safari">
          <div className="sun" />
          <div className="title" />
          <div className="title" />
          <div className="acacia" />
          <div className="trunk" />
          <div className="land" />
          <div className="search"><span /><span /><span /><span /></div>
        </div>
      );
    case "boppar":
      return (
        <div className="screen m-boppar">
          <div className="hdr"><b /><s /></div>
          {[0, 1, 2].map((i) => (
            <div className="card" key={i}><div className="jar" /><i /><i /></div>
          ))}
        </div>
      );
    case "villa-liljan":
      return (
        <div className="screen m-liljan">
          <div className="top" />
          <div className="flower" />
          <div className="hill" />
          <div className="row"><span /><span /><span /></div>
        </div>
      );
    case "melorie":
      return (
        <div className="screen m-melorie">
          <div className="ring" />
          <div className="txt"><i /><i /><i /></div>
        </div>
      );
    default:
      return <div className="screen" />;
  }
}

export function BrowserFrame({ slug, url, image }: { slug: string; url: string; image?: string }) {
  return (
    <div className="browser">
      <div className="bar">
        <i /><i /><i />
        <span className="url">{url}</span>
      </div>
      {image ? (
        <div className="screen">
          <img src={image} alt={`Skärmdump av ${url}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
      ) : (
        <Mock slug={slug} />
      )}
    </div>
  );
}
