import styles from "@/styles/About.module.css";
import Image from "next/image";
import Head from "next/head";

export default function About() {
  return (
    <>
      <Head>
        <title>About us | Texxy300</title>
        <meta name="keywords" content="Texxy300,Shop,Clothing Store"></meta>
      </Head>
      <div className={styles.container}>
        <h1 className={styles.title}>เกี่ยวกับเรา</h1>
        <Image src="/about.svg" width={400} height={400} alt="logo" />
      </div>
    </>
  );
}
