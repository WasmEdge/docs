import React from 'react';
import Translate, { translate } from '@docusaurus/Translate';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import GHButton from '@site/src/components/GHButton';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import WasmEdgeMark from '@site/static/img/logo.svg';
import styles from './index.module.css';

export default function Home() {
  return (
    <Layout
      title={translate({ id: 'home.title', message: 'WasmEdge documentation' })}
      description={translate({
        id: 'home.description',
        message:
          'Run WebAssembly from the command line, inside your application, or with container tools.',
      })}>
      <main className={styles.home}>
        <header className={styles.header}>
          <div>
            <h1>
              <Translate id="home.title">WasmEdge documentation</Translate>
            </h1>
            <p>
              <Translate id="home.description">
                Run WebAssembly from the command line, inside your application,
                or with container tools.
              </Translate>
            </p>
            <div className={styles.starButton}>
              <GHButton type="Star" />
            </div>
          </div>
          <WasmEdgeMark
            className={styles.mark}
            aria-hidden="true"
            focusable="false"
          />
        </header>

        <HomepageFeatures />

        <div className={styles.resources}>
          <section>
            <h2>
              <Link to="/contribute/overview">
                <Translate id="home.contribute">
                  Contribute to WasmEdge
                </Translate>
              </Link>
            </h2>
            <ul>
              <li>
                <Link to="/contribute/overview#contribution-flow">
                  <Translate id="home.firstContribution">
                    Make your first contribution
                  </Translate>
                </Link>
              </li>
              <li>
                <Link to="/contribute/source/build_from_src">
                  <Translate id="home.build">
                    Build WasmEdge from source
                  </Translate>
                </Link>
              </li>
            </ul>
          </section>
          <section>
            <h2>
              <Translate id="home.more">More documentation</Translate>
            </h2>
            <ul>
              <li>
                <Link to="/develop/overview">
                  <Translate id="home.write">
                    Write a Wasm application
                  </Translate>
                </Link>
              </li>
              <li>
                <Link to="/start/overview">
                  <Translate id="home.about">About WasmEdge</Translate>
                </Link>
              </li>
              <li>
                <Link to="/releases">
                  <Translate id="home.releases">Releases</Translate>
                </Link>
              </li>
            </ul>
          </section>
        </div>

        <a
          className={styles.projectLink}
          href="https://www.cncf.io/projects/wasmedge-runtime/">
          <span className={`cncf-logo ${styles.cncfLogo}`} aria-hidden="true" />
          <Translate id="home.cncf">
            WasmEdge is a CNCF Sandbox project.
          </Translate>
        </a>
      </main>
    </Layout>
  );
}
