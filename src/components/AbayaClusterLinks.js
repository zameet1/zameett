import Link from "next/link";
import { ABAYA_CLUSTER_PAGES } from "@/data/abayaCluster";
import styles from "./AbayaClusterLinks.module.css";

export default function AbayaClusterLinks({ currentPath }) {
  const pages = ABAYA_CLUSTER_PAGES.filter(({ path }) => path !== currentPath);
  return (
    <section className={styles.section} aria-labelledby={`abaya-cluster-${currentPath.replace(/[^a-z0-9]+/gi, "-")}`}>
      <div className="inner">
        <div className={styles.heading}>
          <div><p className="s-tag">Abaya Development Library</p><h2 id={`abaya-cluster-${currentPath.replace(/[^a-z0-9]+/gi, "-")}`}>Continue with the <em>next connected decision.</em></h2></div>
          <p>Move between the commercial services, free measurement tool and focused guides without treating one page as a complete production approval.</p>
        </div>
        <div className={styles.grid}>{pages.map((page) => <Link href={page.path} key={page.path}><span>{page.type}</span><h3>{page.label}</h3><p>{page.description}</p><b>Open page <i aria-hidden="true">&rarr;</i></b></Link>)}</div>
      </div>
    </section>
  );
}
