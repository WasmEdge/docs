import React from 'react';
import Translate from '@docusaurus/Translate';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

type TaskCardProps = {
  to: string;
  title: React.ReactNode;
  description: React.ReactNode;
  children: React.ReactNode;
};

function TaskCard({ to, title, description, children }: TaskCardProps) {
  return (
    <section className={styles.card}>
      <h2>
        <Link to={to}>
          {title}
          <span aria-hidden="true" className={styles.arrow}>
            →
          </span>
        </Link>
      </h2>
      <p>{description}</p>
      <ul>{children}</ul>
    </section>
  );
}

export default function HomepageFeatures() {
  return (
    <div className={styles.cards}>
      <TaskCard
        to="/start/cli-quickstart"
        title={<Translate id="home.cli.title">Run Wasm from the CLI</Translate>}
        description={
          <Translate id="home.cli.description">
            Install the runtime and run a .wasm file in your terminal.
          </Translate>
        }>
        <li>
          <Link to="/start/install">
            <Translate id="home.cli.install">Installation</Translate>
          </Link>
        </li>
        <li>
          <Link to="/start/use-plugins">
            <Translate id="home.cli.plugins">Use plug-ins</Translate>
          </Link>
        </li>
        <li>
          <Link to="/start/build-and-run/cli">
            <Translate id="home.cli.reference">CLI reference</Translate>
          </Link>
        </li>
      </TaskCard>
      <TaskCard
        to="/embed/overview"
        title={
          <Translate id="home.sdk.title">Embed WasmEdge in an app</Translate>
        }
        description={
          <Translate id="home.sdk.description">
            Call a Wasm function from your application using the C API or a
            language SDK.
          </Translate>
        }>
        <li>
          <Link to="/embed/c/intro">C API</Link>
        </li>
        <li>
          <Link to="/embed/rust/intro">Rust</Link>
        </li>
        <li>
          <Link to="/embed/go/intro">Go</Link>
        </li>
        <li>
          <Link to="/embed/c++/intro">C++</Link>
        </li>
      </TaskCard>
      <TaskCard
        to="/develop/deploy/intro"
        title={
          <Translate id="home.containers.title">
            Use containers and Kubernetes
          </Translate>
        }
        description={
          <Translate id="home.containers.description">
            Enable WasmEdge in your container environment or run a workload on a
            cluster.
          </Translate>
        }>
        <li>
          <Link to="/develop/deploy/docker_wasm">Docker</Link>
        </li>
        <li>
          <Link to="/develop/deploy/podman">Podman</Link>
        </li>
        <li>
          <Link to="/develop/deploy/oci-runtime/crun">crun</Link>
        </li>
        <li>
          <Link to="/develop/deploy/kubernetes/overview">Kubernetes</Link>
        </li>
      </TaskCard>
    </div>
  );
}
