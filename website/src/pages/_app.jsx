import Head from "next/head";
import ChristmasTheme from "../components/common/ChristmasTheme/ChristmasTheme";
import "../app/globals.css";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <link rel="icon" href="/3d.png" />
        <link rel="shortcut icon" href="/3d.png" />
        <link rel="apple-touch-icon" href="/3d.png" />
      </Head>
      <ChristmasTheme />
      <Component {...pageProps} />
    </>
  );
}
