import styles from "@/styles/Home.module.css"
import Link from "next/link";
import Image from "next/image";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>HomePage | Texxy300</title>
        <meta name="keywords" content="Texxy300,Shop,Clothing Store"></meta>
      </Head>
      <div className={styles.container}>
        <h1 className={styles.title}>HomePage</h1>
        <Image src="/shopping.svg" width={400} height={400} alt="logo"/>
        <p>Welcome to my Next.js Website</p>
        <Link href="/products" className={styles.btn}>View all Products</Link>
      </div>
    </>
  );
}
