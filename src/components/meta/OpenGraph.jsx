export function OpenGraph(props) {
  return (
    <>
      {props.og_title && <meta property="og:title" content={props.og_title} />}
      {props.og_description && <meta property="og:description" content={props.og_description} />}
      {props.og_image && <meta property="og:image" content={props.og_image} />}
      {props.og_url && <meta property="og:url" content={props.og_url} />}
      {props.og_type && <meta property="og:type" content={props.og_type} />}
      {props.og_site_name && <meta property="og:site_name" content={props.og_site_name} />}
      {props.og_locale && <meta property="og:locale" content={props.og_locale} />}
    </>
  );
}
