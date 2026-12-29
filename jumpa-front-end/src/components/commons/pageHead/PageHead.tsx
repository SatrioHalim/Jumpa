import Head from "next/head";

interface PropTypes {
  title?: string;
}

// Buat title browser, default "Jumpa"
const PageHead = (props: PropTypes) => {
  const { title = "Jumpa" } = props;
  return (
    <Head>
      <title>{title}</title>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="icon" href="/images/general/favicon.svg" type="image/x-icon"/>
    </Head>
  );
};

export default PageHead;
