import { OpenGraph } from "./OpenGraph";

export function MetaData(props) {
  return (
    <>
      {props.title && <title>{props.title}</title>}
      {props.description && <meta name="description" content={props.description} />}
      {props.keywords && <meta name="keywords" content={props.keywords} />}
      {props.author && <meta name="author" content={props.author} />}
      {props.canonical && <link rel="canonical" href={props.canonical} />}

      <OpenGraph
        og_title={props.title}
        og_description={props.description}
        og_url={props.canonical}
        og_image={props.og_image}
        og_type={props.og_type}
        og_site_name={props.og_site_name}
        og_locale={props.og_locale}
      />
    </>
  );
}
