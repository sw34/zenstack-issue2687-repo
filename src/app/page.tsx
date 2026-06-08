import styles from "./page.module.css";

export default async function Home() {
  const data = await fetch("http://localhost:3000/api/model/user")
    .then((res) => res.json())
    .catch((err) => {
      console.error("Error fetching data:", err);
      return { error: "Failed to fetch data" };
    });

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Data From fetch</h1>

          <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
      </main>
    </div>
  );
}
